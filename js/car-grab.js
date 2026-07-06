const carousel = document.querySelector('.carousel');
const cards = carousel.querySelectorAll(':scope > .card');

function getPxValue(varName) {
  const raw = getComputedStyle(carousel).getPropertyValue(varName).trim();
  if (raw.endsWith('rem')) {
    const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
    return parseFloat(raw) * rootFontSize;
  }
  return parseFloat(raw); // handles plain px
}

function getMsValue(varName) {
  const raw = getComputedStyle(carousel).getPropertyValue(varName).trim();
  return raw.endsWith('ms') ? parseFloat(raw) : parseFloat(raw) * 1000; // assumes "s" otherwise
}

function getCardAnimation(card) {
  return card.getAnimations().find(a => a.animationName === 'marquee');
}

let dragging = false;
let startX = 0;
let baseTimes = [];
let pxPerMs = 0;

function onPointerDown(e) {
  dragging = true;
  carousel.classList.add('dragging');
  startX = e.clientX;
  carousel.setPointerCapture(e.pointerId);

  const items = parseFloat(getComputedStyle(carousel).getPropertyValue('--items'));
  const itemWidth = getPxValue('--carousel-item-width');
  const gap = getPxValue('--carousel-item-gap');
  const durationMs = getMsValue('--carousel-duration');
  const totalDistance = items * (itemWidth + gap);
  pxPerMs = totalDistance / durationMs;

  baseTimes = Array.from(cards).map(card => {
    const anim = getCardAnimation(card);
    if (anim) anim.pause();
    return anim ? anim.currentTime : 0;
  });
}

function onPointerMove(e) {
  if (!dragging) return;
  const deltaX = e.clientX - startX;
  const timeDelta = deltaX / pxPerMs;
  cards.forEach((card, idx) => {
    const anim = getCardAnimation(card);
    if (anim) anim.currentTime = baseTimes[idx] - timeDelta;
  });
}

function onPointerUp() {
  if (!dragging) return;
  dragging = false;
  carousel.classList.remove('dragging');
  if (!hovering) playAll();
  // if still hovering, leave it paused — mouseleave will resume it later
}

let hovering = false;

function pauseAll() {
  cards.forEach(card => {
    const anim = getCardAnimation(card);
    if (anim) anim.pause();
  });
}

function playAll() {
  cards.forEach(card => {
    const anim = getCardAnimation(card);
    if (anim) anim.play();
  });
}

carousel.addEventListener('mouseenter', () => {
  hovering = true;
  if (!dragging) pauseAll();
});

carousel.addEventListener('mouseleave', () => {
  hovering = false;
  if (!dragging) playAll();
});

carousel.addEventListener('pointerdown', onPointerDown);
carousel.addEventListener('pointermove', onPointerMove);
carousel.addEventListener('pointerup', onPointerUp);
carousel.addEventListener('pointercancel', onPointerUp);
carousel.addEventListener('pointerleave', (e) => { if (dragging) onPointerUp(e); });