/* ============================================================
   SECTION 1: GRAB ELEMENTS FROM THE DOM
   ============================================================ */

const form            = document.getElementById('registrationForm');
const successMessage  = document.getElementById('successMessage');

// Inputs
const fullName        = document.getElementById('fullName');
const email           = document.getElementById('email');
const phone           = document.getElementById('phone');
const username        = document.getElementById('username');
const password        = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const dob             = document.getElementById('dob');
const terms           = document.getElementById('terms');

// Gender radios (there are 3, so we grab all of them)
const genderRadios    = document.querySelectorAll('input[name="gender"]');


/* ============================================================
   SECTION 2: HELPER FUNCTIONS (the "toolbox")
   ============================================================ */

// Find the .form-group wrapper that contains a given input
function getGroup(input) {
  return input.closest('.form-group');
}

// Show an error on a field
function showError(input, message) {
  const group = getGroup(input);
  group.classList.remove('valid');
  group.classList.add('invalid');
  group.querySelector('.error-message').textContent = message;
}

// Show success (green border, no message)
function showSuccess(input) {
  const group = getGroup(input);
  group.classList.remove('invalid');
  group.classList.add('valid');
  group.querySelector('.error-message').textContent = '';
}

// Clear any state (used when the field is empty and untouched)
function clearState(input) {
  const group = getGroup(input);
  group.classList.remove('invalid', 'valid');
  group.querySelector('.error-message').textContent = '';
}


/* ============================================================
   SECTION 3: INDIVIDUAL VALIDATORS
   Each returns true if the field is valid, false otherwise.
   ============================================================ */

// Full Name — cannot be empty
function validateFullName() {
  const value = fullName.value.trim();
  if (value === '') {
    showError(fullName, 'Full name is required.');
    return false;
  }
  showSuccess(fullName);
  return true;
}

// Email — must be a valid email format
function validateEmail() {
  const value = email.value.trim();
  // Simple but effective email regex
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (value === '') {
    showError(email, 'Email is required.');
    return false;
  }
  if (!emailPattern.test(value)) {
    showError(email, 'Please enter a valid email address.');
    return false;
  }
  showSuccess(email);
  return true;
}

// Phone — any format, but at least 7 digits
function validatePhone() {
  const value = phone.value.trim();
  // Strip everything that is NOT a digit, then count the digits
  const digitsOnly = value.replace(/\D/g, '');

  if (value === '') {
    showError(phone, 'Phone number is required.');
    return false;
  }
  if (digitsOnly.length < 7) {
    showError(phone, 'Phone number must contain at least 7 digits.');
    return false;
  }
  showSuccess(phone);
  return true;
}

// Username — minimum 4 characters
function validateUsername() {
  const value = username.value.trim();
  if (value === '') {
    showError(username, 'Username is required.');
    return false;
  }
  if (value.length < 4) {
    showError(username, 'Username must be at least 4 characters.');
    return false;
  }
  showSuccess(username);
  return true;
}

// Password — minimum 8 characters
function validatePassword() {
  const value = password.value;
  if (value === '') {
    showError(password, 'Password is required.');
    return false;
  }
  if (value.length < 8) {
    showError(password, 'Password must be at least 8 characters.');
    return false;
  }
  showSuccess(password);
  return true;
}

// Confirm Password — must match password
function validateConfirmPassword() {
  const value = confirmPassword.value;
  if (value === '') {
    showError(confirmPassword, 'Please confirm your password.');
    return false;
  }
  if (value !== password.value) {
    showError(confirmPassword, 'Passwords do not match.');
    return false;
  }
  showSuccess(confirmPassword);
  return true;
}

// Gender — one radio must be checked
// Note: gender radios don't sit directly inside a standard input,
// so we handle their group manually.
function validateGender() {
  const selected = document.querySelector('input[name="gender"]:checked');
  // The .form-group is the parent of the radio-group; grab it via the first radio
  const group = getGroup(genderRadios[0]);

  if (!selected) {
    group.classList.add('invalid');
    group.querySelector('.error-message').textContent = 'Please select a gender.';
    return false;
  }
  group.classList.remove('invalid');
  group.querySelector('.error-message').textContent = '';
  return true;
}

