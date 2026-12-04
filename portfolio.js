const motionAllowed = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

for (const surface of document.querySelectorAll('[data-tilt]')) {
  const resetTilt = () => {
    surface.style.removeProperty('--tilt-x');
    surface.style.removeProperty('--tilt-y');
  };
  surface.addEventListener('pointermove', (event) => {
    if (!motionAllowed.matches || event.pointerType !== 'mouse') return;
    const bounds = surface.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    surface.style.setProperty('--tilt-x', `${y * -22}deg`);
    surface.style.setProperty('--tilt-y', `${x * 22}deg`);
  });
  surface.addEventListener('pointerleave', resetTilt);
  motionAllowed.addEventListener('change', resetTilt);
}

const captions = {
  testing: 'I analyze water and test raw materials, in-process samples, and finished beverages.',
  inspection: 'I conduct daily GMP and food safety inspections across three beverage production lines.',
  records: 'I prepare, review, or support more than 50 SOPs, batch records, and quality reports each month.'
};

const lab = document.querySelector('.lab');
const controls = lab.querySelector('.lab-controls');
const buttons = [...controls.querySelectorAll('button')];

for (const button of buttons) {
  button.addEventListener('click', () => {
    const view = button.dataset.view;
    lab.dataset.active = view;
    for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
    lab.querySelector('.lab-caption').textContent = captions[view];
  });
}
controls.hidden = false;

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const replay = lab.querySelector('.replay');
const stage = lab.querySelector('.lab-stage');
replay.hidden = reducedMotion.matches;
reducedMotion.addEventListener('change', () => {
  replay.hidden = reducedMotion.matches;
});
replay.addEventListener('click', () => {
  for (const animation of stage.getAnimations({ subtree: true })) {
    if (animation.animationName === 'lab-arrive' || animation.animationName === 'lab-scan') {
      animation.currentTime = 0;
      animation.play();
    }
  }
});

const sectionObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add('entered');
    sectionObserver.unobserve(entry.target);
  }
}, { threshold: 0.12 });

for (const section of document.querySelectorAll('.section')) sectionObserver.observe(section);

const progress = document.createElement('div');
progress.className = 'reading-progress';
progress.setAttribute('aria-hidden', 'true');
document.body.prepend(progress);
function updateProgress() {
  const maximum = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.setProperty('--progress', maximum > 0 ? Math.min(1, Math.max(0, window.scrollY / maximum)) : 0);
}
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
document.addEventListener('toggle', updateProgress, true);
updateProgress();
