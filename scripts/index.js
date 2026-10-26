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
}

function closeModal(modal) {
  modal.classList.remove("popup_is-opened");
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
  openModal(editProfilePopup);
}

const profileForm = document.querySelector("#edit-profile-form");

function handleProfileFormSubmit(evt) {
  evt.preventDefault();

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

function getCardElement(
  name = "Lugar sem nome",
  link = "./images/placeholder.jpg",
) {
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

  const cardName = cardNameFormInput.value;
  const cardLink = cardLinkFormInput.value;

  renderCard(cardName, cardLink, container);

  addCardForm.reset();

  closeModal(addCardPopup);
}

addCardForm.addEventListener("submit", handleCardFormSubmit);
