const currentDate = document.querySelector(".current-date");
const currentTime = document.querySelector(".current-time");



setInterval(() => {
  const date = new Date();
  const dateNum = date.getDate();
  const month = date.getMonth() + 1;
  const year = date.getFullYear();

  const hour = date.getHours();
  const minute = date.getMinutes();
  const second = date.getSeconds();
  currentDate.textContent = `${dateNum}/${month}/${year}`;
  currentTime.textContent = `${hour}:${minute}:${second}`;
}, 1000)