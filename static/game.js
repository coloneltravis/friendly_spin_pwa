(() => {
  const canvas = document.getElementById('wheel');
  const ctx = canvas.getContext('2d');
  const spinButton = document.getElementById('spin-button');
  const againButton = document.getElementById('again-button');
  const result = document.getElementById('result');
  const prize = document.getElementById('prize');
  const scoreEl = document.getElementById('score');
  const choiceMessage = document.getElementById('choice-message');

  const slices = [
    { number: 0, colour: 'gold', fill: '#e8bd4e', label: 'GOLD' },
    { number: 1, colour: 'red', fill: '#c94d4d', label: 'RED' },
    { number: 2, colour: 'black', fill: '#35433e', label: 'BLACK' },
    { number: 3, colour: 'red', fill: '#c94d4d', label: 'RED' },
    { number: 4, colour: 'black', fill: '#35433e', label: 'BLACK' },
    { number: 5, colour: 'gold', fill: '#e8bd4e', label: 'GOLD' }
  ];
  const compliments = [
    'Wonderful! You made the wheel sparkle!',
    'Lovely spinning! A happy star for you!',
    'Brilliant! That was a beautiful spin!',
    'Well done! You are a star!',
    'Fantastic! Let’s celebrate that spin!'
  ];
  let selected = null;
  let rotation = 0;
  let spinning = false;
  let score = 0;

  function drawWheel(angle = rotation) {
    const cx = 300, cy = 300, radius = 278;
    ctx.clearRect(0, 0, 600, 600);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    const step = Math.PI * 2 / slices.length;
    slices.forEach((slice, i) => {
      const start = -Math.PI / 2 + i * step;
      const end = start + step;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, radius, start, end); ctx.closePath();
      ctx.fillStyle = slice.fill; ctx.fill();
      ctx.lineWidth = 7; ctx.strokeStyle = '#fff8e9'; ctx.stroke();
      ctx.save();
      ctx.rotate(start + step / 2);
      ctx.translate(radius * .66, 0);
      ctx.rotate(Math.PI / 2);
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = 'bold 48px Arial';
      ctx.fillText(String(slice.number), 0, -10);
      ctx.font = 'bold 18px Arial';
      ctx.fillText(slice.label, 0, 25);
      ctx.restore();
    });
    ctx.beginPath(); ctx.arc(0, 0, 55, 0, Math.PI * 2);
    ctx.fillStyle = '#fffaf0'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#b88c35'; ctx.stroke();
    ctx.fillStyle = '#173f35'; ctx.font = 'bold 25px Arial'; ctx.textAlign = 'center';
    ctx.textBaseline = 'middle'; ctx.fillText('SPIN', 0, 1);
    ctx.restore();
    ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.lineWidth = 8; ctx.strokeStyle = '#b88c35'; ctx.stroke();
  }

  function choose(value, button) {
    if (spinning) return;
    selected = value;
    document.querySelectorAll('[data-choice]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    const text = isNaN(Number(value)) ? value[0].toUpperCase() + value.slice(1) : `number ${value}`;
    choiceMessage.textContent = `You chose ${text}. Lovely choice!`;
    spinButton.disabled = false;
    result.textContent = 'Ready for a spin!';
  }

  document.querySelectorAll('[data-choice]').forEach(button => {
    button.addEventListener('click', () => choose(button.dataset.choice, button));
  });

  function spin() {
    if (spinning || selected === null) return;
    spinning = true;
    spinButton.disabled = true;
    againButton.hidden = true;
    result.textContent = 'Here we go…';
    const duration = 4200;
    const start = performance.now();
    const initial = rotation;
    const extra = Math.PI * 2 * (4 + Math.random() * 2) + Math.random() * Math.PI * 2;
    const target = initial + extra;
    function animate(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      rotation = initial + (target - initial) * eased;
      drawWheel(rotation);
      if (t < 1) requestAnimationFrame(animate);
      else finishSpin();
    }
    requestAnimationFrame(animate);
  }

  function finishSpin() {
    spinning = false;
    const step = Math.PI * 2 / slices.length;
    // Pointer is at the top. Find the slice under that pointer after rotation.
    const normalized = ((-rotation % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const index = Math.floor(normalized / step) % slices.length;
    const landed = slices[index];
    const matched = selected === landed.colour || selected === String(landed.number);
    score += matched ? 2 : 1;
    scoreEl.textContent = score;
    result.textContent = `The wheel landed on ${landed.number} — ${landed.colour}!`;
    prize.textContent = `${compliments[Math.floor(Math.random() * compliments.length)]} You earned ${matched ? '2' : '1'} happy ${matched ? 'stars' : 'star'}.`;
    againButton.hidden = false;
    spinButton.disabled = false;
    spinButton.textContent = 'SPIN AGAIN';
  }

  spinButton.addEventListener('click', spin);
  againButton.addEventListener('click', () => {
    result.textContent = 'Choose again, or keep your favourite choice.';
    againButton.hidden = true;
    spinButton.disabled = selected === null;
  });
  document.getElementById('reset-button').addEventListener('click', () => {
    selected = null; score = 0; rotation = 0; spinning = false;
    scoreEl.textContent = '0'; result.textContent = 'Ready when you are.';
    prize.textContent = 'Your first surprise will appear here.';
    choiceMessage.textContent = 'You can choose a colour or a number.';
    document.querySelectorAll('[data-choice]').forEach(b => b.setAttribute('aria-pressed', 'false'));
    spinButton.disabled = true; spinButton.textContent = 'SPIN THE WHEEL';
    againButton.hidden = true; drawWheel();
  });

  drawWheel();
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
  }
})();
