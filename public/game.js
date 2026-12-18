const maxAttempts = 5;
const form = document.querySelector('#guess-form');
const input = document.querySelector('#guess');
const submit = document.querySelector('#submit');
const tries = document.querySelector('#tries');
const score = document.querySelector('#score');
const feedback = document.querySelector('#feedback');
const newRound = document.querySelector('#new-round');

let answer;
let attemptsLeft;
let totalScore = 0;

function startRound() {
  answer = Math.floor(Math.random() * 100) + 1;
  attemptsLeft = maxAttempts;
  tries.textContent = attemptsLeft;
  input.disabled = false;
  submit.disabled = false;
  input.value = '';
  input.removeAttribute('aria-invalid');
  feedback.textContent = 'Enter a number to start.';
}

function endRound(message) {
  feedback.textContent = message;
  input.disabled = true;
  submit.disabled = true;
  newRound.focus();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (submit.disabled) return;

  const guess = input.valueAsNumber;
  if (!input.validity.valid || !Number.isInteger(guess)) {
    input.setAttribute('aria-invalid', 'true');
    feedback.textContent = 'Enter a whole number from 1 to 100.';
    input.focus();
    return;
  }

  input.removeAttribute('aria-invalid');
  attemptsLeft -= 1;
  tries.textContent = attemptsLeft;
  if (guess === answer) {
    const points = attemptsLeft + 1;
    totalScore += points;
    score.textContent = totalScore;
    endRound(`Correct! The number was ${answer}. You earned ${points} ${points === 1 ? 'point' : 'points'}.`);
  } else if (attemptsLeft === 0) {
    endRound(`Out of tries. The number was ${answer}.`);
  } else {
    feedback.textContent = `${guess} is too ${guess < answer ? 'low' : 'high'}. Try again.`;
    input.focus();
    input.select();
  }
});

newRound.addEventListener('click', () => {
  startRound();
  input.focus();
});

startRound();
