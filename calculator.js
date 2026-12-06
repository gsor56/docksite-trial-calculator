const form = document.querySelector('#calculator');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const first = Number(form.elements.first.value);
  const second = Number(form.elements.second.value);
  const operation = form.elements.operation.value;
  const output = document.querySelector('#result');
  if (!Number.isFinite(first) || !Number.isFinite(second)) {
    output.value = 'Enter two finite numbers.';
    return;
  }
  if (operation === 'divide' && second === 0) {
    output.value = 'Cannot divide by zero.';
    return;
  }
  const result = operation === 'add' ? first + second : operation === 'subtract' ? first - second : operation === 'multiply' ? first * second : first / second;
  output.value = Number.isFinite(result) ? String(Number(result.toPrecision(12))) : 'Result is too large.';
});
