(function () {
  'use strict';

  document.documentElement.classList.add('js');

  function initHeader() {
    const header = document.getElementById('site-header');
    const toggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('site-nav');
    if (!header || !toggle || !nav) return;

    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const setOpen = (open) => {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
  }

  function initReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('in'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1 }
    );
    elements.forEach((el) => observer.observe(el));
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    const note = document.getElementById('form-note');
    if (!form || !note) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const button = form.querySelector('button[type="submit"]');
      const originalText = button.textContent;
      button.disabled = true;
      button.textContent = 'Sending...';
      note.textContent = '';

      const data = Object.fromEntries(new FormData(form).entries());
      data.company = data.company || 'Not provided';
      data.phone = data.phone || 'Not provided';

      try {
        const response = await fetch('https://formsubmit.co/ajax/mehihamza1@gmail.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error('Request failed');

        note.textContent = 'Thank you. Your enquiry has been sent and we will be in touch.';
        form.reset();
      } catch {
        note.textContent = 'Could not send your message. Please email info@vezeon.live directly.';
      } finally {
        button.disabled = false;
        button.textContent = originalText;
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initReveal();
    initContactForm();
  });
})();
