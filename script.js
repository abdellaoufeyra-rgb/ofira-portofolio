// ---------- 1. Dark / light mode ----------
const themeBtn = document.getElementById("themeBtn");

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeBtn.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}

// Load the theme saved last time (if any)
let savedTheme = null;
try {
  savedTheme = localStorage.getItem("theme");
} catch (error) {}
setTheme(savedTheme || "light");

themeBtn.addEventListener("click", function () {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  setTheme(next);
  try {
    localStorage.setItem("theme", next);
  } catch (error) {}
});

// ---------- 2. Contact form validation ----------
const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const status = document.getElementById("formStatus");

// Shows or clears an error under a field. Returns true if the field is OK.
function checkField(input, errorId, emptyText, shortText, invalidText) {
  const errorBox = document.getElementById(errorId);
  let text = "";

  if (input.validity.valueMissing) {
    text = emptyText;
  } else if (input.validity.tooShort) {
    text = shortText;
  } else if (input.validity.typeMismatch) {
    text = invalidText;
  }

  errorBox.textContent = text;
  input.classList.toggle("invalid", text !== "");
  return text === "";
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const nameOk = checkField(nameInput, "nameError",
    "Enter your name.", "Your name needs at least 2 letters.", "");
  const emailOk = checkField(emailInput, "emailError",
    "Enter your email.", "", "Enter a valid email like name@example.com.");
  const messageOk = checkField(messageInput, "messageError",
    "Write a message.", "Your message needs at least 10 characters.", "");

  if (nameOk && emailOk && messageOk) {
    status.textContent = "Thank you! Your message is ready (demo: no server connected).";
    form.reset();
  } else {
    status.textContent = "";
  }
});

// ---------- 3. Show the year in the footer automatically ----------
// (Optional) nothing else needed here