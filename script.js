// script.js
// Lightweight interactions: mobile menu, modal apply form, smooth scroll & form submission stub.

document.addEventListener('DOMContentLoaded', () => {
  // set year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile menu toggle
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('primary-nav');
  menuToggle?.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    // simple toggle of nav display
    if (nav.style.display === 'block') {
      nav.style.display = '';
    } else {
      nav.style.display = 'block';
      nav.style.position = 'absolute';
      nav.style.top = '64px';
      nav.style.right = '16px';
      nav.style.background = 'white';
      nav.style.padding = '12px';
      nav.style.borderRadius = '8px';
      nav.style.boxShadow = '0 8px 30px rgba(2,6,23,0.12)';
    }
  });

  // Smooth scrolling for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href');
      if(href === '#') return;
      const target = document.querySelector(href);
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
        // close mobile nav if open
        if(window.innerWidth < 980 && nav.style.display === 'block'){
          nav.style.display = '';
          menuToggle.setAttribute('aria-expanded','false');
        }
      }
    });
  });

  // Modal logic
  const modal = document.getElementById('modal');
  const applyBtn = document.getElementById('apply-btn');
  const applyNowBtn = document.getElementById('apply-now');
  const modalClose = document.getElementById('modal-close');
  const modalCancel = document.getElementById('modal-cancel');
  const form = document.getElementById('apply-form');
  const formMessage = document.getElementById('form-message');

  function openModal(){
    modal.setAttribute('aria-hidden','false');
    modal.style.display='flex';
    // focus the first input
    const first = modal.querySelector('input,select,button');
    first?.focus();
  }
  function closeModal(){
    modal.setAttribute('aria-hidden','true');
    modal.style.display='';
    formMessage.textContent = '';
    form.reset();
  }

  applyBtn?.addEventListener('click', openModal);
  applyNowBtn?.addEventListener('click', openModal);
  modalClose?.addEventListener('click', closeModal);
  modalCancel?.addEventListener('click', closeModal);

  // close modal on Escape
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal();
  });

  // Simple form handler (stub for demo; replace with real endpoint)
  form?.addEventListener('submit', (e)=>{
    e.preventDefault();
    // gather values
    const fd = new FormData(form);
    const name = fd.get('name')?.toString() ?? '';
    const email = fd.get('email')?.toString() ?? '';
    const program = fd.get('program')?.toString() ?? '';

    // Very light validation
    if(!name || !email || !program){
      formMessage.textContent = 'Please complete all required fields.';
      formMessage.style.color = 'crimson';
      return;
    }

    // Simulate submission
    formMessage.style.color = 'var(--accent)';
    formMessage.textContent = 'Submitting...';

    // Simulated network delay (demo): remove/replace with real fetch to backend
    setTimeout(()=>{
      formMessage.textContent = 'Thank you! Your expression of interest has been received. Admissions will contact you shortly.';
      form.reset();
    }, 900);
  });

  // Accessibility: click outside modal to close
  modal?.addEventListener('click', (ev)=>{
    if(ev.target === modal) closeModal();
  });
});
