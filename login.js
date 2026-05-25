// ==========================
// ELEMENTS
// ==========================

const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const showSignup = document.getElementById("showLogin");
const showLogin = document.getElementById("showSignup");

// ==========================
// DEFAULT STATE
// ==========================

signupForm.style.display = "none";
loginForm.style.display = "block";

// ==========================
// SWITCH FORMS
// ==========================

function openLogin() {
  loginForm.style.display = "block";
  signupForm.style.display = "none";

  loginBtn.classList.add("active");
  signupBtn.classList.remove("active");
}

function openSignup() {
  signupForm.style.display = "block";
  loginForm.style.display = "none";

  signupBtn.classList.add("active");
  loginBtn.classList.remove("active");
}

loginBtn.addEventListener("click", openLogin);
signupBtn.addEventListener("click", openSignup);

showSignup.addEventListener("click", openSignup);
showLogin.addEventListener("click", openLogin);

// ==========================
// EMAIL FORMAT CHECK
// ==========================

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ==========================
// SIGNUP (ONLY SWITCH)
// ==========================

signupForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = signupForm.querySelector('input[type="email"]').value.trim();

  if (!isValidEmail(email)) {
    alert("Enter valid email format");
    return;
  }

  alert("Signup successful! Please login.");
  signupForm.reset();
  openLogin();
});

// ==========================
// LOGIN (STORE EMAIL + ROLE)
// ==========================

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = loginForm.querySelector('input[type="email"]').value.trim();
  const role = loginForm.querySelector("select").value;

  // EMAIL VALIDATION
  if (!isValidEmail(email)) {
    alert("Enter valid email format");
    return;
  }

  // STORE LOGIN USER EMAIL + ROLE
  const loginUser = {
    email: email,
    role: role
  };

  localStorage.setItem("loggedInUser", JSON.stringify(loginUser));

  // REDIRECT BASED ON ROLE
  if (role === "Admin") {
    window.location.href = "admin.html";
  } else {
    window.location.href = "customers.html";
  }
});
// ==========================
// PASSWORD SHOW / HIDE
// ==========================

const eyeIcons = document.querySelectorAll(".fa-eye");

eyeIcons.forEach((icon) => {

  icon.addEventListener("click", () => {

    const input = icon.previousElementSibling;

    if (input.type === "password") {

      input.type = "text";

      icon.classList.remove("fa-eye");
      icon.classList.add("fa-eye-slash");

    }

    else {

      input.type = "password";

      icon.classList.remove("fa-eye-slash");
      icon.classList.add("fa-eye");

    }

  });

});

 

// ==========================
// REMEMBER ME
// ==========================

const rememberMe = document.querySelector('.remember input');

rememberMe.addEventListener("change", () => {

  if (rememberMe.checked) {

    localStorage.setItem("rememberUser", "true");

  }

  else {

    localStorage.removeItem("rememberUser");

  }

});