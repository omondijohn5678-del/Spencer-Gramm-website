// set footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile menu open/close
function openMobileMenu(){ const m = document.getElementById('mobileMenu'); if(m){ m.style.right='0'; m.setAttribute('aria-hidden','false'); } }
function closeMobileMenu(){ const m = document.getElementById('mobileMenu'); if(m){ m.style.right='-320px'; m.setAttribute('aria-hidden','true'); } }

// Scroll progress & parallax
const heroBg = document.querySelector('.hero-bg');
window.addEventListener('scroll', () => {
  // progress bar
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
  const progress = document.getElementById('progress');
  if(progress) progress.style.width = pct + '%';

  // gentle parallax
  if(heroBg) heroBg.style.transform = `translateY(${window.scrollY * 0.08}px)`;
}, { passive: true });

// Intersection animations
const animated = document.querySelectorAll('[data-animate]');
const io = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const el = entry.target;
      const d = parseInt(el.getAttribute('data-delay')) || 0;
      setTimeout(()=> el.classList.add('in-view'), d);
      obs.unobserve(el);
    }
  });
}, { threshold: 0.12 });
animated.forEach(el => io.observe(el));

// initial styles for animation targets
const setUp = () => {
  document.querySelectorAll('[data-animate="fade-up"]').forEach(el => { el.style.opacity=0; el.style.transform='translateY(20px)'; el.style.transition='all .8s cubic-bezier(.16,.9,.3,1)'; });
  document.querySelectorAll('[data-animate="fade-right"]').forEach(el => { el.style.opacity=0; el.style.transform='translateX(-30px)'; el.style.transition='all .8s cubic-bezier(.16,.9,.3,1)'; });
  document.querySelectorAll('[data-animate="fade-left"]').forEach(el => { el.style.opacity=0; el.style.transform='translateX(30px)'; el.style.transition='all .8s cubic-bezier(.16,.9,.3,1)'; });
  document.querySelectorAll('[data-animate="slide-left"]').forEach(el => { el.style.opacity=0; el.style.transform='translateX(40px)'; el.style.transition='all .9s cubic-bezier(.16,.9,.3,1)'; });
  document.querySelectorAll('[data-animate="zoom"]').forEach(el => { el.style.opacity=0; el.style.transform='scale(.94)'; el.style.transition='all .7s cubic-bezier(.16,.9,.3,1)'; });
};
setUp();

// observe and flip visible styles
const mo = new MutationObserver(muts => {
  muts.forEach(m => {
    if(m.attributeName === 'class' && m.target.classList.contains('in-view')){
      m.target.style.opacity = 1;
      m.target.style.transform = 'none';
    }
  });
});
animated.forEach(el => mo.observe(el, { attributes: true }));

// Particles (subtle gold sparks)
(function(){
  const canvas = document.getElementById('particles');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = canvas.width = window.innerWidth;
  let H = canvas.height = window.innerHeight;
  const sparks = [];
  function rand(min,max){ return Math.random()*(max-min)+min }
  function create(n=24){
    for(let i=0;i<n;i++){
      sparks.push({
        x: rand(W*0.12, W*0.9),
        y: rand(H*0.12, H*0.6),
        vx: rand(-0.12,0.12),
        vy: rand(-0.18,0.18),
        r: rand(0.6,2.6),
        a: rand(0.12,0.6),
        f: Math.random()*0.02
      });
    }
  }
  function resize(){ W=canvas.width=window.innerWidth; H=canvas.height=window.innerHeight; sparks.length=0; create(28); }
  window.addEventListener('resize', resize);
  create();

  function draw(){
    ctx.clearRect(0,0,W,H);
    for(let s of sparks){
      s.x += s.vx; s.y += s.vy + Math.sin(Date.now()/1500 + s.x)*0.02;
      s.a += (Math.random()-0.5)*s.f;
      s.a = Math.max(0.05, Math.min(0.95, s.a));
      if(s.x < 0) s.x = W; if(s.x > W) s.x = 0;
      if(s.y < 0) s.y = H; if(s.y > H) s.y = 0;
      const g = ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,s.r*6);
      g.addColorStop(0, `rgba(212,175,55,${s.a*0.92})`);
      g.addColorStop(0.25, `rgba(212,175,55,${s.a*0.45})`);
      g.addColorStop(1, `rgba(2,30,90,0)`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2); ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// Contact form stub
function submitForm(e){
  e.preventDefault();
  const name = document.getElementById('name')?.value.trim();
  const email = document.getElementById('email')?.value.trim();
  const fb = document.getElementById('form-feedback');
  if(!name || !email){
    if(fb){ fb.textContent = 'Please provide name & email.'; fb.style.color = '#c0392b'; }
    return;
  }
  if(fb){ fb.textContent = 'Sending...'; fb.style.color = '#1b3b65'; }
  setTimeout(()=> {
    if(fb){ fb.textContent = 'Message sent — we will contact you shortly!'; fb.style.color = '#0b6b3a'; }
    e.target.reset();
  }, 900);
}

// tilt on services
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left)/r.width - 0.5;
    const y = (e.clientY - r.top)/r.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${ -y*6 }deg) rotateY(${ x*8 }deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', ()=> card.style.transform = '');
});
