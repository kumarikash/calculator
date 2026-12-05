const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultBox = document.getElementById("result");
const calcBtn = document.getElementById("calcBtn");
const numpad = document.getElementById("numpad");
const opButtons = document.querySelectorAll(".op-btn");

let selectedOp = "+";
let activeInput = num1Input;

opButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    opButtons.forEach(function (b) {
      b.classList.remove("selected");
    });
    btn.classList.add("selected");
    selectedOp = btn.dataset.op;
  });
});

function cleanNumber(text) {
  const negative = text.startsWith("-");
  text = text.replace(/[^0-9.]/g, "");

  const parts = text.split(".");
  if (parts.length > 1) {
    text = parts[0] + "." + parts.slice(1).join("");
  }

  return (negative ? "-" : "") + text;
}

function showError(message) {
  resultBox.textContent = message;
  resultBox.classList.add("error");
}

function calculate() {
  resultBox.classList.remove("error");

  const a = num1Input.value;
  const b = num2Input.value;

  if (a === "" || b === "") {
    showError("Please enter both numbers.");
    return;
  }

  const x = parseFloat(a);
  const y = parseFloat(b);

  if (isNaN(x) || isNaN(y)) {
    showError("Please enter valid numbers.");
    return;
  }

  let answer;

  if (selectedOp === "+") {
    answer = x + y;
  } else if (selectedOp === "-") {
    answer = x - y;
  } else if (selectedOp === "*") {
    answer = x * y;
  } else {
    if (y === 0) {
      showError("You can’t divide by zero.");
      return;
    }
    answer = x / y;
  }

  answer = Math.round(answer * 1000000) / 1000000;

  resultBox.textContent = answer;
}

[num1Input, num2Input].forEach(function (input) {
  input.addEventListener("focus", function () {
    activeInput = input;
    num1Input.classList.toggle("active-field", input === num1Input);
    num2Input.classList.toggle("active-field", input === num2Input);
  });

  input.addEventListener("input", function () {
    input.value = cleanNumber(input.value);
  });

  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      calculate();
    }
  });
});

numpad.addEventListener("mousedown", function (e) {
  e.preventDefault();
});

numpad.addEventListener("click", function (e) {
  const btn = e.target.closest(".pad-btn");
  if (!btn) return;

  const key = btn.dataset.key;

  if (key === "back") {
    activeInput.value = activeInput.value.slice(0, -1);
  } else if (activeInput.value.length < 15) {
    activeInput.value = cleanNumber(activeInput.value + key);
  }
});

calcBtn.addEventListener("click", calculate);
