const MAGNETIC_STRENGTH = 0.22;
const MAGNETIC_MAX_PX = 6;
const CARD_TILT_MAX = 14;

export function initHoverPC(): void {
  const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!isDesktopPointer || reducedMotion) return;

  // 1. Magnetic Buttons (.magnetic)
  const magneticEls = document.querySelectorAll<HTMLElement>('.magnetic');
  magneticEls.forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - (rect.left + rect.width / 2)) * MAGNETIC_STRENGTH;
      const relY = (e.clientY - (rect.top + rect.height / 2)) * MAGNETIC_STRENGTH;
      const mx = Math.max(-MAGNETIC_MAX_PX, Math.min(MAGNETIC_MAX_PX, relX));
      const my = Math.max(-MAGNETIC_MAX_PX, Math.min(MAGNETIC_MAX_PX, relY));
      el.style.setProperty('--mx', `${mx.toFixed(1)}px`);
      el.style.setProperty('--my', `${my.toFixed(1)}px`);
    });

    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--mx', '0px');
      el.style.setProperty('--my', '0px');
    });
  });

  // 2. Custom Floating Door Cursor (sleeping rAF lerp inside #doorsRow)
  const doorsRow = document.getElementById('doorsRow');
  const doorCursor = document.getElementById('doorCursor');

  if (doorsRow && doorCursor) {
    let targetX = -999;
    let targetY = -999;
    let curX = -999;
    let curY = -999;
    let active = false;
    let cursorRaf = 0;

    const tickCursor = () => {
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;
      doorCursor.style.transform = `translate3d(${(curX + 16).toFixed(1)}px, ${(curY - 18).toFixed(1)}px, 0) scale(1)`;

      if (active || Math.abs(targetX - curX) > 0.4 || Math.abs(targetY - curY) > 0.4) {
        cursorRaf = requestAnimationFrame(tickCursor);
      } else {
        cursorRaf = 0;
      }
    };

    doorsRow.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch' || window.innerWidth < 1024) return;
      active = true;
      curX = e.clientX;
      curY = e.clientY;
      targetX = e.clientX;
      targetY = e.clientY;
      doorCursor.classList.add('is-visible');
      if (!cursorRaf) cursorRaf = requestAnimationFrame(tickCursor);
    });

    doorsRow.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || window.innerWidth < 1024) {
        doorCursor.classList.remove('is-visible');
        return;
      }
      targetX = e.clientX;
      targetY = e.clientY;
      const unit = (e.target as HTMLElement).closest<HTMLElement>('.unit');
      if (unit?.dataset.cursor) {
        doorCursor.textContent = unit.dataset.cursor;
      }
      if (!cursorRaf) cursorRaf = requestAnimationFrame(tickCursor);
    });

    doorsRow.addEventListener('pointerleave', () => {
      active = false;
      doorCursor.classList.remove('is-visible');
      if (cursorRaf) {
        cancelAnimationFrame(cursorRaf);
        cursorRaf = 0;
      }
    });
  }

  // 3. 3D Holographic Ability Card Pointer Parallax & Foil Glare
  const holoCard = document.getElementById('holoCard');
  if (holoCard) {
    holoCard.addEventListener('pointermove', (e) => {
      if (holoCard.classList.contains('flip')) return;
      holoCard.classList.add('is-tilting');
      const rect = holoCard.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      const ry = (nx - 0.5) * 2 * CARD_TILT_MAX;
      const rx = -(ny - 0.5) * 2 * CARD_TILT_MAX;

      holoCard.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      holoCard.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
      holoCard.style.setProperty('--px', `${(nx * 100).toFixed(1)}%`);
      holoCard.style.setProperty('--py', `${(ny * 100).toFixed(1)}%`);
    });

    holoCard.addEventListener('pointerleave', () => {
      holoCard.classList.remove('is-tilting');
      holoCard.style.setProperty('--rx', '0deg');
      holoCard.style.setProperty('--ry', '0deg');
      holoCard.style.setProperty('--px', '50%');
      holoCard.style.setProperty('--py', '50%');
    });
  }
}
