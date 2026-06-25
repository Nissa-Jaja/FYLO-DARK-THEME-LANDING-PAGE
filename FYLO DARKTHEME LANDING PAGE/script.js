const form = document.querySelector('.cta__form');
const emailInput = document.querySelector('#email');
const errorMessage = document.querySelector('.error-message');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (emailInput.value.trim() === '') {
    showError('Please enter your email address');
  } else if (!emailInput.checkValidity()) {
    showError('Please enter a valid email address');
  } else {
    hideError();
    form.reset();
  }
});

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.add('visible');
  emailInput.classList.add('invalid');
}

function hideError() {
  errorMessage.textContent = '';
  errorMessage.classList.remove('visible');
  emailInput.classList.remove('invalid');
}
