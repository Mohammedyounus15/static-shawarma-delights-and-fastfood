/* =========================================================
   Nav: solid background after scrolling past hero
   ========================================================= */
const header = document.getElementById('siteHeader');
function updateHeaderState(){
  if(window.scrollY > 40){
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}
updateHeaderState();
window.addEventListener('scroll', updateHeaderState, { passive: true });

/* =========================================================
   Mobile nav toggle
   ========================================================= */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

/* =========================================================
   Scroll reveal animations
   ========================================================= */
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => io.observe(el));

/* =========================================================
   Safety net: make sure autoplay videos actually start.
   Some mobile browsers need an explicit .play() call even
   with autoplay/muted/playsinline set.
   ========================================================= */
document.querySelectorAll('video[autoplay]').forEach(video => {
  const tryPlay = () => {
    const playPromise = video.play();
    if(playPromise !== undefined){
      playPromise.catch(() => {
        /* Autoplay blocked — will start on first user interaction. */
        const resume = () => { video.play(); document.removeEventListener('touchstart', resume); document.removeEventListener('click', resume); };
        document.addEventListener('touchstart', resume, { once: true });
        document.addEventListener('click', resume, { once: true });
      });
    }
  };
  if(video.readyState >= 2){ tryPlay(); }
  else { video.addEventListener('loadeddata', tryPlay, { once: true }); }
});
