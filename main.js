/* Exploded-view drawing: assembles once on load, then the button toggles it. */
const valve = document.getElementById('valve');
const toggle = document.getElementById('valveToggle');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setAssembled(assembled) {
  valve.classList.toggle('is-assembled', assembled);
  toggle.textContent = assembled ? 'Explode' : 'Assemble';
  toggle.setAttribute('aria-pressed', String(assembled));
}

if (valve && toggle) {
  toggle.addEventListener('click', () => {
    setAssembled(!valve.classList.contains('is-assembled'));
  });

  // The one orchestrated moment: show it assembled, then pull it apart
  // once the drawing is actually on screen (it sits below the fold on phones).
  if (!reduceMotion && 'IntersectionObserver' in window) {
    setAssembled(true);
    const once = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      once.disconnect();
      setTimeout(() => setAssembled(false), 500);
    }, { threshold: 0.6 });
    once.observe(valve);
  }
}

/* Mark the nav link for the section in view. */
const links = [...document.querySelectorAll('.top nav a')];
const byId = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    const link = byId.get(entry.target.id);
    if (!link) return;
    if (entry.isIntersecting) {
      links.forEach(a => a.removeAttribute('aria-current'));
      link.setAttribute('aria-current', 'true');
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
byId.forEach((_, id) => {
  const section = document.getElementById(id);
  if (section) observer.observe(section);
});
