class Card {
  constructor(
    cardData,
    templateSelector,
    handleCardClick,
    handleDeleteClick,
    currentUserId,
    handleLikeClick,
  ) {
    this.name = cardData.name;
    this.link = cardData.link;
    this._id = cardData._id;
    this._ownerId = cardData.owner;
    this._currentUserId = currentUserId;
    this._isLiked = cardData.isLiked;

    this.templateSelector = templateSelector;
    this._handleCardClick = handleCardClick;
    this._handleDeleteClick = handleDeleteClick;
    this._handleLikeClick = handleLikeClick;
  }

  _getTemplate() {
    const cardTemplate = document.querySelector(this.templateSelector);

    const cardElement = cardTemplate.content
      .querySelector(".card")
      .cloneNode(true);

    return cardElement;
  }

  getCardElement() {
    this._element = this._getTemplate();

    this._cardTitle = this._element.querySelector(".card__title");
    this._cardImage = this._element.querySelector(".card__image");
    this._likeButton = this._element.querySelector(".card__like-button");
    this._deleteButton = this._element.querySelector(".card__delete-button");
    if (this._ownerId !== this._currentUserId) {
      this._deleteButton.remove();
    }

    this._cardTitle.textContent = this.name;
    this._cardImage.src = this.link;
    this._cardImage.alt = this.name;
    this.setLikeState(this._isLiked);

    this._setEventListeners();

    return this._element;
  }

  _setEventListeners() {
    this._likeButton.addEventListener("click", () => {
      this._handleLikeClick(this);
    });

    if (this._ownerId === this._currentUserId) {
      this._deleteButton.addEventListener("click", () => {
        this._handleDeleteClick(this);
      });
    }

    this._cardImage.addEventListener("click", () => {
      this._handleCardClick(this.name, this.link);
    });
  }

  setLikeState(isLiked) {
    this._isLiked = isLiked;

    this._likeButton.classList.toggle("card__like-button_is-active", isLiked);
  }

  removeCard() {
    this._element.remove();
  }
}

export default Card;
