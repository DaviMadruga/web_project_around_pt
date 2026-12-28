import Card from "./Card.js";
import FormValidator from "./FormValidator.js";
import Section from "./Section.js";
import UserInfo from "./UserInfo.js";
import PopupWithForm from "./PopupWithForm.js";
import PopupWithImage from "./PopupWithImage.js";
import PopupWithConfirmation from "./PopupWithConfirmation.js";
import Api from "./Api.js";
import { API_TOKEN } from "./config.local.js";

if (!API_TOKEN.trim()) {
  throw new Error("Defina API_TOKEN em src/scripts/config.local.js.");
}

// Conecta API
const BASE_URL = "https://around-api.pt-br.tripleten-services.com/v1";

const API_HEADERS = {
  authorization: API_TOKEN,
  "Content-Type": "application/json",
};

const api = new Api(BASE_URL, API_HEADERS);

// Configuração da validação
const validationConfig = {
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorClass: "popup__error_visible",
};

// Informações do usuário
const userInfo = new UserInfo({
  nameSelector: ".profile__title",
  jobSelector: ".profile__description",
  avatarSelector: ".profile__image",
});

// Seção responsável pelos cartões
let cardSection;
let currentUserId;

// Controle de requisições em andamento
let isProfileSaving = false;
let isCardSaving = false;
let isAvatarSaving = false;
let isCardDeleting = false;

// Pop-ups com formulário
const editProfilePopupInstance = new PopupWithForm(
  "#edit-popup",
  handleProfileFormSubmit,
);

const addCardPopupInstance = new PopupWithForm(
  "#new-card-popup",
  handleCardFormSubmit,
);

// Pop-up de edição do avatar
const avatarPopupInstance = new PopupWithForm(
  "#avatar-popup",
  handleAvatarFormSubmit,
);

// Pop-up de imagem
const imagePopupInstance = new PopupWithImage("#image-popup");

// Pop-up de confirmação de exclusão
const confirmationPopupInstance = new PopupWithConfirmation(
  "#confirmation-popup",
);

// Configuração dos eventos dos pop-ups
editProfilePopupInstance.setEventListeners();
addCardPopupInstance.setEventListeners();
avatarPopupInstance.setEventListeners();
imagePopupInstance.setEventListeners();
confirmationPopupInstance.setEventListeners();

// Botões
const editButton = document.querySelector(".profile__edit-button");
const addCardButton = document.querySelector(".profile__add-button");
const avatarEditButton = document.querySelector(".profile__avatar-edit-button");

// Formulários
const profileForm = document.querySelector("#edit-profile-form");
const profileSubmitButton = profileForm.querySelector(".popup__button");

const addCardForm = document.querySelector("#new-card-form");
const addCardSubmitButton = addCardForm.querySelector(".popup__button");

const avatarForm = document.querySelector("#avatar-form");
const avatarSubmitButton = avatarForm.querySelector(".popup__button");

const confirmationForm = document.querySelector("#confirmation-form");
const confirmationSubmitButton =
  confirmationForm.querySelector(".popup__button");

// Campos do formulário Editar Perfil
const inputProfileName = profileForm.querySelector(".popup__input_type_name");

const inputProfileDescription = profileForm.querySelector(
  ".popup__input_type_description",
);

// Instâncias de validação
const profileValidator = new FormValidator(validationConfig, profileForm);
const addCardValidator = new FormValidator(validationConfig, addCardForm);
const avatarValidator = new FormValidator(validationConfig, avatarForm);

profileValidator.setEventListeners();
addCardValidator.setEventListeners();
avatarValidator.setEventListeners();

// Sincroniza o botão com a validade do formulário
function updateSubmitButtonState(form) {
  const submitButton = form.querySelector(".popup__button");
  const isValid = form.checkValidity();

  submitButton.disabled = !isValid;
  submitButton.classList.toggle(validationConfig.inactiveButtonClass, !isValid);
}

// Callback do clique na imagem do cartão
function handleCardClick(name, link) {
  imagePopupInstance.open(name, link);
}

// Criação dos cartões
function createCard(cardData) {
  const card = new Card(
    cardData,
    "#card-template",
    handleCardClick,
    handleDeleteClick,
    currentUserId,
    handleLikeClick,
  );

  return card.getCardElement();
}

