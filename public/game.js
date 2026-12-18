const maxAttempts = 5;
const form = document.querySelector('#guess-form');
const input = document.querySelector('#guess');
const submit = document.querySelector('#submit');
const tries = document.querySelector('#tries');
const score = document.querySelector('#score');
const feedback = document.querySelector('#feedback');
const feedbackTitle = document.querySelector('#feedback-title');
const feedbackDetail = document.querySelector('#feedback-detail');
const newRound = document.querySelector('#new-round');

let answer;
let attemptsLeft;
let totalScore = 0;

function showFeedback(state, title, detail) {
  feedback.dataset.state = state;
  feedbackTitle.textContent = title;
  feedbackDetail.textContent = detail;
}

function startRound() {
  answer = Math.floor(Math.random() * 100) + 1;
  attemptsLeft = maxAttempts;
  tries.textContent = attemptsLeft;
  input.disabled = false;
  submit.disabled = false;
  input.value = '';
  input.removeAttribute('aria-invalid');
  showFeedback('ready', 'Ready to play?', 'Enter a number to start.');
}

function endRound(state, title, detail) {
  showFeedback(state, title, detail);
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
    showFeedback('invalid', 'Invalid guess', 'Enter a whole number from 1 to 100.');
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
    endRound('correct', 'Correct!', `The number was ${answer}. You earned ${points} ${points === 1 ? 'point' : 'points'}.`);
  } else if (attemptsLeft === 0) {
    endRound('finished', 'Out of tries', `The number was ${answer}.`);
  } else {
    const distance = Math.abs(guess - answer);
    const direction = `Try ${guess < answer ? 'higher' : 'lower'} than ${guess}.`;
    if (distance <= 3) {
      showFeedback('very-close', 'Too close!', direction);
    } else if (distance <= 10) {
      showFeedback('close', 'Close!', direction);
    } else {
      showFeedback('far', 'Far away', direction);
    }
    input.focus();
    input.select();
  }
});

newRound.addEventListener('click', () => {
  startRound();
  input.focus();
});

startRound();
