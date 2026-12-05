export function initModalsAndChrome(): void {
  const header = document.getElementById('siteHeader');
  const toTopBtn = document.getElementById('toTopBtn') as HTMLButtonElement | null;
  const toTopCircle = document.getElementById('toTopProgress') as SVGCircleElement | null;
  const footer = document.getElementById('contact-footer');
  const hero = document.getElementById('home');

  // Mobile Nav Drawer
  const navDrawer = document.getElementById('mobileNavDrawer');
  const menuOpenBtn = document.getElementById('menuOpenBtn') as HTMLButtonElement | null;
  const menuCloseBtn = document.getElementById('menuCloseBtn') as HTMLButtonElement | null;

  // Contact Modal
  const contactModal = document.getElementById('contactModal');
  const contactClose = document.getElementById('contactClose') as HTMLButtonElement | null;
  const contactForm = document.getElementById('contactForm') as HTMLFormElement | null;
  const contactStatus = document.getElementById('contactStatus');
  const copyEmailBtn = document.getElementById('copyEmailBtn') as HTMLButtonElement | null;
  const footerCopyEmail = document.getElementById('footerCopyEmail') as HTMLButtonElement | null;

  // Holographic Ability Card Modal
  const holoModal = document.getElementById('holoModal');
  const holoOpen = document.getElementById('holoOpen') as HTMLButtonElement | null;
  const holoClose = document.getElementById('holoClose') as HTMLButtonElement | null;
  const holoCard = document.getElementById('holoCard');

  let lastFocused: HTMLElement | null = null;

  const setModalState = (modal: HTMLElement | null, open: boolean, focusTarget?: HTMLElement | null) => {
    if (!modal) return;
    if (open) {
      lastFocused = document.activeElement as HTMLElement | null;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      focusTarget?.focus();
    } else if (modal.classList.contains('open')) {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      lastFocused?.focus();
    }
  };

  // Mobile Nav Drawer handlers
  const openMobileNav = () => {
    menuOpenBtn?.setAttribute('aria-expanded', 'true');
    setModalState(navDrawer, true, menuCloseBtn);
  };
  const closeMobileNav = () => {
    menuOpenBtn?.setAttribute('aria-expanded', 'false');
    setModalState(navDrawer, false);
  };

  menuOpenBtn?.addEventListener('click', openMobileNav);
  menuCloseBtn?.addEventListener('click', closeMobileNav);

  // Unified Navigation Buttons (Desktop Nav + Mobile Drawer)
  document.addEventListener('click', (e) => {
    const navBtn = (e.target as HTMLElement).closest<HTMLElement>('[data-nav-target]');
    if (!navBtn) return;

    const type = navBtn.dataset.navType;
    const target = navBtn.dataset.navTarget || '#home';
    const doorId = navBtn.dataset.doorId;

    if (navDrawer?.classList.contains('open')) {
      closeMobileNav();
    }

    if (type === 'modal') {
      setModalState(contactModal, true, contactClose);
      return;
    }

    if (type === 'door' && doorId) {
      window.dispatchEvent(new CustomEvent('portfolio:open-door', { detail: { doorId } }));
      return;
    }

    const el = document.querySelector(target);
    el?.scrollIntoView({ behavior: 'smooth' });
  });

  // Contact Modal triggers
  document.addEventListener('click', (e) => {
    const openBtn = (e.target as HTMLElement).closest('[data-open-contact]');
    if (openBtn) {
      setModalState(contactModal, true, contactClose);
    }
  });
  contactClose?.addEventListener('click', () => setModalState(contactModal, false));
  contactModal?.addEventListener('click', (e) => {
    if (e.target === contactModal) setModalState(contactModal, false);
  });

  // Copy Email helper (with execCommand fallback + status message)
  const copyTextToClipboard = async (text: string): Promise<boolean> => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  };

  const handleCopyEmail = async (btn: HTMLButtonElement | null, defaultLabel: string) => {
    if (!btn) return;
    const email = btn.dataset.email || '';
    if (!email) return;
    const copied = await copyTextToClipboard(email);
    const span = btn.querySelector('span') || btn;
    span.textContent = copied ? 'Copied!' : email;
    if (contactStatus && btn === copyEmailBtn) {
      contactStatus.classList.remove('is-error');
      contactStatus.textContent = copied
        ? `Copied ${email} to clipboard.`
        : `Email address: ${email}`;
    }
    window.setTimeout(() => {
      span.textContent = defaultLabel;
    }, 2400);
  };

  copyEmailBtn?.addEventListener('click', () => {
    const email = copyEmailBtn.dataset.email || 'email';
    handleCopyEmail(copyEmailBtn, `Copy ${email}`);
  });
  footerCopyEmail?.addEventListener('click', () => handleCopyEmail(footerCopyEmail, 'Copy email'));

  // Contact Form Submission (Formspree / Web3Forms / mailto fallback)
  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!contactStatus) return;

    const formData = new FormData(contactForm);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const focus = String(formData.get('focus') || 'Opportunity');
    const message = String(formData.get('message') || '').trim();

    if (!name || !email || !message) {
      contactStatus.classList.add('is-error');
      contactStatus.textContent = 'Please fill in your name, email, and message.';
      return;
    }

    contactStatus.classList.remove('is-error');
    const provider = contactForm.dataset.provider || 'mailto';
    const endpoint = contactForm.dataset.endpoint || '';
    const targetEmail = contactForm.dataset.email || '';

    if (provider !== 'mailto' && endpoint) {
      contactStatus.textContent = 'Sending message...';
      try {
        if (provider === 'web3forms' && contactForm.dataset.accessKey) {
          formData.set('access_key', contactForm.dataset.accessKey);
        }
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: formData,
        });
        if (!res.ok) throw new Error('Request failed');
        contactStatus.textContent = 'Message sent! Thanks for reaching out.';
        contactForm.reset();
        return;
      } catch {
        contactStatus.classList.add('is-error');
        contactStatus.textContent = 'Network send failed—opening your email client instead.';
      }
    }

    const subject = encodeURIComponent(`[Portfolio · ${focus}] From ${name}`);
    const body = encodeURIComponent(`Hi Subham,\n\n${message}\n\nFrom: ${name} (${email})`);
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
    contactStatus.textContent = `Opened email draft to ${targetEmail} (or use Copy email above).`;
  });

  // Ability Card Modal
  holoOpen?.addEventListener('click', () => setModalState(holoModal, true, holoClose));
  holoClose?.addEventListener('click', () => setModalState(holoModal, false));
  holoModal?.addEventListener('click', (e) => {
    if (e.target === holoModal) setModalState(holoModal, false);
  });
  holoCard?.addEventListener('click', () => holoCard.classList.toggle('flip'));
  holoCard?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      holoCard.classList.toggle('flip');
    }
  });

  // Escape key closes active overlay
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (contactModal?.classList.contains('open')) setModalState(contactModal, false);
    if (holoModal?.classList.contains('open')) setModalState(holoModal, false);
    if (navDrawer?.classList.contains('open')) closeMobileNav();
  });

  // Scroll-to-Top handlers
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  toTopBtn?.addEventListener('click', scrollToTop);
  document.getElementById('footerTopBtn')?.addEventListener('click', scrollToTop);

  // Header stuck/away & To-Top ring progress
  const CIRCUMFERENCE = 163.36;
  let lastY = window.scrollY;
  let scrollRaf = 0;

  const onScrollFrame = () => {
    scrollRaf = 0;
    const y = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, y / maxScroll));

    if (header) {
      header.classList.toggle('stuck', y > 36);
      const goingDown = y > lastY + 8 && y > 180;
      const goingUp = y < lastY - 6 || y <= 180;
      if (goingDown) header.classList.add('away');
      else if (goingUp) header.classList.remove('away');
      document.documentElement.style.setProperty('--hdr-h', `${header.offsetHeight}px`);
    }

    if (toTopBtn && toTopCircle) {
      const nearPageBottom = y + window.innerHeight >= document.documentElement.scrollHeight - 220;
      toTopBtn.classList.toggle('show', y > 420 && !nearPageBottom);
      toTopCircle.style.strokeDashoffset = (CIRCUMFERENCE * (1 - ratio)).toFixed(2);

      if (footer) {
        const footerTop = footer.getBoundingClientRect().top;
        toTopBtn.dataset.on = footerTop < window.innerHeight - 40 ? 'dark' : 'light';
      }
    }

    lastY = y;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(onScrollFrame);
    },
    { passive: true }
  );
  onScrollFrame();

  // Pause ambient CSS loops when Hero or Footer are off-screen or document is hidden
  const pauseTargets = [hero, footer].filter((el): el is HTMLElement => Boolean(el));
  const pauseObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        (entry.target as HTMLElement).dataset.paused = entry.isIntersecting ? 'false' : 'true';
      }
    },
    { threshold: 0.01 }
  );
  pauseTargets.forEach((el) => pauseObserver.observe(el));

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      pauseTargets.forEach((el) => {
        el.dataset.paused = 'true';
      });
    }
  });
}
