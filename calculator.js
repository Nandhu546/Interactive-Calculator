const display = document.querySelector('#display');
const historyDisplay = document.querySelector('#history');
const keypad = document.querySelector('.keypad');

let expression = '';
let justCalculated = false;

function updateDisplay() {
  display.textContent = expression || '0';
}

function appendValue(value) {
  if (justCalculated && /[0-9.]/.test(value)) expression = '';
  justCalculated = false;

  if (value === '.') {
    const currentNumber = expression.split(/[+*/%-]/).pop();
    if (currentNumber.includes('.')) return;
    if (currentNumber === '') expression += '0';
  }

  if (/[+*/%-]/.test(value)) {
    if (!expression && value !== '-') return;
    if (/[+*/%-]$/.test(expression)) expression = expression.slice(0, -1);
  }
  expression += value;
  updateDisplay();
}

function clearCalculator() {
  expression = '';
  historyDisplay.textContent = '';
  justCalculated = false;
  updateDisplay();
}

function deleteLast() {
  expression = expression.slice(0, -1);
  justCalculated = false;
  updateDisplay();
}

function toggleSign() {
  if (!expression) return;
  const match = expression.match(/(-?\d*\.?\d+)$/);
  if (!match) return;
  const number = match[0];
  const start = expression.length - number.length;
  expression = expression.slice(0, start) + (number.startsWith('-') ? number.slice(1) : '-' + number);
  updateDisplay();
}

function calculate() {
  if (!expression || /[+*/%-]$/.test(expression)) return;
  try {
    if (!/^[0-9+*/%.()\-\s]+$/.test(expression)) throw new Error('Invalid expression');
    const result = Function('"use strict"; return (' + expression + ')')();
    if (!Number.isFinite(result)) throw new Error('Math error');
    historyDisplay.textContent = expression + ' =';
    expression = String(Number(result.toPrecision(12)));
    updateDisplay();
    justCalculated = true;
  } catch (error) {
    display.textContent = 'Error';
    expression = '';
    justCalculated = false;
  }
}

function runAction(button) {
  const value = button.dataset.value;
  const action = button.dataset.action;
  if (value !== undefined) appendValue(value);
  if (action === 'clear') clearCalculator();
  if (action === 'delete') deleteLast();
  if (action === 'sign') toggleSign();
  if (action === 'equals') calculate();
  button.classList.add('pressed');
  window.setTimeout(() => button.classList.remove('pressed'), 130);
}

if (keypad) {
  keypad.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (button) runAction(button);
  });
}

document.addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (/^[0-9.+*/%-]$/.test(event.key)) {
    event.preventDefault();
    appendValue(event.key);
  } else if (event.key === 'Enter' || event.key === '=') {
    event.preventDefault();
    calculate();
  } else if (event.key === 'Backspace') {
    event.preventDefault();
    deleteLast();
  } else if (event.key === 'Escape') {
    clearCalculator();
  }
});

updateDisplay();
