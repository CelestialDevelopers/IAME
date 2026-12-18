/* "Why IAME" flowchart (home page).
   When the flowchart scrolls into view the rail draws itself, each numbered node pops as the line reaches it, its stem
   grows and its card settles in. After that a small dot travels the rail on a slow loop and each node pulses as the dot
   passes; the loop pauses while the section is off-screen. The motion itself is CSS (see "Why IAME" in site.css);
   this script measures where each node sits along the rail and switches the state classes. Without it, or with
   prefers-reduced-motion, the flowchart is simply shown complete. */
(function () {
  'use strict';
  var flow = document.querySelector('[data-flow]');
  if (!flow) return;
  var rail = flow.querySelector('.flow__rail');
  var steps = Array.prototype.slice.call(flow.querySelectorAll('.flow__step'));
  var DRAW = 1.6; // seconds; keep in step with --draw in site.css

  // Each node's place along the rail (0..1) lines its pop and its pulse up with the line and the dot.
  function measure() {
    var r = rail.getBoundingClientRect(), across = r.width >= r.height, len = across ? r.width : r.height;
    if (!len) return;
    flow.style.setProperty('--len', len + 'px');
    steps.forEach(function (st) {
      var n = st.querySelector('.flow__node').getBoundingClientRect();
      var c = across ? n.left + n.width / 2 - r.left : n.top + n.height / 2 - r.top;
      st.style.setProperty('--at', Math.min(1, Math.max(0, c / len)).toFixed(4));
    });
  }
  measure();
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(flow);
  else window.addEventListener('resize', measure);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  flow.classList.add('is-ready');
  new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      flow.classList.toggle('is-visible', en.isIntersecting);
      if (en.isIntersecting && !flow.classList.contains('is-drawn')) {
        flow.classList.add('is-drawn');
        // Start the loop once the last card has settled.
        setTimeout(function () { flow.classList.add('is-live'); }, (DRAW + 1) * 1000);
      }
    });
  }, { threshold: 0.2 }).observe(flow);
})();
