import Card from "./Card.js";
import FormValidator from "./FormValidator.js";
import Section from "./Section.js";
import UserInfo from "./UserInfo.js";
import PopupWithForm from "./PopupWithForm.js";
import PopupWithImage from "./PopupWithImage.js";

// Cartões iniciais
const initialCards = [
  {
    name: "Vale de Yosemite",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
  },
  {
    name: "Lago Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
  },
  {
    name: "Montanhas Carecas",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
  },
  {
    name: "Latemar",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
  },
  {
    name: "Parque Nacional Vanoise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
  },
  {
    name: "Lago di Braies",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
  },
];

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
});

// Pop-ups com formulário
const editProfilePopupInstance = new PopupWithForm(
  "#edit-popup",
  handleProfileFormSubmit,
);

const addCardPopupInstance = new PopupWithForm(
  "#new-card-popup",
  handleCardFormSubmit,
);

// Pop-up de imagem
const imagePopupInstance = new PopupWithImage("#image-popup");

// Configuração dos eventos dos pop-ups
editProfilePopupInstance.setEventListeners();
addCardPopupInstance.setEventListeners();
imagePopupInstance.setEventListeners();

// Botões
const editButton = document.querySelector(".profile__edit-button");
const addCardButton = document.querySelector(".profile__add-button");

// Formulários
const profileForm = document.querySelector("#edit-profile-form");
const addCardForm = document.querySelector("#new-card-form");

// Campos do formulário Editar Perfil
const inputProfileName = profileForm.querySelector(".popup__input_type_name");

const inputProfileDescription = profileForm.querySelector(
  ".popup__input_type_description",
);

// Instâncias de validação
const profileValidator = new FormValidator(validationConfig, profileForm);

const addCardValidator = new FormValidator(validationConfig, addCardForm);

profileValidator.setEventListeners();
addCardValidator.setEventListeners();

// Callback do clique na imagem do cartão
function handleCardClick(name, link) {
  imagePopupInstance.open(name, link);
}

// Criação dos cartões
function createCard(name, link) {
  const card = new Card(name, link, "#card-template", handleCardClick);

  return card.getCardElement();
}

// Renderização dos cartões
const cardSection = new Section(
  {
    items: initialCards,
    renderer: (item) => {
      const cardElement = createCard(item.name, item.link);
      cardSection.addItem(cardElement);
    },
  },
  ".cards__list",
);

cardSection.renderItems();

// Preenchimento do formulário Editar Perfil
function fillProfileForm() {
  const userData = userInfo.getUserInfo();

  inputProfileName.value = userData.name;
  inputProfileDescription.value = userData.job;
}

// Abertura do formulário Editar Perfil
editButton.addEventListener("click", () => {
  fillProfileForm();

  inputProfileName.dispatchEvent(new Event("input"));
  inputProfileDescription.dispatchEvent(new Event("input"));

  editProfilePopupInstance.open();
});

// Envio do formulário Editar Perfil
function handleProfileFormSubmit(inputValues) {
  userInfo.setUserInfo({
    name: inputValues.name,
    job: inputValues.description,
  });

  editProfilePopupInstance.close();
}

// Abertura do formulário Novo Local
addCardButton.addEventListener("click", () => {
  addCardPopupInstance.open();
});

// Envio do formulário Novo Local
function handleCardFormSubmit(inputValues) {
  const cardElement = createCard(inputValues["place-name"], inputValues.link);

  cardSection.addItem(cardElement);

  addCardPopupInstance.close();
}
