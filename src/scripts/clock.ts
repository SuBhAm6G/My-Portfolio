export function initClock(): void {
  const timeEl = document.getElementById('istTime');
  const dateEl = document.getElementById('istDate');
  if (!timeEl) return;

  const timeFormatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const dateFormatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  let timerId = 0;

  const updateAndSchedule = () => {
    const now = new Date();
    timeEl.textContent = timeFormatter.format(now).replace(/\s?(am|pm)/i, (m) => m.trim().toLowerCase());
    if (dateEl) {
      dateEl.textContent = dateFormatter.format(now);
    }

    // Align next update strictly to the next minute boundary (zero 1s polling)
    window.clearTimeout(timerId);
    const msToNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds() + 60;
    timerId = window.setTimeout(updateAndSchedule, Math.max(1000, msToNextMinute));
  };

  updateAndSchedule();

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) updateAndSchedule();
  });
}
