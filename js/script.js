// ========== DOM READY ==========
document.addEventListener('DOMContentLoaded', function () {

  // ========== MOBILE MENU TOGGLE ==========
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');

  if (hamburger) {
    hamburger.addEventListener('click', function () {
      this.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
  }

  // Tutup menu saat link diklik (mobile)
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // ========== STICKY NAVBAR ==========
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ========== SMOOTH SCROLLING ==========
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ========== FAQ ACCORDION ==========
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(function (item) {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', function () {
      const isActive = item.classList.contains('active');

      // Tutup semua FAQ
      faqItems.forEach(function (faq) {
        faq.classList.remove('active');
      });

      // Buka yang diklik jika sebelumnya tidak aktif
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // ========== FORM VALIDATION ==========
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      let isValid = true;

      // Validasi Nama
      const name = document.getElementById('name');
      const nameError = document.getElementById('nameError');
      if (name.value.trim() === '') {
        name.parentElement.classList.add('error');
        nameError.textContent = 'Nama tidak boleh kosong';
        isValid = false;
      } else {
        name.parentElement.classList.remove('error');
      }

      // Validasi Email
      const email = document.getElementById('email');
      const emailError = document.getElementById('emailError');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email.value.trim() === '') {
        email.parentElement.classList.add('error');
        emailError.textContent = 'Email tidak boleh kosong';
        isValid = false;
      } else if (!emailRegex.test(email.value.trim())) {
        email.parentElement.classList.add('error');
        emailError.textContent = 'Format email tidak valid';
        isValid = false;
      } else {
        email.parentElement.classList.remove('error');
      }

      // Validasi No HP
      const phone = document.getElementById('phone');
      const phoneError = document.getElementById('phoneError');
      if (phone.value.trim() === '') {
        phone.parentElement.classList.add('error');
        phoneError.textContent = 'Nomor HP tidak boleh kosong';
        isValid = false;
      } else {
        phone.parentElement.classList.remove('error');
      }

      // Validasi Pesan
      const message = document.getElementById('message');
      const messageError = document.getElementById('messageError');
      if (message.value.trim() === '') {
        message.parentElement.classList.add('error');
        messageError.textContent = 'Pesan tidak boleh kosong';
        isValid = false;
      } else {
        message.parentElement.classList.remove('error');
      }

      // Jika semua valid
      if (isValid) {
        alert('Terima kasih! Pesan Anda telah terkirim. Kami akan menghubungi Anda segera.');
        contactForm.reset();
      }
    });

    // Hapus error saat user mengetik
    const formInputs = contactForm.querySelectorAll('input, textarea');
    formInputs.forEach(function (input) {
      input.addEventListener('input', function () {
        this.parentElement.classList.remove('error');
      });
    });
  }

  // ========== SCROLL REVEAL ANIMATION ==========
  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

});
