/* Ask the Archive — shared widget. Vanilla JS, no dependencies.
 *
 * Drop-in usage:
 *   <link rel="stylesheet" href="/js/ask-widget.css">
 *   <div id="ask-archive" data-endpoint="/api/ask" data-collection="club-ctp"></div>
 *   <script src="/js/ask-widget.js"></script>
 *   <script>AskArchive.init(document.getElementById('ask-archive'));</script>
 *
 * The widget reads data-endpoint (default /api/ask) and data-collection from
 * the mount element. It streams the answer, renders [n] citations as links
 * to the source pages, and shows a friendly message for limit/config errors.
 * A Club CTP member token, if present in localStorage under 'club-ctp-token',
 * is sent as the x-club-ctp-token header (hook only — no auth is built here).
 */
(function () {
  'use strict';

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function renderCitations(text, sources) {
    // Replace [1], [2] ... with links to the cited source pages.
    var frag = document.createDocumentFragment();
    var last = 0;
    var re = /\[(\d+)\]/g;
    var m;
    while ((m = re.exec(text)) !== null) {
      if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      var n = parseInt(m[1], 10);
      var src = sources[n - 1];
      if (src && src.url) {
        var a = document.createElement('a');
        a.href = src.url;
        a.target = '_blank';
        a.rel = 'noopener';
        a.className = 'ask-cite';
        a.textContent = '[' + n + ']';
        a.title = src.title || '';
        frag.appendChild(a);
      } else {
        frag.appendChild(document.createTextNode(m[0]));
      }
      last = m.index + m[0].length;
    }
    if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
    return frag;
  }

  function init(mount) {
    if (!mount || mount._askInit) return;
    mount._askInit = true;
    var endpoint = mount.getAttribute('data-endpoint') || '/api/ask';
    var collection = mount.getAttribute('data-collection') || 'club-ctp';
    var titles = {
      'club-ctp': 'Ask the Magazine',
      ctpeteams: 'Ask the CTPETEAMS docs',
      ctpenn: 'Ask the Network',
    };
    var title = mount.getAttribute('data-title') || titles[collection] || 'Ask the Archive';

    mount.classList.add('ask-archive');
    mount.appendChild(el('h3', 'ask-title', title));
    mount.appendChild(el('p', 'ask-sub', 'Answers come from the archive, with links to the source pages.'));
    var form = el('form', 'ask-form');
    var input = el('input', 'ask-input');
    input.type = 'text';
    input.placeholder = mount.getAttribute('data-placeholder') || 'Ask a question…';
    input.setAttribute('aria-label', 'Your question');
    input.maxLength = 1000;
    var btn = el('button', 'ask-button', 'Ask');
    btn.type = 'submit';
    form.appendChild(input);
    form.appendChild(btn);
    mount.appendChild(form);
    var status = el('p', 'ask-status');
    mount.appendChild(status);
    var answer = el('div', 'ask-answer');
    answer.style.display = 'none';
    mount.appendChild(answer);
    var sourcesBox = el('div', 'ask-sources');
    sourcesBox.style.display = 'none';
    mount.appendChild(sourcesBox);

    var history = [];
    var busy = false;

    function setStatus(text) { status.textContent = text || ''; }

    function showSources(sources) {
      sourcesBox.innerHTML = '';
      if (!sources || !sources.length) { sourcesBox.style.display = 'none'; return; }
      sourcesBox.style.display = '';
      sourcesBox.appendChild(el('h4', 'ask-sources-title', 'Sources'));
      var ul = el('ul', 'ask-sources-list');
      sources.forEach(function (s) {
        var li = el('li', 'ask-source');
        var a = el('a', 'ask-source-link', '[' + s.n + '] ' + (s.title || s.url));
        a.href = s.url || '#';
        a.target = '_blank';
        a.rel = 'noopener';
        li.appendChild(a);
        if (s.snippet) li.appendChild(el('span', 'ask-source-snippet', ' — ' + s.snippet));
        ul.appendChild(li);
      });
      sourcesBox.appendChild(ul);
    }

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (busy) return;
      var q = input.value.trim();
      if (q.length < 3) { setStatus('Please ask a fuller question.'); return; }
      busy = true;
      btn.disabled = true;
      input.disabled = true;
      answer.style.display = '';
      answer.textContent = '';
      sourcesBox.style.display = 'none';
      setStatus('Searching the archive…');
      var fullText = '';
      var sources = [];
      var token = null;
      try { token = window.localStorage.getItem('club-ctp-token'); } catch (e) { token = null; }
      var headers = { 'Content-Type': 'application/json' };
      if (token) headers['x-club-ctp-token'] = token;

      fetch(endpoint, {
        method: 'POST',
        headers: headers,
        body: JSON.stringify({ collection: collection, question: q, history: history.slice(-6) }),
      }).then(function (r) {
        if (!r.ok) {
          return r.json().catch(function () { return {}; }).then(function (j) {
            throw new Error(j.message || j.error || ('Request failed (' + r.status + ')'));
          });
        }
        if (!r.body || !r.body.getReader) throw new Error('Streaming is not supported in this browser.');
        setStatus('');
        var reader = r.body.getReader();
        var decoder = new TextDecoder();
        var buf = '';
        function pump() {
          return reader.read().then(function (step) {
            if (step.done) return;
            buf += decoder.decode(step.value, { stream: true });
            var lines = buf.split('\n');
            buf = lines.pop();
            lines.forEach(function (line) {
              var t = line.trim();
              if (t.indexOf('event:') === 0) return;
              if (t.indexOf('data:') !== 0) return;
              var payload = t.slice(5).trim();
              if (!payload) return;
              var evt;
              try { evt = JSON.parse(payload); } catch (e) { return; }
              if (evt.sources) { sources = evt.sources; showSources(sources); }
              if (evt.text) {
                fullText += evt.text;
                answer.innerHTML = '';
                answer.appendChild(renderCitations(fullText, sources));
              }
              if (evt.message) { setStatus(evt.message); }
            });
            return pump();
          });
        }
        return pump();
      }).then(function () {
        if (fullText) history.push({ role: 'user', content: q }, { role: 'assistant', content: fullText.slice(0, 500) });
        if (history.length > 6) history = history.slice(-6);
      }).catch(function (e) {
        setStatus(e.message || 'The archive search is unavailable right now.');
      }).finally(function () {
        busy = false;
        btn.disabled = false;
        input.disabled = false;
        input.focus();
      });
    });
  }

  window.AskArchive = { init: init };
})();
