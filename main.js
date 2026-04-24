// ── Back to Top ──────────────────────────────────────────
const btn = document.getElementById('backToTop');
if (btn) {
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 300);
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ── Product Modals (index.html only) ─────────────────────
function openModal(product) {
  const ids = {
    iphone: 'modalIphone',
    macbook: 'modalMacbook',
    mac: 'modalMac',
    airpods: 'modalAirpods'
  };
  const el = document.getElementById(ids[product]);
  if (el) new bootstrap.Modal(el).show();
}

// ── Contact Form Validation (contact.html only) ───────────
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById('fname');
    const email = document.getElementById('femail');
    const msg = document.getElementById('fmessage');

    if (!name.value.trim()) {
      name.classList.add('is-invalid'); name.classList.remove('is-valid');
      valid = false;
    } else {
      name.classList.remove('is-invalid'); name.classList.add('is-valid');
    }

    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRx.test(email.value.trim())) {
      email.classList.add('is-invalid'); email.classList.remove('is-valid');
      valid = false;
    } else {
      email.classList.remove('is-invalid'); email.classList.add('is-valid');
    }

    if (!msg.value.trim()) {
      msg.classList.add('is-invalid'); msg.classList.remove('is-valid');
      valid = false;
    } else {
      msg.classList.remove('is-invalid'); msg.classList.add('is-valid');
    }

    if (valid) {
      const alert = document.getElementById('successAlert');
      alert.style.display = 'block';
      this.reset();
      document.querySelectorAll('.is-valid').forEach(el => el.classList.remove('is-valid'));
      setTimeout(() => alert.style.display = 'none', 6000);
    }
  });

  ['fname', 'femail', 'fmessage'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', function () {
      this.classList.remove('is-invalid');
    });
  });
}
