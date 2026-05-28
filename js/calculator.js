/* ── State ──────────────────────────────── */
let currentInput   = '0';
let previousInput  = '';
let operator       = null;
let shouldReset    = false;
let justCalculated = false;

/* ── DOM References ─────────────────────── */
const expressionDisplay = document.getElementById('expression');
const resultDisplay     = document.getElementById('result');
const buttons           = document.querySelectorAll('.btn');
const sciToggle         = document.getElementById('sciToggle');
const sciPanel          = document.getElementById('sciPanel');
const sciToggleLabel    = document.getElementById('sciToggleLabel');

/* ── Scientific Panel Toggle ────────────── */
sciToggle.addEventListener('click', () => {
  const isOpen = sciPanel.classList.toggle('open');
  sciToggleLabel.textContent = isOpen ? 'SCI ▴' : 'SCI ▾';
});

/* ── Display ────────────────────────────── */
function updateDisplay() {
  const len = currentInput.length;
  if (len > 12)     expressionDisplay.style.fontSize = '1.4rem';
  else if (len > 8) expressionDisplay.style.fontSize = '1.8rem';
  else              expressionDisplay.style.fontSize = '2.4rem';

  expressionDisplay.textContent = currentInput;

  if (previousInput && operator) {
    const opDisplay = { '+': '+', '-': '−', '*': '×', '/': '÷' };
    resultDisplay.textContent = `${previousInput} ${opDisplay[operator]}`;
  } else {
    resultDisplay.textContent = '';
  }
}

/* ── Core Math ──────────────────────────── */
function calculate(a, op, b) {
  const numA = parseFloat(a);
  const numB = parseFloat(b);
  switch (op) {
    case '+': return numA + numB;
    case '-': return numA - numB;
    case '*': return numA * numB;
    case '/':
      if (numB === 0) return 'Error';
      return numA / numB;
  }
}

function formatResult(num) {
  if (num === 'Error') return 'Error';
  if (!isFinite(num))  return 'Error';
  return parseFloat(num.toPrecision(10)).toString();
}

/* ── Scientific Operations ──────────────── */
function handleScientific(value) {
  const num = parseFloat(currentInput);
  if (isNaN(num)) return;

  let result;
  switch (value) {
    case 'sin':    result = Math.sin(num * Math.PI / 180); break;
    case 'cos':    result = Math.cos(num * Math.PI / 180); break;
    case 'tan':    result = Math.tan(num * Math.PI / 180); break;
    case 'sqrt':
      if (num < 0) { currentInput = 'Error'; updateDisplay(); return; }
      result = Math.sqrt(num);
      break;
    case 'square': result = Math.pow(num, 2);  break;
    case 'log':
      if (num <= 0) { currentInput = 'Error'; updateDisplay(); return; }
      result = Math.log10(num);
      break;
    case 'pi':
      currentInput = '3.141592653589793';
      shouldReset  = false;
      updateDisplay();
      return;
    case 'e':
      currentInput = '2.718281828459045';
      shouldReset  = false;
      updateDisplay();
      return;
    default: return;
  }

  currentInput  = formatResult(result);
  shouldReset   = true;
  justCalculated = true;
}

/* ── Action Handler ─────────────────────── */
function handleAction(action, value) {
  switch (action) {

    case 'number':
      if (shouldReset) {
        currentInput   = value;
        shouldReset    = false;
        justCalculated = false;
      } else {
        currentInput = currentInput === '0' ? value : currentInput + value;
      }
      break;

    case 'decimal':
      if (shouldReset) { currentInput = '0.'; shouldReset = false; break; }
      if (!currentInput.includes('.')) currentInput += '.';
      break;

    case 'operator':
      if (currentInput === 'Error') break;
      if (previousInput && operator && !shouldReset) {
        const res = calculate(previousInput, operator, currentInput);
        currentInput = formatResult(res);
      }
      previousInput = currentInput;
      operator      = value;
      shouldReset   = true;

      document.querySelectorAll('.btn-op').forEach(b => b.classList.remove('active-op'));
      document.querySelector(`[data-value="${value}"]`)?.classList.add('active-op');
      break;

    case 'equals':
      if (!operator || !previousInput) break;
      if (currentInput === 'Error') break;
      const result  = calculate(previousInput, operator, currentInput);
      currentInput  = formatResult(result);
      previousInput = '';
      operator      = null;
      shouldReset   = true;
      justCalculated = true;
      document.querySelectorAll('.btn-op').forEach(b => b.classList.remove('active-op'));
      break;

    case 'clear':
      currentInput   = '0';
      previousInput  = '';
      operator       = null;
      shouldReset    = false;
      justCalculated = false;
      document.querySelectorAll('.btn-op').forEach(b => b.classList.remove('active-op'));
      break;

    case 'delete':
      if (shouldReset || currentInput === 'Error') break;
      currentInput = currentInput.length > 1
        ? currentInput.slice(0, -1)
        : '0';
      break;

    case 'percent':
      if (currentInput === 'Error') break;
      currentInput = formatResult(parseFloat(currentInput) / 100);
      break;

    case 'toggle':
      if (currentInput !== '0' && currentInput !== 'Error') {
        currentInput = currentInput.startsWith('-')
          ? currentInput.slice(1)
          : '-' + currentInput;
      }
      break;

    case 'scientific':
      handleScientific(value);
      return;
  }

  updateDisplay();
}

/* ── Button Click Events ────────────────── */
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    handleAction(btn.dataset.action, btn.dataset.value);
  });
});

/* ── Keyboard Support ───────────────────── */
document.addEventListener('keydown', e => {
  const key = e.key;

  if ('0123456789'.includes(key) && key !== ' ') {
    e.preventDefault();
    handleAction('number', key);
  } else if (['+', '-', '*', '/'].includes(key)) {
    e.preventDefault();
    handleAction('operator', key);
  } else if (key === 'Enter' || key === '=') {
    e.preventDefault();
    handleAction('equals');
  } else if (key === 'Backspace') {
    e.preventDefault();
    handleAction('delete');
  } else if (key === 'Escape') {
    e.preventDefault();
    handleAction('clear');
  } else if (key === '.') {
    e.preventDefault();
    handleAction('decimal');
  } else if (key === '%') {
    e.preventDefault();
    handleAction('percent');
  }
});

/* ── Init ───────────────────────────────── */
updateDisplay();
