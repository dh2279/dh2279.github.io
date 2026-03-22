// typing animation
const typingTexts = ["Java Full Stack Developer", "Spring Boot Developer", "Backend Developer", "API Engineer"];
let tIndex = 0, charIndex = 0;
const typingEl = document.getElementById('typing-text');

function type() {
  const current = typingTexts[tIndex];
  charIndex++;
  typingEl.textContent = current.slice(0, charIndex);
  if (charIndex === current.length) {
    setTimeout(erase, 1100);
  } else {
    setTimeout(type, 90);
  }
}
function erase() {
  const current = typingTexts[tIndex];
  charIndex--;
  typingEl.textContent = current.slice(0, charIndex);
  if (charIndex === 0) {
    tIndex = (tIndex + 1) % typingTexts.length;
    setTimeout(type, 300);
  } else {
    setTimeout(erase, 50);
  }
}


document.addEventListener('DOMContentLoaded', () => {
  if (typingEl) type();

  // set year in footer
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // simple contact form handler (demo)
  window.handleContact = function (e) {
    e.preventDefault();
    const status = document.getElementById('formStatus');
    status.textContent = 'Sending...';
    setTimeout(() => {
      status.textContent = 'Thanks! I will get back to you soon.';
      e.target.reset();
    }, 900);
  };
});
