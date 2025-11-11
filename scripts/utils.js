export const togglePage = () => {
  const loginSection = document.querySelector(".section-login");
  const home = document.querySelector(".home");
  loginSection.classList.toggle("u-hidden");
  home.classList.toggle("u-hidden");
}

export const formatCurrency = function (currency) {
  const currencyNum = Number(currency).toFixed(0);
  const currencyStr = String(currencyNum);
  const array = currencyStr.split("");
  const reversedArray = array.reverse();
  const tempArray = [];

  for (const [i, char] of reversedArray.entries()) {
    if (i === 3) {
      tempArray.push(",")
      tempArray.push(char)
    } else if (i === 5) {
      tempArray.push(",")
      tempArray.push(char)
    } else if (i === 7) {
      tempArray.push(",")
      tempArray.push(char)
    } else {
      tempArray.push(char)
    }
  }
  return tempArray.reverse().join("");
}

