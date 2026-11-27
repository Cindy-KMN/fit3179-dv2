(function () {
  var options = { actions: false, renderer: 'svg', tooltip: { theme: 'light' } };
  var views = [];

  function load(el) {
    if (el.dataset.loaded) return;
    el.dataset.loaded = '1';
    vegaEmbed(el, el.dataset.spec, options)
      .then(function (result) {
        el.querySelectorAll('.loading').forEach(function (n) { n.remove(); });
        views.push(result.view);
      })
      .catch(function (err) {
        console.error('Chart failed:', el.dataset.spec, err);
        el.innerHTML = '<p class="loading">Sorry, this chart could not be loaded. Please refresh the page.</p>';
      });
  }

  function start() {
  var charts = document.querySelectorAll('.chart[data-spec]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { load(e.target); io.unobserve(e.target); }
      });
    }, { rootMargin: '700px 0px' });
    charts.forEach(function (c) { io.observe(c); });
  } else {
    charts.forEach(load);
  }
  }
  // wait for the web fonts so Vega measures axis labels with the real font
  var fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
  Promise.race([fontsReady, new Promise(function (r) { setTimeout(r, 2500); })]).then(start, start);

  var timer;
  window.addEventListener('resize', function () {
    clearTimeout(timer);
    timer = setTimeout(function () {
      views.forEach(function (v) { try { v.resize().runAsync(); } catch (e) { /* ignore */ } });
    }, 150);
  });
})();
