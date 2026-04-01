const music = document.getElementById("bgMusic");

// تشغيل عند أول ضغطة في الصفحة
document.addEventListener("click", () => {
  music.play();
}, { once: true });

const cards = document.querySelectorAll('.card');

cards.forEach(card => {

  card.addEventListener('click', () => {
    card.classList.toggle('active');
  });

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width/2;
    const centerY = rect.height/2;
    const rotateX = ((y - centerY)/centerY)*10;
    const rotateY = ((x - centerX)/centerX)*10;
    card.style.transform = `scale(1.08) rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`;

    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    card.appendChild(particle);
    setTimeout(() => { particle.remove(); }, 2000);
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'scale(1) rotateX(0deg) rotateY(0deg)';
  });

});
