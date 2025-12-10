/*-------------------------------- Constants --------------------------------*/
/*------------------------ Cached Element References ------------------------*/

const buttons = document.querySelectorAll(".button");
const display = document.querySelector(".display");
//for display purposes give a console.log()
/*-------------------------------- Variables --------------------------------*/
let firstNumber = "";
let secondNumber = "";
let currentOperator = null;
/*----------------------------- Event Listeners -----------------------------*/
buttons.forEach((button) => {
  button.addEventListener("click", (event) => {
    console.log(event);
    const clickedButton = event.target;
    const buttonText = clickedButton.innerText;
    console.log(clickedButton.innerText);
    if (event.target.classList.contains("number")) {
      handleNumberClick(buttonText);
      console.log("You are a number");
    } else if (event.target.classList.contains("operator")) {
      handleOperatorClick(buttonText);
    } else {
      handleEqualClick();
    }
  });
});
/*-------------------------------- Functions --------------------------------*/
function updateDisplay(text) {
  display.innerText = text;
}
function clearCalculator() {
  firstNumber = "";
  secondNumber = "";
  currentOperator = null;
  updateDisplay("0");
}

// Define handleNumberClick and handleOperatorClick & handleEqualClick
function handleNumberClick(numberText) {
  if (currentOperator === null) {
    firstNumber += numberText;
    updateDisplay(firstNumber);
  } else {
    secondNumber += numberText;
    updateDisplay(secondNumber);
  }
}
function handleOperatorClick(operatorText) {
  if (operatorText === "C") {
    clearCalculator();
    return;
  }
  if (firstNumber === "") {
    return;
  }

  currentOperator = operatorText;
  console.log(currentOperator);
}

function handleEqualClick() {
  console.log(firstNumber, secondNumber, currentOperator);
  if (firstNumber === "" || currentOperator === null || secondNumber === "") {
    return;
  }
  const result = calculate(firstNumber, secondNumber, currentOperator);
  updateDisplay(String(result));
  firstNumber = String(result);
  secondNumber = "";
  currentOperator = null;
}
function calculate(firstNumber, secondNumber, operator) {
  const first = parseFloat(firstNumber);
  const second = parseFloat(secondNumber);
  let result = 0;
  if (operator === "+") {
    result = first + second;
  } else if (operator === "-") {
    result = first - second;
  } else if (operator === "*") {
    result = first * second;
  } else if (operator === "/") {
    result = first / second;
  }
  return result;
}
