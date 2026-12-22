// Stretch the sidebar photo so its bottom edge lines up with the end of the
// first bio paragraph. The paragraph's height depends on the viewport width, so
// this is measured, not set in CSS. Desktop only: on phones the photo is a
// small square beside the name. Without JS the CSS 4:5 crop still applies.
(function () {
  const img = document.querySelector(".about-layout .profile img");
  const bio = document.querySelector(".about-main .clearfix > p:not(.hero-link-line)");
  if (!img || !bio) return;

  const desktop = window.matchMedia("(min-width: 768px)");

  const fit = function () {
    if (!desktop.matches) {
      img.style.height = "";
      return;
    }
    const box = img.getBoundingClientRect();
    const target = bio.getBoundingClientRect().bottom - box.top;
    // Never shorter than the 4:5 crop, never taller than twice the width.
    const h = Math.max(box.width * 1.25, Math.min(target, box.width * 2));
    img.style.height = Math.round(h) + "px";
  };

  fit();
  window.addEventListener("load", fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  // Refit when the bio column changes width (window resize, sidebar toggles).
  if ("ResizeObserver" in window) {
    let lastWidth = 0;
    new ResizeObserver(function (entries) {
      const w = entries[0].contentRect.width;
      if (w !== lastWidth) {
        lastWidth = w;
        fit();
      }
    }).observe(bio);
  } else {
    window.addEventListener("resize", fit);
  }
})();
