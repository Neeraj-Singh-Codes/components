let form = document.querySelector("form");
let username = document.querySelector(".username");
let email = document.querySelector(".email");
let password = document.querySelector(".password");
let userErr = document.querySelector(".userErr");
let emailErr = document.querySelector(".emailErr");

let passErr = document.querySelector(".passErr");

let msg = document.querySelector("h5");

const username_exp = /^[a-zA-Z0-9_]{3,20}$/;
const email_exp = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const password_exp =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

function validateUser() {
  const userValidate = username_exp.test(username.value.trim());
  const emailValidate = email_exp.test(email.value.trim());
  const passwordValidate = password_exp.test(password.value);

  if (userValidate) {
    userErr.style.display = "none";
  } else {
    userErr.style.display = "initial";
  }
  if (emailValidate) {
    emailErr.style.display = "none";
  } else {
    emailErr.style.display = "initial";
  }
  if (passwordValidate) {
    passErr.style.display = "none";
  } else {
    passErr.style.display = "initial";
  }

  if (userValidate && emailValidate && passwordValidate) {
    msg.style.display = "initial";
  } else {
    msg.style.display = "none";
  }
}

form.addEventListener("submit", (evt) => {
  evt.preventDefault();
  validateUser()
});