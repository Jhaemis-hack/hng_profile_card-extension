const form = document.getElementById('contactForm');
const successMsg = document.getElementById('successMsg');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  // Grab fields
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const subject = document.getElementById('subject');
  const message = document.getElementById('message');

  // Reset errors
  document.querySelectorAll('.error-msg').forEach((el) => (el.textContent = ''));
  successMsg.textContent = '';

  // Validation flags
  let isValid = true;

  // Name validation
  if (!name.value.trim()) {
    document.getElementById('error-name').textContent = 'Full name is required.';
    isValid = false;
  }

  // Email validation
  const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  if (!email.value.trim()) {
    document.getElementById('error-email').textContent = 'Email is required.';
    isValid = false;
  } else if (!emailPattern.test(email.value)) {
    document.getElementById('error-email').textContent = 'Enter a valid email.';
    isValid = false;
  }

  // Subject validation
  if (!subject.value.trim()) {
    document.getElementById('error-subject').textContent = 'Subject is required.';
    isValid = false;
  }

  // Message validation
  if (!message.value.trim()) {
    document.getElementById('error-message').textContent = 'Message is required.';
    isValid = false;
  } else if (message.value.trim().length < 10) {
    document.getElementById('error-message').textContent =
      'Message must be at least 10 characters.';
    isValid = false;
  }

  // If valid, show success
  if (isValid) {
    successMsg.textContent = 'Your message has been sent successfully!';
    form.reset();
  }
});
