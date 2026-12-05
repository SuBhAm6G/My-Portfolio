export function initStory(): void {
  const section = document.getElementById('about');
  const yearWrap = document.getElementById('storyYear');
  const whenEl = document.getElementById('storyWhen');
  const countEl = document.getElementById('storyCount');
  if (!section || !yearWrap) return;

  const chapters = Array.from(section.querySelectorAll<HTMLElement>('.ch'));
  const ambLayers = Array.from(section.querySelectorAll<HTMLElement>('.story__amb'));
  const digitCols = Array.from(yearWrap.querySelectorAll<HTMLElement>('.dg__c'));
  const totalLabel = String(chapters.length).padStart(2, '0');

  const setActiveChapter = (index: number) => {
    const ch = chapters[index];
    if (!ch) return;

    chapters.forEach((item, idx) => item.classList.toggle('on', idx === index));
    ambLayers.forEach((amb, idx) => amb.classList.toggle('on', idx === index));

    const yearStr = ch.dataset.year || '2026';
    yearStr.split('').forEach((char, colIdx) => {
      const col = digitCols[colIdx];
      if (col) col.style.setProperty('--d', char);
    });

    if (whenEl) whenEl.textContent = ch.dataset.when || '';
    if (countEl) countEl.textContent = `${String(index + 1).padStart(2, '0')} / ${totalLabel}`;
    section.classList.toggle('is-now', ch.dataset.now === '1');
  };

  // Active chapter observer
  const chapterObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const idx = Number((entry.target as HTMLElement).dataset.chIndex || '0');
          setActiveChapter(idx);
        }
      }
    },
    { rootMargin: '-38% 0px -42% 0px', threshold: 0.05 }
  );

  chapters.forEach((ch) => chapterObserver.observe(ch));

  // Scroll-scrubbed progress --p (0..1)
  let rafPending = false;
  const updateProgress = () => {
    rafPending = false;
    const rect = section.getBoundingClientRect();
    const totalScrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    const scrolled = Math.min(totalScrollable, Math.max(0, -rect.top));
    const p = scrolled / totalScrollable;
    section.style.setProperty('--p', p.toFixed(4));
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateProgress);
      }
    },
    { passive: true }
  );

  updateProgress();
}