// Date of Birth — must be a real date and not in the future
function validateDob() {
  const value = dob.value;
  if (value === '') {
    showError(dob, 'Date of birth is required.');
    return false;
  }
  const date = new Date(value);
  if (isNaN(date.getTime())) {
    showError(dob, 'Please enter a valid date.');
    return false;
  }
  // Must not be in the future
  if (date > new Date()) {
    showError(dob, 'Date of birth cannot be in the future.');
    return false;
  }
  showSuccess(dob);
  return true;
}

// Terms — must be checked
function validateTerms() {
  const group = getGroup(terms);
  if (!terms.checked) {
    group.classList.add('invalid');
    group.querySelector('.error-message').textContent =
      'You must accept the Terms and Conditions.';
    return false;
  }
  group.classList.remove('invalid');
  group.querySelector('.error-message').textContent = '';
  return true;
}


/* ============================================================
   SECTION 4: REAL-TIME VALIDATION
   Attach listeners to each field so it validates as the user types
   ============================================================ */

fullName.addEventListener('input', validateFullName);
email.addEventListener('input', validateEmail);
phone.addEventListener('input', validatePhone);
username.addEventListener('input', validateUsername);
password.addEventListener('input', () => {
  validatePassword();
  // If confirm password already has a value, re-check it too
  if (confirmPassword.value !== '') validateConfirmPassword();
});
confirmPassword.addEventListener('input', validateConfirmPassword);
dob.addEventListener('change', validateDob);

genderRadios.forEach((radio) =>
  radio.addEventListener('change', validateGender)
);
terms.addEventListener('change', validateTerms);


/* ============================================================
   SECTION 5: PASSWORD VISIBILITY TOGGLE
   ============================================================ */

document.querySelectorAll('.toggle-password').forEach((button) => {
  button.addEventListener('click', () => {
    // Find the input right before this button inside the same wrapper
    const input = button.parentElement.querySelector('input');

    if (input.type === 'password') {
      input.type = 'text';
      button.textContent = '🙈';
      button.setAttribute('aria-label', 'Hide password');
    } else {
      input.type = 'password';
      button.textContent = '👁';
      button.setAttribute('aria-label', 'Show password');
    }
  });
});


/* ============================================================
   SECTION 6: FORM SUBMISSION
   ============================================================ */

form.addEventListener('submit', (event) => {
  // Stop the page from reloading
  event.preventDefault();

  // Run ALL validators, store their true/false results in an array
  const results = [
    validateFullName(),
    validateEmail(),
    validatePhone(),
    validateUsername(),
    validatePassword(),
    validateConfirmPassword(),
    validateGender(),
    validateDob(),
    validateTerms(),
  ];

  // every() returns true only if ALL items in the array are true
  const isFormValid = results.every((result) => result === true);

  if (!isFormValid) {
    successMessage.classList.remove('show');
    successMessage.textContent = '';

    // Send focus to the first invalid field for better UX
    const firstInvalid = document.querySelector('.form-group.invalid input');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  // ---- Success path ----
  successMessage.textContent = '🎉 Account created successfully!';
  successMessage.classList.add('show');

  // Reset the form
  form.reset();

  // Clear all green/red states after reset (reset() doesn't touch our classes)
  document.querySelectorAll('.form-group').forEach((group) => {
    group.classList.remove('valid', 'invalid');
    const msg = group.querySelector('.error-message');
    if (msg) msg.textContent = '';
  });
});


form.addEventListener('submit', (event) => {
  event.preventDefault();

  const submitBtn = form.querySelector('.submit-btn');
  if (submitBtn.disabled) return;      // already submitting

  // ...your validators...

  if (!isFormValid) return;

  // --- Success path with brief lock ---
  submitBtn.disabled = true;
  submitBtn.textContent = 'Creating account…';

  setTimeout(() => {
    successMessage.textContent = '🎉 Account created successfully!';
    successMessage.classList.add('show');
    form.reset();
    document.querySelectorAll('.form-group').forEach((group) => {
      group.classList.remove('valid', 'invalid');
      const msg = group.querySelector('.error-message');
      if (msg) msg.textContent = '';
    });
    submitBtn.disabled = false;
    submitBtn.textContent = 'Create Account';
  }, 600);
});

window.addEventListener('load', () => {
  setTimeout(() => fullName.focus(), 100);
});

window.addEventListener('load', () => {
  if (window.matchMedia('(min-width: 768px)').matches) {
    setTimeout(() => fullName.focus(), 100);
  }
});