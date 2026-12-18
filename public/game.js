const maxAttempts = 5;
const maxNumber = 100;
const form = document.querySelector('#guess-form');
const input = document.querySelector('#guess');
const submit = document.querySelector('#submit-guess');
const next = document.querySelector('#next-round');
const feedback = document.querySelector('#feedback');
const slots = document.querySelectorAll('#slots span');
const remaining = document.querySelector('#remaining');
const roundLabel = document.querySelector('#round');
const scoreLabel = document.querySelector('#score');

let target;
let attempts;
let round = 0;
let score = 0;

function showFeedback(message, invalid = false) {
  feedback.textContent = message;
  feedback.dataset.tone = invalid ? 'error' : 'normal';
  if (invalid) input.setAttribute('aria-invalid', 'true');
  else input.removeAttribute('aria-invalid');
}

function renderAttempts() {
  remaining.textContent = maxAttempts - attempts;
  slots.forEach((slot, index) => slot.classList.toggle('used', index >= maxAttempts - attempts));
}

function startRound() {
  target = Math.floor(Math.random() * maxNumber) + 1;
  attempts = 0;
  round += 1;
  roundLabel.textContent = String(round).padStart(2, '0');
  form.reset();
  input.disabled = false;
  submit.disabled = false;
  next.hidden = true;
  renderAttempts();
  showFeedback('Make a guess to get your first clue.');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (submit.disabled) return;

  if (!input.validity.valid) {
    showFeedback('Enter a whole number from 1 to 100.', true);
    input.focus();
    return;
  }

  const guess = input.valueAsNumber;
  attempts += 1;
  renderAttempts();

  if (guess === target) {
    const points = maxAttempts - attempts + 1;
    score += points;
    scoreLabel.textContent = score;
    showFeedback(`Correct! The number was ${target}. You earned ${points} ${points === 1 ? 'point' : 'points'}.`);
  } else if (attempts === maxAttempts) {
    showFeedback(`Out of guesses. The number was ${target}.`);
  } else {
    showFeedback(`${guess} is too ${guess < target ? 'low' : 'high'}. Try again.`);
    input.select();
    return;
  }

  input.disabled = true;
  submit.disabled = true;
  next.hidden = false;
  next.focus();
});

next.addEventListener('click', () => {
  startRound();
  input.focus();
});

startRound();
