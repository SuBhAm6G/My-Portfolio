export function initNotebook(): void {
  const cal = document.getElementById('cal');
  const baseText = document.getElementById('calBaseText');
  const baseNo = document.getElementById('calBaseNo');
  const leaf = document.getElementById('calLeaf');
  const face = document.getElementById('calFace');
  const rear = document.getElementById('calRear');
  const faceText = document.getElementById('calFaceText');
  const faceNo = document.getElementById('calFaceNo');
  const faceShade = document.getElementById('calFaceShade');
  const rearShade = document.getElementById('calRearShade');

  if (!cal || !baseText || !baseNo || !leaf || !face || !rear || !faceText || !faceNo || !faceShade || !rearShade) {
    return;
  }

  let roles: string[] = [];
  try {
    roles = JSON.parse(cal.dataset.roles || '[]');
  } catch {
    roles = [];
  }
  if (roles.length < 2) return;

  const totalLabel = String(roles.length).padStart(2, '0');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  const FLIP_DURATION = 1250;
  const HOLD_DURATION = 2800;

  let index = 0;
  let timerId = 0;
  let isVisible = true;
  let isFlipping = false;

  const formatIndex = (i: number) => `${String(i + 1).padStart(2, '0')} / ${totalLabel}`;

  const runFlip = () => {
    if (!isVisible || document.hidden || isFlipping) return;
    isFlipping = true;

    const currentRole = roles[index];
    const nextIndex = (index + 1) % roles.length;
    const nextRole = roles[nextIndex];

    // Face shows outgoing card while Base underneath already shows incoming card
    faceText.textContent = currentRole;
    faceNo.textContent = formatIndex(index);
    baseText.textContent = nextRole;
    baseNo.textContent = formatIndex(nextIndex);

    const leafAnim = leaf.animate(
      [
        { transform: 'translateZ(0.004em) rotateX(0deg)' },
        { transform: 'translateZ(0.004em) rotateX(352deg)' },
      ],
      {
        duration: FLIP_DURATION,
        easing: 'cubic-bezier(0.5, 0.05, 0.2, 1)',
        fill: 'forwards',
      }
    );

    face.animate(
      [
        { opacity: 1, offset: 0 },
        { opacity: 1, offset: 0.285 },
        { opacity: 0, offset: 0.295 },
        { opacity: 0, offset: 1 },
      ],
      {
        duration: FLIP_DURATION,
        easing: 'linear',
        fill: 'forwards',
      }
    );

    faceShade.animate(
      [
        { opacity: 0, offset: 0 },
        { opacity: 0.45, offset: 0.2 },
        { opacity: 0, offset: 0.275 },
        { opacity: 0, offset: 1 },
      ],
      {
        duration: FLIP_DURATION,
        easing: 'linear',
        fill: 'forwards',
      }
    );

    rearShade.animate(
      [
        { opacity: 0.55 },
        { opacity: 0 },
      ],
      {
        duration: 1125,
        easing: 'cubic-bezier(0.3, 0.6, 0.4, 1)',
        fill: 'forwards',
      }
    );

    rear.animate(
      [
        { opacity: 1, offset: 0 },
        { opacity: 1, offset: 0.48 },
        { opacity: 0, offset: 0.85 },
        { opacity: 0, offset: 1 },
      ],
      {
        duration: FLIP_DURATION,
        easing: 'linear',
        fill: 'forwards',
      }
    );

    leafAnim.onfinish = () => {
      index = nextIndex;
      isFlipping = false;
      faceText.textContent = nextRole;
      faceNo.textContent = formatIndex(nextIndex);
      scheduleNext();
    };
  };

  const scheduleNext = () => {
    window.clearTimeout(timerId);
    if (!isVisible || document.hidden) return;
    timerId = window.setTimeout(runFlip, HOLD_DURATION);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      isVisible = Boolean(entry?.isIntersecting);
      if (isVisible && !document.hidden) {
        scheduleNext();
      } else {
        window.clearTimeout(timerId);
      }
    },
    { threshold: 0.1 }
  );

  observer.observe(cal);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      window.clearTimeout(timerId);
    } else if (isVisible) {
      scheduleNext();
    }
  });

  scheduleNext();
}
