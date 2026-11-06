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

initialCards.forEach(function (card) {
  console.log(card.name);
});

const editProfilePopup = document.querySelector("#edit-popup");
const editButton = document.querySelector(".profile__edit-button");
const editProfileCloseButton = editProfilePopup.querySelector(".popup__close");

function openModal(modal) {
  modal.classList.add("popup_is-opened");
  document.addEventListener("keydown", handleEscClose);
}

function closeModal(modal) {
  modal.classList.remove("popup_is-opened");
  document.removeEventListener("keydown", handleEscClose);
}

editButton.addEventListener("click", handleOpenEditModal);

editProfileCloseButton.addEventListener("click", function () {
  closeModal(editProfilePopup);
});

const profileName = document.querySelector(".profile__title");
const profileDescription = document.querySelector(".profile__description");
const inputProfileName = document.querySelector(".popup__input_type_name");
const inputProfileDescription = document.querySelector(
  ".popup__input_type_description",
);

function fillProfileForm() {
  inputProfileName.value = profileName.textContent;
  inputProfileDescription.value = profileDescription.textContent;
}

function handleOpenEditModal() {
  fillProfileForm();
  checkInputValidity(nameInput, nameError);
  checkInputValidity(descriptionInput, descriptionError);
  toggleSubmitButton(profileForm, submitButton);
  openModal(editProfilePopup);
}

const profileForm = document.querySelector("#edit-profile-form");

function handleProfileFormSubmit(evt) {
  evt.preventDefault();

  if (!profileForm.checkValidity()) {
    return;
  }

  profileName.textContent = inputProfileName.value;
  profileDescription.textContent = inputProfileDescription.value;

  closeModal(editProfilePopup);
}

profileForm.addEventListener("submit", handleProfileFormSubmit);

const cardTemplate = document.querySelector("#card-template");
const container = document.querySelector(".cards__list");

const imagePopup = document.querySelector("#image-popup");
const popupImage = imagePopup.querySelector(".popup__image");
const popupCaption = imagePopup.querySelector(".popup__caption");
const imagePopupCloseButton = imagePopup.querySelector(".popup__close");

function handleImageClick(name, link) {
  popupCaption.textContent = name;
  popupImage.src = link;
  popupImage.alt = name;

  openModal(imagePopup);
}

imagePopupCloseButton.addEventListener("click", function () {
  closeModal(imagePopup);
});

function getCardElement(name, link) {
  const cardElement = cardTemplate.content
    .querySelector(".card")
    .cloneNode(true);

  const cardTitle = cardElement.querySelector(".card__title");
  const cardImage = cardElement.querySelector(".card__image");
  const cardLikeButton = cardElement.querySelector(".card__like-button");
  const cardDeleteButton = cardElement.querySelector(".card__delete-button");

  cardTitle.textContent = name;
  cardImage.src = link;
  cardImage.alt = name;

  cardLikeButton.addEventListener("click", function () {
    handleLikeClick(cardLikeButton);
  });

  cardDeleteButton.addEventListener("click", function () {
    handleDeleteClick(cardElement);
  });

  cardImage.addEventListener("click", function () {
    handleImageClick(name, link);
  });

  return cardElement;
}

function handleLikeClick(button) {
  button.classList.toggle("card__like-button_is-active");
}

function handleDeleteClick(card) {
  card.remove();
}

function renderCard(name, link, container) {
  const card = getCardElement(name, link);

  container.prepend(card);
}

initialCards.forEach(function (card) {
  renderCard(card.name, card.link, container);
});

const addCardButton = document.querySelector(".profile__add-button");
const addCardPopup = document.querySelector("#new-card-popup");
const addCardCloseButton = addCardPopup.querySelector(".popup__close");

addCardButton.addEventListener("click", function () {
  toggleSubmitButton(addCardForm, addCardSubmitButton);
  openModal(addCardPopup);
});

addCardCloseButton.addEventListener("click", function () {
  closeModal(addCardPopup);
});

const addCardForm = document.querySelector("#new-card-form");
const cardNameFormInput = addCardForm.querySelector(
  ".popup__input_type_card-name",
);
const cardLinkFormInput = addCardForm.querySelector(".popup__input_type_url");

function handleCardFormSubmit(evt) {
  evt.preventDefault();

  if (!addCardForm.checkValidity()) {
    return;
  }

  const cardName = cardNameFormInput.value;
  const cardLink = cardLinkFormInput.value;

  renderCard(cardName, cardLink, container);

  addCardForm.reset();

  closeModal(addCardPopup);
}

addCardForm.addEventListener("submit", handleCardFormSubmit);

const nameInput = document.querySelector("#profile-name");
const nameError = document.querySelector("#profile-name-error");
const descriptionInput = document.querySelector("#profile-description");
const descriptionError = document.querySelector("#profile-description-error");
const submitButton = profileForm.querySelector(".popup__button");

const cardNameInput = document.querySelector("#card-name");
const cardNameError = document.querySelector("#card-name-error");
const cardLinkInput = document.querySelector("#card-link");
const cardLinkError = document.querySelector("#card-link-error");
const addCardSubmitButton = addCardForm.querySelector(".popup__button");

function checkInputValidity(input, errorElement) {
  if (!input.validity.valid) {
    errorElement.textContent = input.validationMessage;
    errorElement.classList.add("popup__error_visible");
    input.classList.add("popup__input_type_error");
  } else {
    errorElement.textContent = "";
    errorElement.classList.remove("popup__error_visible");
    input.classList.remove("popup__input_type_error");
  }
}

function toggleSubmitButton(form, button) {
  if (!form.checkValidity()) {
    button.disabled = true;
    button.classList.add("popup__button_disabled");
  } else {
    button.disabled = false;
    button.classList.remove("popup__button_disabled");
  }
}

nameInput.addEventListener("input", function () {
  checkInputValidity(nameInput, nameError);
  toggleSubmitButton(profileForm, submitButton);
});

descriptionInput.addEventListener("input", function () {
  checkInputValidity(descriptionInput, descriptionError);
  toggleSubmitButton(profileForm, submitButton);
});

cardNameInput.addEventListener("input", function () {
  checkInputValidity(cardNameInput, cardNameError);
  toggleSubmitButton(addCardForm, addCardSubmitButton);
});

cardLinkInput.addEventListener("input", function () {
  checkInputValidity(cardLinkInput, cardLinkError);
  toggleSubmitButton(addCardForm, addCardSubmitButton);
});

function handleOverlayClick(evt) {
  if (evt.target === evt.currentTarget) {
    closeModal(evt.currentTarget);
  }
}

editProfilePopup.addEventListener("click", handleOverlayClick);
addCardPopup.addEventListener("click", handleOverlayClick);
imagePopup.addEventListener("click", handleOverlayClick);

function handleEscClose(evt) {
  if (evt.key === "Escape") {
    const openedPopup = document.querySelector(".popup_is-opened");

    if (openedPopup) {
      closeModal(openedPopup);
    }
  }
}
