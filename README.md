# CodeAlpha_Calculator

A retro-futuristic glassmorphism calculator built as **Task 2** of the CodeAlpha Frontend Internship.

---

## ✨ Features

| Feature | Details |
|---|---|
| Basic Operations | Addition, Subtraction, Multiplication, Division |
| Scientific Mode | sin, cos, tan, √, x², log, π, e (toggle panel) |
| Chained Operations | Computes running result before applying new operator |
| Divide by Zero | Displays `Error` gracefully |
| Decimal Input | Prevents duplicate decimal points |
| Toggle Sign | +/− button inverts the current number |
| Percentage | % divides current value by 100 |
| Clear / Delete | AC resets everything; ⌫ removes last character |
| Keyboard Support | Full number, operator, Enter, Backspace, Escape, `.`, `%` keys |
| Responsive | Mobile-friendly layout (≤ 400 px breakpoint) |

---

## 🎨 Design

- **Theme:** Retro-futuristic glassmorphism (cockpit instrument panel)
- **Fonts:** Orbitron (logo) · IBM Plex Mono (display & buttons)
- **Color Palette:** Deep navy bg · coral-red accent · electric-blue operators · teal scientific

---

## 📁 Project Structure

```
CodeAlpha_Calculator/
├── index.html          ← HTML structure
├── css/
│   └── style.css       ← Glassmorphism UI, button effects
├── js/
│   └── calculator.js   ← Math engine, scientific ops, keyboard support
└── README.md
```

---

## 🚀 How to Run

1. Clone or download the repository.
2. Open `index.html` directly in any modern browser — no build step required.

```bash
git clone https://github.com/<your-username>/CodeAlpha_Calculator.git
cd CodeAlpha_Calculator
# Open index.html in browser
```

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|---|---|
| `0–9` | Enter digit |
| `+ - * /` | Operators |
| `Enter` or `=` | Calculate |
| `Backspace` | Delete last character |
| `Escape` | Clear (AC) |
| `.` | Decimal point |
| `%` | Percent |

---

## 🔬 Scientific Operations

| Button | Operation |
|---|---|
| `sin` | Sine (degrees) |
| `cos` | Cosine (degrees) |
| `tan` | Tangent (degrees) |
| `√` | Square root |
| `x²` | Square |
| `log` | Base-10 logarithm |
| `π` | Insert π constant |
| `e` | Insert Euler's number |

Click the **SCI ▾** toggle button to show/hide the scientific panel.

---

*CodeAlpha Frontend Internship · www.codealpha.tech*