// Excluir cartão
function handleDeleteClick(card) {
  if (isCardDeleting) return;

  confirmationPopupInstance.setSubmitAction(() => {
    if (isCardDeleting) return;

    isCardDeleting = true;
    confirmationSubmitButton.disabled = true;
    confirmationSubmitButton.textContent = "Excluindo...";

    api
      .deleteCard(card._id)
      .then(() => {
        card.removeCard();
        confirmationPopupInstance.close();
      })
      .catch((err) => {
        console.error("Erro ao excluir o cartão:", err);
      })
      .finally(() => {
        isCardDeleting = false;
        confirmationSubmitButton.disabled = false;
        confirmationSubmitButton.textContent = "Sim";
      });
  });

  confirmationPopupInstance.open();
}

// Gerencia as curtidas dos cartões através da API
function handleLikeClick(card) {
  const request = card._isLiked
    ? api.unlikeCard(card._id)
    : api.likeCard(card._id);

  request
    .then((updatedCard) => {
      card.setLikeState(updatedCard.isLiked);
    })
    .catch((err) => {
      console.error("Erro ao atualizar a curtida:", err);
    });
}

// Preenchimento do formulário Editar Perfil
function fillProfileForm() {
  const userData = userInfo.getUserInfo();

  inputProfileName.value = userData.name;
  inputProfileDescription.value = userData.job;
}

// Abertura do formulário Editar Perfil
editButton.addEventListener("click", () => {
  if (isProfileSaving) return;

  fillProfileForm();
  profileValidator.resetValidation();
  editProfilePopupInstance.open();
});

// Envio do formulário Editar Perfil
function handleProfileFormSubmit(inputValues) {
  if (isProfileSaving) return;

  isProfileSaving = true;
  profileSubmitButton.textContent = "Salvando...";
  profileSubmitButton.disabled = true;

  api
    .updateUserInfo(inputValues.name, inputValues.description)
    .then((userData) => {
      userInfo.setUserInfo({
        name: userData.name,
        job: userData.about,
      });

      editProfilePopupInstance.close();
    })
    .catch((err) => {
      console.error("Erro ao atualizar o perfil:", err);
    })
    .finally(() => {
      isProfileSaving = false;
      profileSubmitButton.textContent = "Salvar";
      updateSubmitButtonState(profileForm);
    });
}

// Abertura do formulário de edição do avatar
avatarEditButton.addEventListener("click", () => {
  if (isAvatarSaving) return;

  avatarValidator.resetValidation();
  avatarPopupInstance.open();
});

// Envio do formulário de edição do avatar
function handleAvatarFormSubmit(inputValues) {
  if (isAvatarSaving) return;

  isAvatarSaving = true;
  avatarSubmitButton.textContent = "Salvando...";
  avatarSubmitButton.disabled = true;

  api
    .updateAvatar(inputValues.avatar)
    .then((userData) => {
      userInfo.setUserAvatar(userData.avatar);
      avatarPopupInstance.close();
    })
    .catch((err) => {
      console.error("Erro ao atualizar o avatar:", err);
    })
    .finally(() => {
      isAvatarSaving = false;
      avatarSubmitButton.textContent = "Salvar";
      updateSubmitButtonState(avatarForm);
    });
}

// Abertura do formulário Novo Local
addCardButton.addEventListener("click", () => {
  if (isCardSaving) return;

  addCardValidator.resetValidation();
  addCardPopupInstance.open();
});

// Envio do formulário Novo Local
function handleCardFormSubmit(inputValues) {
  if (isCardSaving) return;

  isCardSaving = true;
  addCardSubmitButton.textContent = "Salvando...";
  addCardSubmitButton.disabled = true;

  api
    .addCard(inputValues["place-name"], inputValues.link)
    .then((cardData) => {
      const cardElement = createCard(cardData);

      cardSection.addItem(cardElement);
      addCardPopupInstance.close();
    })
    .catch((err) => {
      console.error("Erro ao adicionar o cartão:", err);
    })
    .finally(() => {
      isCardSaving = false;
      addCardSubmitButton.textContent = "Criar";
      updateSubmitButtonState(addCardForm);
    });
}

// Carregamento inicial dos dados
Promise.all([api.getUserInfo(), api.getInitialCards()])
  .then(([userData, cardsData]) => {
    currentUserId = userData._id;

    userInfo.setUserInfo({
      name: userData.name,
      job: userData.about,
    });

    userInfo.setUserAvatar(userData.avatar);

    cardSection = new Section(
      {
        items: cardsData,
        renderer: (item) => {
          const cardElement = createCard(item);
          cardSection.addItem(cardElement);
        },
      },
      ".cards__list",
    );

    cardSection.renderItems();
  })
  .catch((err) => {
    console.error("Erro ao carregar os dados:", err);
  });
