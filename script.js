// E-Book Notes Website JavaScript
// This file adds beginner-friendly interactivity: dark mode, sidebar toggle, accordions, scroll reveal, active table of contents.

const body = document.body;
const themeButtons = document.querySelectorAll('.theme-toggle');
const savedTheme = localStorage.getItem('notes-theme');

if (savedTheme === 'dark') {
  body.classList.add('dark');
  themeButtons.forEach(button => button.textContent = '☀️');
}

themeButtons.forEach(button => {
  button.addEventListener('click', () => {
    body.classList.toggle('dark');
    const isDark = body.classList.contains('dark');
    localStorage.setItem('notes-theme', isDark ? 'dark' : 'light');
    themeButtons.forEach(btn => btn.textContent = isDark ? '☀️' : '🌙');
  });
});

const sidebarToggle = document.querySelector('.sidebar-toggle');
if (sidebarToggle) {
  sidebarToggle.addEventListener('click', () => body.classList.toggle('sidebar-open'));
}

document.querySelectorAll('.toc-list a').forEach(link => {
  link.addEventListener('click', () => body.classList.remove('sidebar-open'));
});

document.querySelectorAll('.accordion button').forEach(button => {
  button.addEventListener('click', () => button.parentElement.classList.toggle('open'));
});

const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1 });
revealItems.forEach(item => revealObserver.observe(item));

const backToTop = document.querySelector('.back-to-top');
if (backToTop) {
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('show', window.scrollY > 500);
  });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

const sections = document.querySelectorAll('section[id], article[id]');
const tocLinks = document.querySelectorAll('.toc-list a');
if (sections.length && tocLinks.length) {
  const activeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        tocLinks.forEach(link => link.classList.remove('active'));
        const active = document.querySelector(`.toc-list a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => activeObserver.observe(section));
}
