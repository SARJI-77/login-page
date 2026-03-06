// Utility
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function togglePassword(id) {
  const input = document.getElementById(id);
  input.type = input.type === "password" ? "text" : "password";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Clear errors on input
document.addEventListener("input", e => {
  if (e.target.tagName === "INPUT") {
    const error = e.target.nextElementSibling;
    if (error) error.textContent = "";
  }
});

/* ================= REGISTER ================= */
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", e => {
    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    let valid = true;

    if (!name.value) {
      name.nextElementSibling.textContent = "Name required";
      valid = false;
    }

    if (!isValidEmail(email.value)) {
      email.nextElementSibling.textContent = "Invalid email";
      valid = false;
    }

    if (password.value.length < 6) {
      password.parentElement.nextElementSibling.textContent =
        "Minimum 6 characters";
      valid = false;
    }

    if (password.value !== confirmPassword.value) {
      confirmPassword.parentElement.nextElementSibling.textContent =
        "Passwords do not match";
      valid = false;
    }

    const users = getUsers();
    if (users.some(u => u.email === email.value)) {
      email.nextElementSibling.textContent = "Email already registered";
      valid = false;
    }

    if (!valid) return;

    users.push({
      name: name.value,
      email: email.value,
      password: password.value
    });

    saveUsers(users);
    alert("Registration successful!");
    window.location.href = "index.html";
  });
}

/* ================= LOGIN ================= */
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", e => {
    e.preventDefault();

    const email = document.getElementById("loginEmail");
    const password = document.getElementById("loginPassword");

    if (!isValidEmail(email.value)) {
      email.nextElementSibling.textContent = "Invalid email";
      return;
    }

    const users = getUsers();
    const user = users.find(
      u => u.email === email.value && u.password === password.value
    );

    if (!user) {
      password.parentElement.nextElementSibling.textContent =
        "Invalid credentials";
      return;
    }

    localStorage.setItem("loggedInUser", user.email);
    alert("Login successful!");
    window.location.href = "dashbroad.html";
  });
}

/* ================= LOGOUT ================= */
function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "index.html";
}