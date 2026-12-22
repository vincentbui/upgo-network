/* Banner Giáng sinh cho khối hero.
   Tự bật/tắt theo giờ Việt Nam. Hết END, trang tự trở về banner mặc định, không cần deploy lại.
   Xem thử: thêm ?xmas=on hoặc ?xmas=off vào địa chỉ trang. */
(() => {
  const START = Date.parse('2026-12-22T00:00:00+07:00');
  const END = Date.parse('2026-12-30T00:00:00+07:00'); // hết ngày 29/12

  const root = document.documentElement;
  const preview = new URLSearchParams(window.location.search).get('xmas');
  const isActive = () => {
    if (preview === 'on') return true;
    if (preview === 'off') return false;
    const now = Date.now();
    return now >= START && now < END;
  };

  function addArt(parent, name, className) {
    const img = document.createElement('img');
    img.src = `./${name}.svg?v=20261222`;
    img.alt = '';
    img.className = `xmas-art ${className}`;
    img.setAttribute('aria-hidden', 'true');
    parent.prepend(img);
  }

  function sync() {
    const active = isActive();
    root.classList.toggle('is-xmas', active);
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const hasArt = hero.querySelector('.xmas-art');
    if (active && !hasArt) {
      addArt(hero, 'xmas-snow', 'xmas-snow');
      addArt(hero, 'xmas-ornaments', 'xmas-ornaments');
      addArt(hero.querySelector('.hero-symbol'), 'xmas-tree', 'xmas-tree');
    } else if (!active && hasArt) {
      hero.querySelectorAll('.xmas-art').forEach((el) => el.remove());
    }
  }

  sync(); // chạy ngay trong <head> để không nháy banner cũ
  document.addEventListener('DOMContentLoaded', sync);

  // Trang đang mở lúc giao mốc cũng tự chuyển.
  [START, END].forEach((moment) => {
    const wait = moment - Date.now();
    if (wait > 0 && wait < 2 ** 31) window.setTimeout(sync, wait + 50);
  });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });
})();
