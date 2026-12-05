export function initThemeCord(): void {
  const hit = document.getElementById('cordHit') as HTMLButtonElement | null;
  const path = document.getElementById('cordPath') as SVGPathElement | null;
  const bob = document.getElementById('cordBob') as SVGGElement | null;
  if (!hit || !path || !bob) return;

  const ANCHOR_X = 278;
  const REST_Y = 144;
  const BOB_OFFSET = 8;
  const PULL_THRESHOLD = 26;

  let x = ANCHOR_X;
  let y = REST_Y;
  let vx = 0;
  let vy = 0;
  let dragging = false;
  let startClientX = 0;
  let startClientY = 0;
  let rafId = 0;

  const isDark = () => document.documentElement.getAttribute('data-mode') === 'dark';

  const syncAriaAndMeta = (dark: boolean) => {
    hit.setAttribute('aria-checked', String(dark));
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#1A1818' : '#E8E4E0');
  };

  syncAriaAndMeta(isDark());

  const applyThemeToggle = () => {
    const nextDark = !isDark();
    const commit = () => {
      if (nextDark) {
        document.documentElement.setAttribute('data-mode', 'dark');
      } else {
        document.documentElement.removeAttribute('data-mode');
      }
      try {
        localStorage.setItem('subham-theme', nextDark ? 'dark' : 'light');
      } catch {}
      syncAriaAndMeta(nextDark);
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };

    if (!reducedMotion && typeof docWithVT.startViewTransition === 'function') {
      docWithVT.startViewTransition(commit);
    } else {
      commit();
    }
  };

  const renderCord = () => {
    const ctrlX = ANCHOR_X + (x - ANCHOR_X) * 0.45;
    const ctrlY = y * 0.52;
    const lineEndY = Math.max(24, y - BOB_OFFSET);
    path.setAttribute('d', `M ${ANCHOR_X} 0 Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${x.toFixed(1)} ${lineEndY.toFixed(1)}`);
    bob.setAttribute('transform', `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
    hit.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  };

  const stepSpring = () => {
    if (dragging) {
      rafId = 0;
      return;
    }

    const stiffness = 0.16;
    const damping = 0.82;

    const ax = (ANCHOR_X - x) * stiffness;
    const ay = (REST_Y - y) * stiffness;

    vx = (vx + ax) * damping;
    vy = (vy + ay) * damping;
    x += vx;
    y += vy;

    renderCord();

    const settled =
      Math.abs(ANCHOR_X - x) < 0.15 &&
      Math.abs(REST_Y - y) < 0.15 &&
      Math.abs(vx) < 0.15 &&
      Math.abs(vy) < 0.15;

    if (settled) {
      x = ANCHOR_X;
      y = REST_Y;
      vx = 0;
      vy = 0;
      renderCord();
      rafId = 0;
    } else {
      rafId = requestAnimationFrame(stepSpring);
    }
  };

  const ensureSpring = () => {
    if (!rafId) {
      rafId = requestAnimationFrame(stepSpring);
    }
  };

  renderCord();

  hit.addEventListener('pointerdown', (e) => {
    dragging = true;
    startClientX = e.clientX;
    startClientY = e.clientY;
    hit.setPointerCapture(e.pointerId);
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  });

  hit.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = Math.max(-52, Math.min(52, e.clientX - startClientX));
    const dy = Math.max(-18, Math.min(64, e.clientY - startClientY));
    x = ANCHOR_X + dx * 0.72;
    y = REST_Y + dy * 0.82;
    renderCord();
  });

  const finishDrag = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    const pulledDistance = y - REST_Y;
    const totalMovement = Math.hypot(e.clientX - startClientX, e.clientY - startClientY);
    if (pulledDistance > PULL_THRESHOLD || totalMovement < 8) {
      applyThemeToggle();
      vy = -8;
    }
    ensureSpring();
  };

  hit.addEventListener('pointerup', finishDrag);
  hit.addEventListener('pointercancel', () => {
    dragging = false;
    ensureSpring();
  });

  // Keyboard activation support
  hit.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      applyThemeToggle();
      vy = 10;
      ensureSpring();
    }
  });

  // Subtle hover micro-tug on pointer-fine desktop
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    hit.addEventListener('pointerenter', () => {
      if (!dragging) {
        vx += 2.2;
        vy += 3.5;
        ensureSpring();
      }
    });
  }
}
