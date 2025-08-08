let result = document.getElementById("result");

function appendNumber(num) {
  result.value += num;
}

function appendOperator(op) {
  if (result.value === "") return;
  const lastChar = result.value.slice(-1);
  if (["+", "-", "*", "/", "%"].includes(lastChar)) return;
  result.value += op;
}

function clearDisplay() {
  result.value = "";
}

function deleteChar() {
  result.value = result.value.slice(0, -1);
}

function calculateResult() {
  try {
    result.value = eval(result.value);
  } catch {
    result.value = "Error";
  }
}
