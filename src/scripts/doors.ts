interface DoorMeta {
  id: string;
  index: number;
  label: string;
  subtitle: string;
  checklist: string[];
  ctaLabel: string;
}

export function initDoors(): void {
  const section = document.getElementById('works');
  const doorsRow = document.getElementById('doorsRow');
  const metaScript = document.getElementById('doors-meta-json');
  const dinfoSubtitle = document.getElementById('dinfoSubtitle');
  const dinfoTitle = document.getElementById('dinfoTitle');
  const dinfoList = document.getElementById('dinfoList');
  const dinfoBtnLabel = document.getElementById('dinfoBtnLabel');
  const dinfoOpenBtn = document.getElementById('dinfoOpenBtn') as HTMLButtonElement | null;

  const drawer = document.getElementById('projectDrawer');
  const drawerClose = document.getElementById('drawerClose') as HTMLButtonElement | null;
  const drawerTag = document.getElementById('drawerTag');
  const drawerSubtitle = document.getElementById('drawerSubtitle');
  const drawerTitle = document.getElementById('drawerTitle');

  if (!section || !doorsRow || !metaScript) return;

  let doorsMeta: DoorMeta[] = [];
  try {
    doorsMeta = JSON.parse(metaScript.textContent || '[]');
  } catch {
    doorsMeta = [];
  }

  const units = Array.from(doorsRow.querySelectorAll<HTMLElement>('.unit'));
  const dots = Array.from(document.querySelectorAll<HTMLButtonElement>('.doors__dot'));

  // Entrance reveal when section scrolls into view
  const entranceObserver = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting) {
        section.classList.add('in');
        entranceObserver.disconnect();
      }
    },
    { threshold: 0.15 }
  );
  entranceObserver.observe(section);

  const renderChecklist = (items: string[]) => {
    if (!dinfoList) return;
    dinfoList.replaceChildren();
    items.forEach((text, idx) => {
      const li = document.createElement('li');
      li.style.setProperty('--li', String(idx));

      const chk = document.createElement('span');
      chk.className = 'dinfo__chk';
      chk.setAttribute('aria-hidden', 'true');

      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 12 12');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M2.2 6.3 4.8 8.8 9.8 3.4');
      svg.appendChild(path);
      chk.appendChild(svg);

      const labelSpan = document.createElement('span');
      labelSpan.textContent = text;

      li.append(chk, labelSpan);
      dinfoList.appendChild(li);
    });
  };

  const setActiveDoor = (doorId: string) => {
    const meta = doorsMeta.find((d) => d.id === doorId);
    if (!meta) return;

    units.forEach((u) => {
      u.classList.toggle('on', u.dataset.doorId === doorId);
    });
    dots.forEach((dot, idx) => {
      dot.setAttribute('aria-current', idx === meta.index ? 'true' : 'false');
    });

    if (dinfoSubtitle) dinfoSubtitle.textContent = meta.subtitle;
    if (dinfoTitle) dinfoTitle.textContent = meta.label;
    if (dinfoBtnLabel) dinfoBtnLabel.textContent = meta.ctaLabel;
    if (dinfoOpenBtn) dinfoOpenBtn.dataset.openDoor = meta.id;

    renderChecklist(meta.checklist);
  };

  // Desktop hover / focus spotlight
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  units.forEach((unit) => {
    const id = unit.dataset.doorId;
    if (!id) return;

    const btn = unit.querySelector<HTMLButtonElement>('.doorway');
    if (isFinePointer) {
      unit.addEventListener('pointerenter', () => {
        section.classList.add('focus');
        setActiveDoor(id);
      });
    }

    btn?.addEventListener('focus', () => {
      if (isFinePointer) section.classList.add('focus');
      setActiveDoor(id);
    });

    btn?.addEventListener('pointerdown', () => {
      unit.classList.add('press');
    });
    const clearPress = () => unit.classList.remove('press');
    btn?.addEventListener('pointerup', clearPress);
    btn?.addEventListener('pointerleave', clearPress);
    btn?.addEventListener('pointercancel', clearPress);
  });

  if (isFinePointer) {
    doorsRow.addEventListener('pointerleave', () => {
      section.classList.remove('focus');
    });
  }

  // Mobile horizontal carousel sync via IntersectionObserver
  const mobileMq = window.matchMedia('(max-width: 639.98px)');
  let carouselObserver: IntersectionObserver | null = null;

  const setupMobileCarouselObserver = () => {
    carouselObserver?.disconnect();
    if (!mobileMq.matches) return;

    carouselObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            const id = (entry.target as HTMLElement).dataset.doorId;
            if (id) setActiveDoor(id);
          }
        }
      },
      { root: doorsRow, threshold: 0.6 }
    );
    units.forEach((u) => carouselObserver?.observe(u));
  };

  setupMobileCarouselObserver();
  mobileMq.addEventListener('change', setupMobileCarouselObserver);

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.dotIndex || '0');
      const targetUnit = units[idx];
      if (!targetUnit) return;
      targetUnit.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      if (targetUnit.dataset.doorId) setActiveDoor(targetUnit.dataset.doorId);
    });
  });

  // Project Drawer modal management
  let lastTrigger: HTMLElement | null = null;

  const openDrawer = (doorId: string, triggerEl?: HTMLElement | null) => {
    if (!drawer) return;
    const meta = doorsMeta.find((d) => d.id === doorId);
    if (!meta) return;

    lastTrigger = triggerEl ?? (document.activeElement as HTMLElement | null);
    setActiveDoor(doorId);

    if (drawerTag) drawerTag.textContent = `DOOR 0${meta.index + 1}`;
    if (drawerSubtitle) drawerSubtitle.textContent = meta.subtitle;
    if (drawerTitle) drawerTitle.textContent = meta.label;

    const groups = drawer.querySelectorAll<HTMLElement>('[data-door-group]');
    groups.forEach((g) => {
      g.hidden = g.dataset.doorGroup !== doorId;
    });

    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    drawerClose?.focus();
  };

  const closeDrawer = () => {
    if (!drawer || !drawer.classList.contains('open')) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastTrigger?.focus();
  };

  document.addEventListener('click', (e) => {
    const trigger = (e.target as HTMLElement).closest<HTMLElement>('[data-open-door]');
    if (!trigger) return;
    const doorId = trigger.dataset.openDoor;
    if (!doorId) return;

    // Slight delay on doorway click so brass lever press is visible
    if (trigger.classList.contains('doorway')) {
      window.setTimeout(() => openDrawer(doorId, trigger), 130);
    } else {
      openDrawer(doorId, trigger);
    }
  });

  drawerClose?.addEventListener('click', closeDrawer);
  drawer?.addEventListener('click', (e) => {
    if (e.target === drawer) closeDrawer();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer?.classList.contains('open')) {
      closeDrawer();
    }
  });

  // Expose helper for navigation links targeting a specific door
  window.addEventListener('portfolio:open-door', ((e: CustomEvent<{ doorId: string }>) => {
    if (e.detail?.doorId) {
      setActiveDoor(e.detail.doorId);
      section.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => openDrawer(e.detail.doorId), 420);
    }
  }) as EventListener);
}
