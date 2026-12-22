class FormValidator {
  constructor(config, formElement) {
    this.config = config;
    this.formElement = formElement;

    this._inputList = this.formElement.querySelectorAll(
      this.config.inputSelector,
    );

    this._submitButton = this.formElement.querySelector(
      this.config.submitButtonSelector,
    );
  }

  _checkInputValidity(input) {
    const errorElement = this.formElement.querySelector(`#${input.id}-error`);

    if (!input.validity.valid) {
      errorElement.textContent = input.validationMessage;
      errorElement.classList.add(this.config.errorClass);
      input.classList.add(this.config.inputErrorClass);
    } else {
      errorElement.textContent = "";
      errorElement.classList.remove(this.config.errorClass);
      input.classList.remove(this.config.inputErrorClass);
    }
  }

  _toggleSubmitButton() {
    if (!this.formElement.checkValidity()) {
      this._submitButton.disabled = true;
      this._submitButton.classList.add(this.config.inactiveButtonClass);
    } else {
      this._submitButton.disabled = false;
      this._submitButton.classList.remove(this.config.inactiveButtonClass);
    }
  }

  resetValidation() {
    this._inputList.forEach((input) => {
      const errorElement = this.formElement.querySelector(`#${input.id}-error`);

      input.classList.remove(this.config.inputErrorClass);

      if (errorElement) {
        errorElement.textContent = "";
        errorElement.classList.remove(this.config.errorClass);
      }
    });

    this._toggleSubmitButton();
  }

  setEventListeners() {
    this._inputList.forEach((input) => {
      input.addEventListener("input", () => {
        this._checkInputValidity(input);
        this._toggleSubmitButton();
      });
    });
    this._toggleSubmitButton();
  }
}

export default FormValidator;
