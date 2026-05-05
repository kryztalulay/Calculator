// Step 1: Get input elements
const n1Input = document.getElementById('n1');
const n2Input = document.getElementById('n2');
const result  = document.getElementById('result');

// Step 2: Get buttons
const btnAdd      = document.getElementById('btnAdd');
const btnSubtract = document.getElementById('btnSubtract');
const btnMultiply = document.getElementById('btnMultiply');
const btnDivide   = document.getElementById('btnDivide');
const btnClear    = document.getElementById('btnClear');

// Helper: parse both inputs
function getValues() {
  return [parseFloat(n1Input.value), parseFloat(n2Input.value)];
}

// Helper: display result
function setResult(val) {
  result.classList.remove('error');
  result.textContent = parseFloat(val.toFixed(10));
}

// Helper: display error
function setError(msg) {
  result.classList.add('error');
  result.textContent = msg;
}

// Step 3: Add
btnAdd.addEventListener('click', function () {
  const [a, b] = getValues();
  setResult(a + b);
});

// Step 4: Subtract
btnSubtract.addEventListener('click', function () {
  const [a, b] = getValues();
  setResult(a - b);
});

// Step 5: Multiply
btnMultiply.addEventListener('click', function () {
  const [a, b] = getValues();
  setResult(a * b);
});

// Step 6: Divide
btnDivide.addEventListener('click', function () {
  const [a, b] = getValues();
  if (b === 0) return setError('Cannot divide by zero');
  setResult(a / b);
});

// Step 7: Clear
btnClear.addEventListener('click', function () {
  n1Input.value = '';
  n2Input.value = '';
  result.classList.remove('error');
  result.textContent = '—';
});
