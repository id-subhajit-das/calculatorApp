const allClear = document.querySelector(".all-clear");
const clear = document.querySelector(".clear");
const plusMinus = document.querySelector(".plus-minus");
const decimal = document.querySelector(".decimal");
const factorial = document.querySelector(".factorial");
const equal = document.querySelector(".equal-operator");
const number = document.querySelectorAll(".number");
const operator = document.querySelectorAll(".operator");
const display = document.querySelector("span");

let numValue1 = 0;
let numValue2 = 0;
let result = 0;
let op = "";

number.forEach((item) => {
  item.addEventListener("click", () => {
    display.innerHTML += item.innerHTML;
  });
});

operator.forEach((item) => {
  item.addEventListener("click", () => {
    numValue1 = Number(display.innerHTML);
    op = item.innerHTML;
    console.log("numValue1 = ", numValue1);
    console.log("operator = ", op);
    display.innerHTML = "";
  });
});
equal.addEventListener("click", () => {
  numValue2 = Number(display.innerHTML);
  console.log("numValue2 =", numValue2);

  if (op === "+") {
    result = numValue1 + numValue2;
    display.innerHTML = result;
  } else if (op === "-") {
    result = numValue1 - numValue2;
    display.innerHTML = result;
  } else if (op === "×") {
    result = numValue1 * numValue2;
    display.innerHTML = result;
  } else if (op === "÷") {
    result = numValue1 / numValue2;
    display.innerHTML = result;
  }
});

allClear.addEventListener("click", () => {
  display.innerHTML = "";
  numValue1 = 0;
  numValue2 = 0;
  result = 0;
});

clear.addEventListener("click", () => {
  if (
    display.innerHTML === "Infinity" ||
    display.innerHTML === "-Infinity" ||
    display.innerHTML === "-NaN" ||
    display.innerHTML === "NaN" ||
    display.innerHTML === "Error"
  )
    display.innerHTML = "";
  display.innerHTML = display.innerHTML.slice(0, -1);
});

factorial.addEventListener("click", () => {
  numValue1 = Number(display.innerHTML);
  if (numValue1 === 0 || numValue1 === 1) {
    result = 1;
    display.innerHTML = result;
  } else {
    result = 1
    for (let i = 1; i <= numValue1; i++) {
      result = result * i;
    }
    display.innerHTML = result;
  }
});

plusMinus.addEventListener("click", () => {
  display.innerHTML *= -1;
});

decimal.addEventListener("click", () => {
  if (!display.innerHTML.includes(decimal.innerHTML)) {
    display.innerHTML += decimal.innerHTML;
  }
});
