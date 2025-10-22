// Contact Form Validation
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const successMsg = document.getElementById('success-msg');

    let isValid = true;

    // Helper function for showing errors
    function showError(input, message) {
      const errorEl = document.getElementById(`error-${input.id}`);
      errorEl.textContent = message;
      input.setAttribute('aria-invalid', 'true');
      isValid = false;
    }

    function clearError(input) {
      const errorEl = document.getElementById(`error-${input.id}`);
      errorEl.textContent = '';
      input.removeAttribute('aria-invalid');
    }

    // Validate name
    if (nameInput.value.trim() === '') {
      showError(nameInput, 'Full name is required.');
    } else {
      clearError(nameInput);
    }

    // Validate email
    const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (emailInput.value.trim() === '') {
      showError(emailInput, 'Email is required.');
    } else if (!emailPattern.test(emailInput.value)) {
      showError(emailInput, 'Please enter a valid email address.');
    } else {
      clearError(emailInput);
    }

    // Validate subject
    if (subjectInput.value.trim() === '') {
      showError(subjectInput, 'Subject is required.');
    } else {
      clearError(subjectInput);
    }

    // Validate message
    if (messageInput.value.trim().length < 10) {
      showError(messageInput, 'Message must be at least 10 characters.');
    } else {
      clearError(messageInput);
    }

    // If all valid
    if (isValid) {
      successMsg.hidden = false;
      form.reset();
    } else {
      successMsg.hidden = true;
    }
  });
}
