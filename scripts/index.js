import Card from "./Card.js";
import FormValidator from "./FormValidator.js";
import { openModal, closeModal, handleOverlayClick } from "./utils.js";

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

const validationConfig = {
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorClass: "popup__error_visible",
};

const profileName = document.querySelector(".profile__title");
const profileDescription = document.querySelector(".profile__description");

const editButton = document.querySelector(".profile__edit-button");
const addCardButton = document.querySelector(".profile__add-button");

const editProfilePopup = document.querySelector("#edit-popup");
const addCardPopup = document.querySelector("#new-card-popup");
const imagePopup = document.querySelector("#image-popup");

const editProfileCloseButton = editProfilePopup.querySelector(".popup__close");

const addCardCloseButton = addCardPopup.querySelector(".popup__close");

const imagePopupCloseButton = imagePopup.querySelector(".popup__close");

const popupImage = imagePopup.querySelector(".popup__image");
const popupCaption = imagePopup.querySelector(".popup__caption");

const profileForm = document.querySelector("#edit-profile-form");
const addCardForm = document.querySelector("#new-card-form");

const inputProfileName = profileForm.querySelector(".popup__input_type_name");

const inputProfileDescription = profileForm.querySelector(
  ".popup__input_type_description",
);

const cardNameInput = addCardForm.querySelector(".popup__input_type_card-name");

const cardLinkInput = addCardForm.querySelector(".popup__input_type_url");

const profileValidator = new FormValidator(validationConfig, profileForm);

const addCardValidator = new FormValidator(validationConfig, addCardForm);

profileValidator.setEventListeners();
addCardValidator.setEventListeners();

editProfilePopup.addEventListener("click", handleOverlayClick);
addCardPopup.addEventListener("click", handleOverlayClick);
imagePopup.addEventListener("click", handleOverlayClick);

editProfileCloseButton.addEventListener("click", () => {
  closeModal(editProfilePopup);
});

addCardCloseButton.addEventListener("click", () => {
  closeModal(addCardPopup);
});

imagePopupCloseButton.addEventListener("click", () => {
  closeModal(imagePopup);
});

function fillProfileForm() {
  inputProfileName.value = profileName.textContent;
  inputProfileDescription.value = profileDescription.textContent;
}

function handleOpenEditModal() {
  fillProfileForm();

  inputProfileName.dispatchEvent(new Event("input"));
  inputProfileDescription.dispatchEvent(new Event("input"));

  openModal(editProfilePopup);
}

editButton.addEventListener("click", handleOpenEditModal);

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

function handleImageClick(name, link) {
  popupCaption.textContent = name;
  popupImage.src = link;
  popupImage.alt = name;

  openModal(imagePopup);
}

const container = document.querySelector(".cards__list");

function renderCard(name, link, container) {
  const card = new Card(name, link, "#card-template", handleImageClick);

  const cardElement = card.getCardElement();

  container.prepend(cardElement);
}

initialCards.forEach((card) => {
  renderCard(card.name, card.link, container);
});

addCardButton.addEventListener("click", () => {
  openModal(addCardPopup);
});

function handleCardFormSubmit(evt) {
  evt.preventDefault();

  if (!addCardForm.checkValidity()) {
    return;
  }

  const cardName = cardNameInput.value;
  const cardLink = cardLinkInput.value;

  renderCard(cardName, cardLink, container);

  addCardForm.reset();

  const addCardSubmitButton = addCardForm.querySelector(
    validationConfig.submitButtonSelector,
  );

  addCardSubmitButton.disabled = true;
  addCardSubmitButton.classList.add(validationConfig.inactiveButtonClass);

  closeModal(addCardPopup);
}

addCardForm.addEventListener("submit", handleCardFormSubmit);
