import { logedInUser, loginBtn } from "./login.js";
import { formatCurrency, togglePage } from "./utils.js";
import { data } from "./data.js";



const currentBalanceEl = document.querySelector(".current-balance");
const transactionBox = document.querySelector(".section-history");
const detailsIn = document.querySelector(".details__div-in");
const detailsOut = document.querySelector(".details__div-out");
const detailsInterest = document.querySelector(".details__div-interest");
const transferBtn = document.querySelector(".transfer-btn");
const requestLoanBtn = document.querySelector(".request-loan-btn");
const closeAccountBtn = document.querySelector(".close-account-btn");

function printHistoryList() {
  let html = ``;
  data[logedInUser.userName].transactions.forEach((obj, index) => {
    const color = obj.type == "withdrawal" ? "red" : "green";
    html += `        
    <div class="transaction-box">
      <div class="transaction-type-info">
        <div class="transaction-type" 
        style="background-image: linear-gradient(to bottom right,
        var(--color-${color}-light),
        var(--color-${color}-dark));">
          ${data[logedInUser.userName].transactions.length - index}. ${obj.type}
      </div>
      <div class="transaction-time">${obj.date}</div>
    </div>
    <div class="transaction-amount"
    style="color: var(--color-${color}-dark);">
      ${color === "red" ? "-" : "+"}
      ₹${formatCurrency(obj.amount)}</div>
    </div>
  `;
  })
  transactionBox.innerHTML = html;

}

function calculateInOut() {
  let inValue = 0;
  let outValue = 0;
  data[logedInUser.userName].transactions.forEach((obj) => {
    if (obj.type == "deposit") {
      inValue += Number(obj.amount);
    } else if (obj.type == "withdrawal") {
      outValue += Number(obj.amount)
    }
  })
  data[logedInUser.userName].in = inValue;
  data[logedInUser.userName].out = outValue;
}

function calculateInterest(currentBalance, pa) {
  return Number(currentBalance) * (Number(pa) / 100) * 1
}

function printDetails() {
  calculateInOut();
  document.querySelector(".username").textContent = logedInUser.userName;
  currentBalanceEl.textContent = `₹${formatCurrency(data[logedInUser.userName].currentBalance)}`;
  detailsIn.textContent = `₹${formatCurrency(data[logedInUser.userName].in)}`;
  detailsOut.textContent = `₹${formatCurrency(data[logedInUser.userName].out)}`;
  detailsInterest.textContent = `₹${formatCurrency(calculateInterest(data[logedInUser.userName].currentBalance, logedInUser.userData.interestpa))}`;
}

loginBtn.addEventListener("click", () => {
  printHistoryList();
  printDetails();
})

function transferAmount() {
  const date = new Date();
  const dateNum = date.getDate();
  const month = date.getMonth() + 1;
  const year = date.getFullYear();
  const fullDate = `${dateNum}/${month}/${year}`;
  const transferTo = document.querySelector(".transfer-to");
  const transferAmount = document.querySelector(".transfer-amount");

  const transferUserName = transferTo.value
  const transferAmountValue = transferAmount.value
  // ----------------------------
  data[transferUserName].currentBalance =
    Number(data[transferUserName].currentBalance) + Number(transferAmountValue);
  data[transferUserName].transactions.unshift(
    {
      type: "deposit",
      date: fullDate,
      amount: transferAmountValue,
    }
  )
  // ---------------------------
  data[logedInUser.userName].currentBalance =
    Number(data[logedInUser.userName].currentBalance) - Number(transferAmountValue);
  data[logedInUser.userName].transactions.unshift(
    {
      type: "withdrawal",
      date: fullDate,
      amount: transferAmountValue,
    }
  )
  alert(`₹${formatCurrency(transferAmountValue)} has been debited.`)
  transferTo.value = "";
  transferAmount.value = "";
}

transferBtn.addEventListener("click", () => {
  transferAmount()
  printHistoryList();
  printDetails();
})


requestLoanBtn.addEventListener("click", () => {
  const loanAmount = document.querySelector(".loan-amount");
  data[logedInUser.userName].currentBalance = Number(data[logedInUser.userName].currentBalance) + Number(loanAmount.value);
  printDetails();
  alert(`₹${formatCurrency(loanAmount.value)} has been credited by Bankist.
  Total balance ${data[logedInUser.userName].currentBalance}`)
  loanAmount.value = "";
})

closeAccountBtn.addEventListener("click", () => {
  const closeAccountUser = document.querySelector(".close-account-user");
  const closeAccountPin = document.querySelector(".close-account-pin");
  if (closeAccountUser.value == logedInUser.userName && closeAccountPin.value == logedInUser.password) {
    delete data[logedInUser.userName]
    togglePage();
    alert("Current Account has been deleted, please login another.")
  } else {
    alert("Wrong username or pin")
  }
  closeAccountUser.value = "";
  closeAccountPin.value = "";
})