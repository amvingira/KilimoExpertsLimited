(() => {
  const $ = (s, r = document) => r.querySelector(s);

  // Mobile menu
  const toggle = $('.nav-toggle'), nav = $('#nav');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Header shadow on scroll
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Project filter (Projects page only)
  const chips = document.querySelectorAll('.chip');
  const cards = document.querySelectorAll('.card[data-cat]');
  chips.forEach(chip => chip.addEventListener('click', () => {
    const f = chip.dataset.filter;
    chips.forEach(c => {
      c.classList.toggle('is-active', c === chip);
      c.setAttribute('aria-pressed', c === chip);
    });
    cards.forEach(card => { card.hidden = f !== 'all' && card.dataset.cat !== f; });
  }));

  // Contact form (Contact page only): validates, then opens the visitor's email app
  // with the enquiry filled in. To receive enquiries without an email app, replace this
  // with a form service such as Formspree or Netlify Forms.
  const form = $('#contact-form');
  if (form) {
    const note = $('#form-note');
    const TO = 'kilimoexpertslimited@gmail.com';
    form.addEventListener('submit', e => {
      e.preventDefault();
      const d = new FormData(form);
      let ok = true;
      ['name', 'email', 'phone', 'need', 'message'].forEach(n => {
        const el = form.elements[n];
        const bad = !el.value.trim()
          || (n === 'email' && !el.checkValidity())
          || (n === 'phone' && el.value.replace(/\D/g, '').length < 7);
        el.classList.toggle('invalid', bad);
        if (bad) ok = false;
      });
      if (!ok) { note.textContent = 'Please fill in your name, a valid email address, your phone number, the service you need and your project details.'; return; }
      const subject = encodeURIComponent(`Enquiry: ${d.get('need')}`);
      const body = encodeURIComponent(`${d.get('message')}\n\nName: ${d.get('name')}\nPhone: ${d.get('phone')}\nEmail: ${d.get('email')}`);
      window.location.href = `mailto:${TO}?subject=${subject}&body=${body}`;
      note.textContent = 'Thank you. Your email app should open with the enquiry ready to send.';
      form.reset();
    });
  }

  // WhatsApp chat button + welcome popup (shown on every page)
  // Change the number below (country code, no + or spaces) to the company's WhatsApp number.
  const WHATSAPP_NUMBER = '255665739700';
  const WHATSAPP_MESSAGE = 'Hello Kilimo Experts, I would like to ask about your services.';
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
  const wa = document.createElement('div');
  wa.className = 'wa';
  wa.innerHTML = `
    <div class="wa-pop" id="wa-pop" role="dialog" aria-label="Chat on WhatsApp" hidden>
      <button class="wa-close" type="button" aria-label="Close">&times;</button>
      <strong>Chat with us on WhatsApp</strong>
      <p>Ask about greenhouses, irrigation, dam liners or farm supplies.</p>
      <a class="btn btn-sun btn-sm" href="${waLink}" target="_blank" rel="noopener">Start chat</a>
    </div>
    <a class="wa-btn" href="${waLink}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
      <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#fff" d="M16 3.500C9.100 3.500 3.500 9 3.500 15.800c0 2.200.6 4.300 1.700 6.100L3.500 28.500l6.800-1.700c1.800 1 3.800 1.500 5.700 1.500 6.900 0 12.500-5.500 12.500-12.300S22.900 3.500 16 3.500z"/><path fill="#25D366" d="M21.200 18.600c-.3-.2-1.800-.9-2.100-1-.3-.1-.5-.2-.7.2l-1 1.200c-.2.2-.4.2-.7.1a8.500 8.500 0 0 1-4.200-3.700c-.3-.5.3-.5.9-1.600.1-.2 0-.4 0-.5l-.9-2.200c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.200 1.200-1.200 2.800s1.200 3.300 1.400 3.500c.2.2 2.400 3.700 5.800 5.100 2.100.9 2.900.9 3.400.8.500-.1 1.800-.7 2-1.400.3-.7.3-1.300.2-1.400-.1-.2-.3-.2-.6-.4z"/></svg>
    </a>`;
  document.body.appendChild(wa);
  const pop = $('#wa-pop', wa);
  const store = {
    get() { try { return sessionStorage.getItem('waPopSeen'); } catch (e) { return null; } },
    set() { try { sessionStorage.setItem('waPopSeen', '1'); } catch (e) {} }
  };
  const closePop = () => { pop.hidden = true; store.set(); };
  $('.wa-close', wa).addEventListener('click', closePop);
  pop.querySelector('a').addEventListener('click', store.set);
  if (!store.get()) setTimeout(() => { pop.hidden = false; }, 4000);

  const y = $('#year');
  if (y) y.textContent = new Date().getFullYear();
})();
