(function () {
  // Repassa os parâmetros do anúncio (UTMs, fbclid) para o funil atual no upnexo.site
  var incoming = new URLSearchParams(location.search);
  document.querySelectorAll('[data-go]').forEach(function (a) {
    var url = new URL(a.getAttribute('href'));
    incoming.forEach(function (v, k) { if (!url.searchParams.has(k)) url.searchParams.set(k, v); });
    if (!url.searchParams.has('utm_content')) url.searchParams.set('utm_content', 'funilv1');
    a.setAttribute('href', url.toString());
  });

  // Contador de seguidores do celular
  var num = document.getElementById('sim-num');
  var fol = document.getElementById('sim-followers');
  var fill = document.getElementById('sim-fill');
  var notif = document.getElementById('notif-new');
  if (!num) return;
  var start = 1247, target = 25000, n = start;
  function fmtK(v) { return v >= 1000 ? (v / 1000).toFixed(1).replace('.0', '') + 'k' : String(v); }
  var timer = setInterval(function () {
    n += Math.floor(60 + Math.random() * 140);
    if (n >= target) { n = target; clearInterval(timer); }
    num.textContent = n.toLocaleString('en-US');
    fol.textContent = fmtK(n);
    fill.style.width = Math.min(100, (n / target) * 100).toFixed(2) + '%';
    if (notif) notif.textContent = '+' + (n - start) + ' new followers';
  }, 120);
})();
