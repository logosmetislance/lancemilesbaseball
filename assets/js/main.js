document.addEventListener('DOMContentLoaded', () => {
  // Dynamic Year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile menu toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileNav = document.getElementById('mobileNav');
  const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-cta-btn');

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
      });
    });
  }

  // Header scroll appearance
  const header = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.06)';
    } else {
      header.style.boxShadow = 'none';
    }
  });

  // Expandable Image Lightbox Modal
  const modal = document.createElement('div');
  modal.className = 'image-modal-overlay';
  modal.innerHTML = `
    <button class="image-modal-close" aria-label="Close image popup">&times;</button>
    <img src="" alt="" class="image-modal-content">
    <div class="image-modal-caption"></div>
  `;
  document.body.appendChild(modal);

  const modalImg = modal.querySelector('.image-modal-content');
  const modalCaption = modal.querySelector('.image-modal-caption');
  const modalClose = modal.querySelector('.image-modal-close');

  const openModal = (src, alt, captionText) => {
    modalImg.src = src;
    modalImg.alt = alt || '';
    modalCaption.textContent = captionText || alt || '';
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // Attach click to all about images and gallery photos
  const clickableImgs = document.querySelectorAll('.about-img, .gallery-img, .facility-photo-img');
  clickableImgs.forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
      let caption = '';
      const parentCard = img.closest('.about-image-card, .gallery-item, .facility-photo-card');
      if (parentCard) {
        const capEl = parentCard.querySelector('.img-caption, .gallery-overlay, .facility-photo-caption');
        if (capEl) caption = capEl.innerText.trim();
      }
      openModal(img.src, img.alt, caption);
    });
  });

  // Accordion Expand/Collapse for FAQ
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');
        // Toggle current item
        item.classList.toggle('active');
        trigger.setAttribute('aria-expanded', !isOpen);
      });
    }
  });

  // Contact Coach Pop-Up Modal (coachlancemiles@gmail.com)
  const COACH_EMAIL = 'coachlancemiles@gmail.com';
  const contactStyle = document.createElement('style');
  contactStyle.textContent = `
    .contact-modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(10, 15, 24, 0.72);
      backdrop-filter: blur(5px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 1rem;
      z-index: 9999;
    }
    .contact-modal-overlay.active {
      display: flex;
    }
    .contact-modal-card {
      width: 100%;
      max-width: 440px;
      background: #ffffff;
      color: #0f172a;
      border-radius: 16px;
      padding: 1.75rem 1.5rem 1.5rem;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
      position: relative;
      text-align: center;
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    }
    .contact-modal-close {
      position: absolute;
      top: 12px;
      right: 12px;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: none;
      background: #f1f5f9;
      color: #0f172a;
      font-size: 1.25rem;
      line-height: 1;
      cursor: pointer;
    }
    .contact-modal-close:hover {
      background: #0f172a;
      color: #ffffff;
    }
    .contact-modal-eyebrow {
      display: inline-block;
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #16a34a;
      margin-bottom: 0.35rem;
    }
    .contact-modal-title {
      font-family: 'Cinzel', serif;
      font-size: 1.35rem;
      font-weight: 700;
      color: #0f172a;
      margin: 0 0 0.5rem 0;
    }
    .contact-modal-sub {
      font-size: 0.92rem;
      color: #475569;
      margin: 0 0 1rem 0;
    }
    .contact-email-box {
      background: #f8fafc;
      border: 1.5px solid #e2e8f0;
      border-radius: 10px;
      padding: 0.85rem 1rem;
      font-size: 1.05rem;
      font-weight: 700;
      color: #0f172a;
      margin-bottom: 1.15rem;
      word-break: break-all;
    }
    .contact-modal-actions {
      display: flex;
      gap: 0.65rem;
      justify-content: center;
      flex-wrap: wrap;
    }
    .contact-btn-mail {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0.7rem 1.3rem;
      border-radius: 999px;
      background: #0f172a;
      color: #ffffff;
      text-decoration: none;
      font-size: 0.9rem;
      font-weight: 600;
      border: 1.5px solid #0f172a;
      cursor: pointer;
    }
    .contact-btn-mail:hover {
      background: #16a34a;
      border-color: #16a34a;
    }
    .contact-btn-copy {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0.7rem 1.2rem;
      border-radius: 999px;
      background: #ffffff;
      color: #0f172a;
      font-size: 0.9rem;
      font-weight: 600;
      border: 1.5px solid #cbd5e1;
      cursor: pointer;
      font-family: inherit;
    }
    .contact-btn-copy:hover {
      border-color: #0f172a;
      background: #f8fafc;
    }
  `;
  document.head.appendChild(contactStyle);

  const contactModal = document.createElement('div');
  contactModal.className = 'contact-modal-overlay';
  contactModal.setAttribute('role', 'dialog');
  contactModal.setAttribute('aria-modal', 'true');
  contactModal.setAttribute('aria-label', 'Email Coach Lance Miles');
  contactModal.innerHTML = `
    <div class="contact-modal-card">
      <button type="button" class="contact-modal-close" aria-label="Close">&times;</button>
      <span class="contact-modal-eyebrow">Direct Email</span>
      <h3 class="contact-modal-title">Email Coach Lance Miles</h3>
      <p class="contact-modal-sub">Send an email directly to Coach Miles:</p>
      <div class="contact-email-box">${COACH_EMAIL}</div>
      <div class="contact-modal-actions">
        <a href="mailto:${COACH_EMAIL}?subject=Lance%20Miles%20Baseball%20Inquiry" class="contact-btn-mail">Open Email App</a>
        <button type="button" class="contact-btn-copy">Copy Email</button>
      </div>
    </div>
  `;
  document.body.appendChild(contactModal);

  const closeContactModal = () => {
    contactModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  contactModal.querySelector('.contact-modal-close').addEventListener('click', closeContactModal);
  contactModal.addEventListener('click', (e) => {
    if (e.target === contactModal) closeContactModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && contactModal.classList.contains('active')) {
      closeContactModal();
    }
  });

  const copyBtn = contactModal.querySelector('.contact-btn-copy');
  copyBtn.addEventListener('click', () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(COACH_EMAIL).then(() => {
        copyBtn.textContent = 'Copied!';
        setTimeout(() => { copyBtn.textContent = 'Copy Email'; }, 2000);
      });
    }
  });

  document.querySelectorAll('.contact-coach-trigger').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (mobileNav) mobileNav.classList.remove('open');
      contactModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  // Custom Compact Solid-White Schedule a Call Pop-Up Modal
  const GCAL_BOOKING_URL = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ0TE89fVj-Ps4w4ypc7TPFyNUsm_0vAtIPh6MG5eGZbsPXHGMfxM8dURW7PgLZ3eNhV-Vqn--Oh?gv=true';
  const scheduleModal = document.createElement('div');
  scheduleModal.className = 'schedule-modal-overlay';
  scheduleModal.setAttribute('role', 'dialog');
  scheduleModal.setAttribute('aria-modal', 'true');
  scheduleModal.setAttribute('aria-label', 'Schedule a Call with Coach Lance Miles');
  scheduleModal.innerHTML = `
    <div class="schedule-modal-card">
      <div class="schedule-modal-header">
        <div>
          <span class="schedule-modal-eyebrow">Phone Call or FaceTime</span>
          <h3 class="schedule-modal-title">Schedule a Call</h3>
        </div>
        <button type="button" class="schedule-modal-close" aria-label="Close">&times;</button>
      </div>
      <div class="schedule-modal-body">
        <iframe data-src="${GCAL_BOOKING_URL}" title="Schedule a Call with Coach Lance Miles" frameborder="0"></iframe>
      </div>
    </div>
  `;
  document.body.appendChild(scheduleModal);

  const scheduleIframe = scheduleModal.querySelector('iframe');
  const openScheduleModal = () => {
    if (scheduleIframe && !scheduleIframe.getAttribute('src')) {
      scheduleIframe.setAttribute('src', scheduleIframe.dataset.src);
    }
    scheduleModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };
  const closeScheduleModal = () => {
    scheduleModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  scheduleModal.querySelector('.schedule-modal-close').addEventListener('click', closeScheduleModal);
  scheduleModal.addEventListener('click', (e) => {
    if (e.target === scheduleModal) closeScheduleModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && scheduleModal.classList.contains('active')) {
      closeScheduleModal();
    }
  });

  document.querySelectorAll('.schedule-call-trigger').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (mobileNav) mobileNav.classList.remove('open');
      openScheduleModal();
    });
  });
});
