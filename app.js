/* Sunrise demo — language switch + demo enquiry form. No libraries. */
(function () {
  var LANGS = ['hi', 'en', 'hg'];        // Hindi, English, Hinglish
  var KEY = 'sunrise-demo-lang';
  var DEFAULT = 'hg';

  function setLang(lang) {
    if (LANGS.indexOf(lang) < 0) lang = DEFAULT;
    document.documentElement.setAttribute('lang', lang === 'en' ? 'en' : 'hi');
    document.documentElement.setAttribute('data-lang', lang);
    var nodes = document.querySelectorAll('[data-hi],[data-en],[data-hg]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var val = el.getAttribute('data-' + lang);
      if (val === null) continue;
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        if (el.hasAttribute('placeholder')) el.setAttribute('placeholder', val);
        else el.value = val;
      } else {
        el.innerHTML = val;
      }
    }
    var btns = document.querySelectorAll('.lang-switch button');
    for (var j = 0; j < btns.length; j++) {
      btns[j].setAttribute('aria-pressed', btns[j].getAttribute('data-lang') === lang ? 'true' : 'false');
    }
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.lang-switch button') : null;
    if (b) { setLang(b.getAttribute('data-lang')); }
  });

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var fromUrl = (location.search.match(/[?&]lang=(hi|en|hg)/) || [])[1];
  setLang(fromUrl || saved || DEFAULT);

  /* ---- demo enquiry form ---- */
  var form = document.getElementById('enquiry-form');
  if (!form) return;
  var out = document.getElementById('enquiry-result');
  var outText = document.getElementById('enquiry-text');
  var waLink = document.getElementById('enquiry-wa');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = (form.elements.name.value || '').trim();
    var phone = (form.elements.phone.value || '').trim();
    var klass = (form.elements.klass.value || '').trim();
    var course = form.elements.course.value || '';
    var msg = (form.elements.message.value || '').trim();

    if (!name || !phone) {
      var err = document.getElementById('enquiry-error');
      var l = document.documentElement.getAttribute('data-lang') || 'hg';
      err.textContent = err.getAttribute('data-' + l) || err.textContent;
      err.style.display = 'block';
      return;
    }
    document.getElementById('enquiry-error').style.display = 'none';

    var lines = [
      'Namaste, free demo class ke liye enquiry:',
      'Naam: ' + name,
      'Phone: ' + phone,
      klass ? 'Class / Course: ' + klass : '',
      'Course: ' + course,
      msg ? 'Message: ' + msg : ''
    ].filter(Boolean);

    var text = lines.join('\n');
    outText.textContent = text;
    waLink.href = 'https://wa.me/919329824774?text=' + encodeURIComponent(text);
    out.classList.add('show');
    out.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
})();
