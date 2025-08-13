const phrases = ["<Web Developer>", "//Game Developer", "!Tech Enthusiast"];
const el = document.getElementById("typewriter");

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let delay = 80;

function type() {
  const currentPhrase = phrases[phraseIndex];
  

  if (isDeleting) {
    charIndex--;
    el.textContent = currentPhrase.substring(0, charIndex);
  } else {
    charIndex++;
    el.textContent = currentPhrase.substring(0, charIndex);
  }

 
  let currentDelay = delay;

  
  if (!isDeleting && charIndex === currentPhrase.length) {
    currentDelay = 1000;
    isDeleting = true;
  }

  else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    currentDelay = 300; 
  }

  setTimeout(type, currentDelay);
}


type();

const hoverElement = document.getElementById('cnct');
const targets = document.querySelectorAll('#cnct');

hoverElement.addEventListener('mouseenter', () => {
  targets.forEach(el => el.classList.add('cnctHover'));
});

hoverElement.addEventListener('mouseleave', () => {
  targets.forEach(el => el.classList.remove('cnctHover'));
});

const dropdownBtns = document.querySelectorAll('.dropdown-btn');

dropdownBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const content = btn.nextElementSibling;

    document.querySelectorAll('.dropdown-content').forEach(dc => {
      if (dc !== content) {
        dc.classList.remove('show');
      }
    });

    content.classList.toggle('show');
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.dropdown-btn');

  buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const content = btn.nextElementSibling;
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      buttons.forEach(b => {
        if (b !== btn) {
          b.setAttribute('aria-expanded', 'false');
          const otherContent = b.nextElementSibling;
          if (otherContent) otherContent.classList.remove('show');
        }
      });

      if (isOpen) {
        btn.setAttribute('aria-expanded', 'false');
        if (content) content.classList.remove('show');
      } else {
        btn.setAttribute('aria-expanded', 'true');
        if (content) content.classList.add('show');
      }
    });
  });
});


const fonts = [
  "'Edu NSW ACT Cursive', cursive",
  "'Courier New', monospace",
  "'Times New Roman', serif",
  "'Comic Sans MS', cursive, sans-serif",
  "'Georgia', serif"
];

const textElement = document.getElementById("headProHead");
let index = 0;

setInterval(() => {
  textElement.style.fontFamily = fonts[index];
  index = (index + 1) % fonts.length;
}, 300);