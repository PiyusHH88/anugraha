const nav = document.querySelector('.nav');
const toggle = document.querySelector('.menu-toggle');
toggle.addEventListener('click', () => nav.classList.toggle('open'));
document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

const header = document.getElementById('header');
const topBtn = document.getElementById('top');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 30 ? '0 4px 20px rgba(20,25,20,.06)' : 'none';
  topBtn.classList.toggle('show', window.scrollY > 600);
});
topBtn.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

const tabs = document.querySelectorAll('.tab');
const rows = document.querySelectorAll('.menu-row');
function filterMenu(cat){
  rows.forEach(row => row.classList.toggle('hidden', row.dataset.cat !== cat));
}
filterMenu('starters');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
  filterMenu(tab.dataset.cat);
}));

const form = document.getElementById('bookingForm');
const toast = document.getElementById('toast');
form.addEventListener('submit', e => {
  e.preventDefault();
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
  form.reset();
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.animate(
        [{opacity:0, transform:'translateY(22px)'},{opacity:1, transform:'translateY(0)'}],
        {duration:650, easing:'cubic-bezier(.2,.7,.2,1)', fill:'forwards'}
      );
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12});
document.querySelectorAll('.dish-card,.value,.review-grid article,.story-copy,.story-visual,.gallery-grid img').forEach(el => {
  el.style.opacity = 0;
  observer.observe(el);
});
