/* CTPENN — demo network graph, loaded lazily.
   vis-network.min.js is 477KB and the demo graph sits far below the fold
   (and only exists on the homepage), so neither script may download on
   page load. When #demo-graph scrolls near the viewport, load the vendor
   bundle first, then demo-graph.js (which needs the global `vis`).
   On pages without #demo-graph this no-ops and nothing is fetched. */
(function () {
  var container = document.getElementById('demo-graph');
  if (!container) return;
  var loaded = false;
  function loadScript(src, done) {
    var s = document.createElement('script');
    s.src = src;
    s.onload = done;
    s.onerror = done;
    document.head.appendChild(s);
  }
  function start() {
    if (loaded) return;
    loaded = true;
    loadScript('/js/vis-network.min.js', function () {
      loadScript('/js/demo-graph.js');
    });
  }
  if (window.IntersectionObserver) {
    var io = new IntersectionObserver(function (entries) {
      if (entries[0] && entries[0].isIntersecting) { io.disconnect(); start(); }
    }, { rootMargin: '400px' });
    io.observe(container);
  } else {
    start();
  }
})();
