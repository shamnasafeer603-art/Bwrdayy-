/* Floating Background Hearts */
for (let i = 0; i < 16; i++) {
  const h = document.createElement('div');
  h.className = 'bg-heart';
  h.innerHTML = ['💖', '🌸', '💕', '✨', '🎈', '🎀'][i % 6];
  h.style.left = Math.random() * 100 + 'vw';
  h.style.animationDuration = (6 + Math.random() * 7) + 's';
  h.style.animationDelay = Math.random() * 6 + 's';
  document.body.appendChild(h);
}

function showScreen(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.getElementById('app').scrollTop = 0;
}

/* ================= PARTY POPPER & CONFETTI ================= */
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const toast = document.getElementById('popper-toast');
function showPopperToast(text = '🎉 Party Popper! Yayyy!') {
  toast.textContent = text;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1800);
}

function firePartyPopper(side = 'both') {
  showPopperToast();
  const colors = ['#ff6b9d', '#d63384', '#ffd6e7', '#ffb6c1', '#b388eb', '#ffd700', '#fff'];
  const origins = [];
  if (side === 'left' || side === 'both') origins.push({ x: 30, y: window.innerHeight - 30, angle: -Math.PI / 3 });
  if (side === 'right' || side === 'both') origins.push({ x: window.innerWidth - 30, y: window.innerHeight - 30, angle: -2 * Math.PI / 3 });
  origins.push({ x: window.innerWidth / 2, y: window.innerHeight / 2, angle: -Math.PI / 2 });

  origins.forEach(origin => {
    for (let i = 0; i < 45; i++) {
      const spread = (Math.random() - 0.5) * 1.4;
      const speed = 7 + Math.random() * 9;
      const angle = origin.angle + spread;
      particles.push({
        x: origin.x,
        y: origin.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 6 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: Math.random() > 0.4 ? 'rect' : 'circle',
        life: 100 + Math.random() * 30,
        rotation: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.25
      });
    }
  });
}

function fireMiniBurst() {
  const colors = ['#47b5ff', '#b388eb', '#52d1b8', '#ff6b9d'];
  for (let i = 0; i < 18; i++) {
    particles.push({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      vx: (Math.random() - 0.5) * 8,
      vy: (Math.random() - 0.5) * 8,
      size: 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: 'circle',
      life: 50,
      rotation: 0,
      rotSpeed: 0
    });
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.22;
    p.vx *= 0.985;
    p.rotation += p.rotSpeed;
    p.life--;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.fillStyle = p.color;
    if (p.shape === 'rect') {
      ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    if (p.life <= 0 || p.y > window.innerHeight + 40) {
      particles.splice(i, 1);
    }
  }
  requestAnimation
