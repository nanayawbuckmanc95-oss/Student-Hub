/* Device-local display preferences and app installation. */
(() => {
  const key = 'studenthub:text-size';
  const sizes = ['standard', 'large', 'extra'];
  const scales = {standard: 1, large: 1.15, extra: 1.3};
  let size = 'standard';
  try { size = localStorage.getItem(key) || size; } catch {}
  if (!sizes.includes(size)) size = 'standard';
  function applySize() {
    document.documentElement.style.setProperty('--text-scale', scales[size]);
  }
  applySize();
  window.StudentHubUI = {
    sizeControl() {
      return `<label class="text-size-control">Text size <select data-text-size aria-label="Text size">${sizes.map((s, i) => `<option value="${s}" ${s === size ? 'selected' : ''}>${['Standard','Large','Extra large'][i]}</option>`).join('')}</select></label>`;
    }
  };
  document.addEventListener('change', e => {
    if (!e.target.matches('[data-text-size]') || !sizes.includes(e.target.value)) return;
    size = e.target.value;
    applySize();
    try { localStorage.setItem(key, size); } catch {}
    document.querySelectorAll('[data-text-size]').forEach(el => { el.value = size; });
  });
  let promptEvent = null;
  let dismissed = false;
  try { dismissed = sessionStorage.getItem('studenthub:install-dismissed') === '1'; } catch {}
  const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  function syncBanner() {
    const banner = document.getElementById('installBanner');
    if (!banner) return;
    banner.hidden = installed() || dismissed;
    document.documentElement.style.setProperty('--install-height', banner.hidden ? '0px' : banner.offsetHeight + 'px');
  }
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    promptEvent = e;
    syncBanner();
  });
  window.addEventListener('appinstalled', () => {
    promptEvent = null;
    dismissed = true;
    syncBanner();
  });
  document.addEventListener('click', async e => {
    if (e.target.closest('#dismissInstall')) {
      dismissed = true;
      try { sessionStorage.setItem('studenthub:install-dismissed', '1'); } catch {}
      syncBanner();
    }
    if (e.target.closest('#closeInstallHelp')) document.getElementById('installHelp').close();
    if (!e.target.closest('[data-install-app]')) return;
    if (promptEvent) {
      const event = promptEvent;
      promptEvent = null;
      try {
        await event.prompt();
        const choice = await event.userChoice;
        if (choice.outcome === 'accepted') { dismissed = true; syncBanner(); }
        return;
      } catch {}
    }
    const dialog = document.getElementById('installHelp');
    const instructions = document.getElementById('installInstructions');
    instructions.textContent = installed() ? 'StudentHub is already open as an installed app.' :
      /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
      ? 'In Safari, tap Share, then Add to Home Screen. Confirm the name and tap Add.'
      : 'Look for Install app or Add to Home Screen in your browser menu. In Chrome or Edge, you may also see an install icon in the address bar. If your browser does not support installation, open StudentHub in a supported browser.';
    if (!dialog.open) dialog.showModal();
  });
  document.addEventListener('DOMContentLoaded', () => {
    syncBanner();
    const banner = document.getElementById('installBanner');
    if (banner && 'ResizeObserver' in window) new ResizeObserver(syncBanner).observe(banner);
    window.addEventListener('resize', syncBanner);
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Installation may be unavailable in some browser environments.
      });
    }
  });
})();
