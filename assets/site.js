/* Hako website: language, the download button for this device, the moving icon, and the release details. */
'use strict';

(function () {
  let lang = window.hakoLanguage();
  let text = window.hakoApplyLanguage(lang);
  let release = null;

  // The button for the device this page is open on comes first and dark.
  const ua = navigator.userAgent || '';
  const isAndroid = /Android/i.test(ua);
  const isApplePhone = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  const platform = isAndroid ? 'android' : (isApplePhone ? 'iphone' : 'mac');
  for (const button of document.querySelectorAll('.actions [data-platform]')) {
    button.classList.toggle('primary', button.dataset.platform === platform);
  }

  // The icon in the hero plays its little story only while it can be seen.
  const scene = document.querySelector('.scene');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let inView = true;

  function updateScene() {
    if (!scene) return;
    scene.classList.toggle('playing', !reduceMotion.matches);
    scene.classList.toggle('paused', !inView || document.hidden);
  }

  if (scene && 'IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      inView = entries.some((entry) => entry.isIntersecting);
      updateScene();
    }).observe(scene);
  }
  if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', updateScene);
  document.addEventListener('visibilitychange', updateScene);
  updateScene();

  // Release details: versions, date, sizes, checksums.
  function formatDate(iso) {
    const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!parts) return '';
    return text.dateFormat
      .replace('{d}', String(Number(parts[3])))
      .replace('{m}', text.months[Number(parts[2]) - 1])
      .replace('{y}', parts[1]);
  }

  function formatSize(bytes) {
    if (typeof bytes !== 'number' || !(bytes > 0)) return '';
    // One decimal; Uzbek and Russian write it with a comma.
    const number = (Math.round(bytes / 100000) / 10).toFixed(1);
    return (lang === 'en' ? number : number.replace('.', ',')) + ' MB';
  }

  const isSum = (value) => typeof value === 'string' && /^[0-9a-f]{64}$/.test(value);

  function showRelease() {
    if (!release) return;
    const version = document.getElementById('version');
    if (version && release.mac && release.android && release.ios) {
      version.textContent = text.version
        .replace('{mac}', release.mac.version)
        .replace('{android}', release.android.version)
        .replace('{ios}', release.ios.version)
        .replace('{date}', formatDate(release.date));
    }
    for (const key of ['mac', 'android', 'ios']) {
      const item = release[key];
      if (!item) continue;
      const sum = document.getElementById('sum-' + key);
      if (sum && isSum(item.sha256)) sum.textContent = item.sha256;
      for (const size of document.querySelectorAll('[data-size="' + key + '"]')) size.textContent = formatSize(item.size);
    }
    const cert = document.getElementById('apk-cert');
    if (cert && release.android && isSum(release.android.certificateSha256)) {
      cert.textContent = release.android.certificateSha256.match(/../g).join(':').toUpperCase();
    }
    const verify = document.getElementById('verify');
    if (verify) verify.hidden = false;
  }

  window.hakoLanguageButtons((picked) => {
    lang = picked;
    text = window.hakoApplyLanguage(lang);
    showRelease();
  });

  fetch('assets/release.json', { cache: 'no-cache', credentials: 'omit' })
    .then((response) => (response.ok ? response.json() : null))
    .then((data) => { release = data && data.mac ? data : null; showRelease(); })
    .catch(() => {});
})();
