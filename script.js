const openGift = document.querySelector('#openGift');
const intro = document.querySelector('#intro');
const reveal = document.querySelector('#reveal');
const roseHeart = document.querySelector('#roseHeart');
const song = document.querySelector('#song');
const musicStatus = document.querySelector('#musicStatus');
const finalMessage = document.querySelector('#finalMessage');
const noteModal = document.querySelector('#noteModal');

// 101 rose positions arranged inside a heart silhouette.
function heartPoints(count) {
  const pts = [];
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    // Rejection sampling gives a dense, softly rounded heart.
    let accepted = false;
    while (!accepted) {
      const x = Math.random() * 2.5 - 1.25;
      const y = Math.random() * 2.2 - 1.05;
      const yy = -y;
      const inside = Math.pow(x*x + yy*yy - 1, 3) - x*x*Math.pow(yy, 3) <= 0;
      if (inside && Math.random() < 0.78) { pts.push({x, y}); accepted = true; }
    }
  }
  return pts;
}
function buildRoses() {
  const pts = heartPoints(101);
  pts.forEach((p, i) => {
    const rose = document.createElement('span');
    rose.className = 'rose';
    rose.style.left = `${50 + p.x * 37}%`;
    rose.style.top = `${48 + p.y * 38}%`;
    rose.style.transitionDelay = `${Math.min(i * 18, 1500)}ms`;
    rose.innerHTML = '<i class="petal"></i><i class="petal"></i><i class="petal"></i><i class="petal"></i><i class="petal"></i><i class="rose-center"></i>';
    roseHeart.appendChild(rose);
    setTimeout(() => rose.classList.add('bloom'), 250 + i * 18);
  });
}
function petals() {
  for (let i = 0; i < 24; i++) {
    const p = document.createElement('span');
    p.className = 'falling-petal';
    p.textContent = '♥';
    p.style.cssText = `position:fixed;z-index:3;left:${Math.random()*100}%;top:-20px;color:#e84a70;opacity:${.25+Math.random()*.5};font-size:${8+Math.random()*13}px;pointer-events:none;animation:petalFall ${7+Math.random()*8}s linear ${Math.random()*8}s infinite`;
    document.body.appendChild(p);
  }
  const style = document.createElement('style');
  style.textContent = '@keyframes petalFall{to{transform:translate3d(30px,110vh,0) rotate(540deg);opacity:0}}';
  document.head.appendChild(style);
}
openGift.addEventListener('click', async () => {
  openGift.disabled = true;
  openGift.querySelector('.gift-lid').style.transform = 'translate(-8px,-55px) rotate(-18deg)';
  openGift.querySelector('.gift-box').style.transform = 'perspective(400px) rotateX(0) scale(1.08)';
  // Start the supplied track at 00:32. Browsers require this tap for audio playback.
  try {
    song.currentTime = 32;
    await song.play();
    musicStatus.classList.add('on');
  } catch (err) {
    musicStatus.classList.add('on');
    musicStatus.querySelector('span:last-child').textContent = 'Tap again if music did not start';
  }
  setTimeout(() => {
    intro.classList.add('hide');
    reveal.classList.add('show');
    reveal.setAttribute('aria-hidden', 'false');
    buildRoses();
    petals();
    setTimeout(() => finalMessage.classList.add('show'), 3600);
  }, 850);
});
document.querySelector('#noteButton').addEventListener('click', () => {
  noteModal.classList.add('open'); noteModal.setAttribute('aria-hidden','false');
});
document.querySelector('#closeNote').addEventListener('click', () => {
  noteModal.classList.remove('open'); noteModal.setAttribute('aria-hidden','true');
});
noteModal.addEventListener('click', e => { if (e.target === noteModal) document.querySelector('#closeNote').click(); });
