const caseStudy = document.querySelector('.feature');
const motionAllowed = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

caseStudy?.addEventListener('pointermove', (event) => {
  if (!motionAllowed.matches || event.pointerType !== 'mouse') return;
  const bounds = caseStudy.getBoundingClientRect();
  const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
  const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
  caseStudy.style.setProperty('--tilt-x', `${vertical * -5}deg`);
  caseStudy.style.setProperty('--tilt-y', `${horizontal * 5}deg`);
});

caseStudy?.addEventListener('pointerleave', () => {
  caseStudy.style.removeProperty('--tilt-x');
  caseStudy.style.removeProperty('--tilt-y');
});
