// --- Floating hearts creation ---
function createHearts() {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.style.left = Math.random() * window.innerWidth + 'px';
  heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
  heart.style.width = heart.style.height = (Math.random() * 15 + 10) + 'px';
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}

// continuously generate hearts
setInterval(createHearts, 300);

// --- Button to go to next page ---
function goNext() {
  window.location.href = '2.html'; // replace with your second page file
}
