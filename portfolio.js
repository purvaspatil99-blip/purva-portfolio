const artwork = document.querySelector('.hero-art');
const pointerMotion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

function resetPerspective() {
  artwork.style.removeProperty('--tilt-x');
  artwork.style.removeProperty('--tilt-y');
}

artwork.addEventListener('pointermove', (event) => {
  if (!pointerMotion.matches || event.pointerType !== 'mouse') return;
  const bounds = artwork.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  artwork.style.setProperty('--tilt-x', `${y * -24}deg`);
  artwork.style.setProperty('--tilt-y', `${x * 24}deg`);
});
artwork.addEventListener('pointerleave', resetPerspective);
pointerMotion.addEventListener('change', resetPerspective);

const picker = document.querySelector('.role-picker');
const roleButtons = [...picker.querySelectorAll('button')];
const roles = [...document.querySelectorAll('.timeline article')];

function selectRole(selectedIndex) {
  roleButtons.forEach((button, index) => {
    button.setAttribute('aria-pressed', String(index === selectedIndex));
    roles[index].hidden = index !== selectedIndex;
  });
}
roleButtons.forEach((button, index) => {
  const role = roles[index];
  role.id = `role-${index + 1}`;
  button.setAttribute('aria-controls', role.id);
  button.addEventListener('click', () => selectRole(index));
});
selectRole(0);
picker.hidden = false;

const sections = new IntersectionObserver((entries, observer) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add('entered');
    observer.unobserve(entry.target);
  }
}, {threshold: 0.12});

for (const item of document.querySelectorAll('.section-heading, .feature, .project-card, .split')) {
  sections.observe(item);
}
