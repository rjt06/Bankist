import { togglePage } from "./utils.js";
import { data } from "./data.js";

let userName;
let password;
let userData;
export const logedInUser = {
  userName,
  password,
  userData,
}

const inputUsername = document.querySelector(".input-username");
const inputPassword = document.querySelector(".input-password");
const forgetSpan = document.querySelector(".forget-span");
export const loginBtn = document.querySelector(".login-btn");
export const logoutBtn = document.querySelector(".logout-btn");

loginBtn.addEventListener("click", () => {
  logedInUser.userName = inputUsername.value;
  logedInUser.password = inputPassword.value;
  if (logedInUser.userName in data && logedInUser.password == data[logedInUser.userName].password) {
    togglePage();
    logedInUser.userData = data[logedInUser.userName];
  } else {
    forgetSpan.textContent = "Wrong username or password !"
    forgetSpan.style.color = "red";
  }
  inputUsername.value = "";
  inputPassword.value = "";
})

logoutBtn.addEventListener("click", () => {
  togglePage();
})

forgetSpan.addEventListener("click", () => {
  const users = document.querySelector(".users");
  users.classList.toggle("u-hidden");
  setTimeout(() => {
    users.classList.toggle("u-hidden");
  }, 2000);
})
