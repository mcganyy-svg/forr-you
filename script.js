const openButton = document.querySelector('#openLetter');
const intro = document.querySelector('#intro');
const letterWrap = document.querySelector('#letterWrap');
const againButton = document.querySelector('#againButton');
const confettiLayer = document.querySelector('#confettiLayer');
const letterDate = document.querySelector('#letterDate');

letterDate.textContent = new Intl.DateTimeFormat(undefined, {
  month: 'long',
  day: 'numeric',
  year: 'numeric'
}).format(new Date());

function sendHearts() {
  const symbols = ['♡', '♥', '✧', '♡', '·'];
  for (let index = 0; index < 24; index += 1) {
    const heart = document.createElement('span');
    heart.className = 'heart-particle';
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${12 + Math.random() * 19}px`;
    heart.style.setProperty('--duration', `${3.3 + Math.random() * 2.7}s`);
    heart.style.animationDelay = `${Math.random() * 1.2}s`;
    confettiLayer.appendChild(heart);
    heart.addEventListener('animationend', () => heart.remove(), { once: true });
  }
}

function revealLetter() {
  intro.classList.add('leaving');
  window.setTimeout(() => {
    intro.hidden = true;
    letterWrap.classList.add('visible');
    letterWrap.setAttribute('aria-hidden', 'false');
    sendHearts();
    againButton.focus({ preventScroll: true });
  }, 400);
}

openButton.addEventListener('click', revealLetter);
againButton.addEventListener('click', () => {
  sendHearts();
  document.querySelector('#letterTitle').scrollIntoView({ behavior: 'smooth', block: 'center' });
});