// ---------- 1. SELECT ELEMENTS ----------
const form = document.querySelector("#registrationForm");

const fullName = document.querySelector("#fullName");
const email = document.querySelector("#email");
const phone = document.querySelector("#phone");
const username = document.querySelector("#username");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirmPassword");

const nameError = document.querySelector("#nameError");
const emailError = document.querySelector("#emailError");
const phoneError = document.querySelector("#phoneError");
const usernameError = document.querySelector("#usernameError");
const passwordError = document.querySelector("#passwordError");
const confirmError = document.querySelector("#confirmError");
const genderError = document.querySelector("#genderError");
const formMessage = document.querySelector("#formMessage");


// ---------- 2. HELPER FUNCTIONS ----------
function setError(input, errorEl, message) {
  input.classList.add("input-error");
  input.classList.remove("input-success");
  errorEl.innerHTML = message;
}

function setSuccess(input, errorEl) {
  input.classList.remove("input-error");
  input.classList.add("input-success");
  errorEl.innerHTML = "";
}

function clearState(input, errorEl) {
  input.classList.remove("input-error", "input-success");
  errorEl.innerHTML = "";
}


// ---------- 3. INDIVIDUAL VALIDATION FUNCTIONS ----------
function validateName() {
  const value = fullName.value.trim();
  if (value === "") {
    setError(fullName, nameError, "Please enter your full name.");
    return false;
  }
  if (value.length < 3) {
    setError(fullName, nameError, "Name must be at least 3 characters.");
    return false;
  }
  setSuccess(fullName, nameError);
  return true;
}

function validateEmail() {
  const value = email.value.trim();
  // Simple but effective email pattern
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (value === "") {
    setError(email, emailError, "Please enter your email address.");
    return false;
  }
  if (!emailPattern.test(value)) {
    setError(email, emailError, "Please enter a valid email address.");
    return false;
  }
  setSuccess(email, emailError);
  return true;
}

function validatePhone() {
  const value = phone.value.trim();
  const digitsOnly = /^\d+$/;

  if (value === "") {
    setError(phone, phoneError, "Please enter your phone number.");
    return false;
  }
  if (!digitsOnly.test(value)) {
    setError(phone, phoneError, "Phone number must contain digits only.");
    return false;
  }
  if (value.length < 10 || value.length > 11) {
    setError(phone, phoneError, "Phone number must be 10 or 11 digits.");
    return false;
  }
  setSuccess(phone, phoneError);
  return true;
}

function validateUsername() {
  const value = username.value.trim();
  if (value === "") {
    setError(username, usernameError, "Please enter a username.");
    return false;
  }
  if (value.length < 4) {
    setError(username, usernameError, "Username must be at least 4 characters.");
    return false;
  }
  setSuccess(username, usernameError);
  return true;
}

function validatePassword() {
  const value = password.value;

  if (value === "") {
    setError(password, passwordError, "Please enter a password.");
    return false;
  }
  if (value.length < 6) {
    setError(password, passwordError, "Password must be at least 6 characters.");
    return false;
  }
  if (!/[A-Za-z]/.test(value) || !/\d/.test(value)) {
    setError(password, passwordError, "Password must contain letters and numbers.");
    return false;
  }
  setSuccess(password, passwordError);
  return true;
}

function validateConfirmPassword() {
  const pass = password.value;
  const confirm = confirmPassword.value;

  if (confirm === "") {
    setError(confirmPassword, confirmError, "Please confirm your password.");
    return false;
  }
  if (pass !== confirm) {
    setError(confirmPassword, confirmError, "Passwords do not match.");
    return false;
  }
  setSuccess(confirmPassword, confirmError);
  return true;
}

function validateGender() {
  const selected = document.querySelector('input[name="gender"]:checked');
  if (selected === null) {
    genderError.innerHTML = "Please select your gender.";
    return false;
  }
  genderError.innerHTML = "";
  return true;
}


// ---------- 4. LIVE VALIDATION ON BLUR ----------
fullName.addEventListener("blur", validateName);
email.addEventListener("blur", validateEmail);
phone.addEventListener("blur", validatePhone);
username.addEventListener("blur", validateUsername);
password.addEventListener("blur", validatePassword);
confirmPassword.addEventListener("blur", validateConfirmPassword);


// ---------- 5. FORM SUBMIT ----------
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop page reload

  // Validate every field (don't use && so we show ALL errors)
  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPhoneValid = validatePhone();
  const isUsernameValid = validateUsername();
  const isPasswordValid = validatePassword();
  const isConfirmValid = validateConfirmPassword();
  const isGenderValid = validateGender();

  const isFormValid =
    isNameValid &&
    isEmailValid &&
    isPhoneValid &&
    isUsernameValid &&
    isPasswordValid &&
    isConfirmValid &&
    isGenderValid;

  if (isFormValid) {
    formMessage.classList.remove("error");
    formMessage.classList.add("success");
    formMessage.innerHTML = "✅ Registration completed successfully!";

    // Reset form after success
    form.reset();
    clearAllStates();
  } else {
    formMessage.classList.remove("success");
    formMessage.classList.add("error");
    formMessage.innerHTML = "❌ Please fix the errors above.";
  }

  // Auto-remove the top message after 4 seconds
  setTimeout(function () {
    formMessage.innerHTML = "";
    formMessage.classList.remove("success", "error");
  }, 4000);
});


// ---------- 6. RESET VISUAL STATES ----------
function clearAllStates() {
  clearState(fullName, nameError);
  clearState(email, emailError);
  clearState(phone, phoneError);
  clearState(username, usernameError);
  clearState(password, passwordError);
  clearState(confirmPassword, confirmError);
  genderError.innerHTML = "";
}