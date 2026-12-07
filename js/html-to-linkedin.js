/* html-to-linkedin.js — shared helper (CTPVerse).
   Converts editor HTML (TinyMCE output) to LinkedIn-safe plain text.
   LinkedIn posts do not take HTML, so the Magazine -> LinkedIn poster
   runs saved HTML through this before posting.
   Dependency-free, browser-safe. Exposes window.htmlToLinkedInText
   and (in Node/CommonJS) module.exports.htmlToLinkedInText.
   Canonical copy: ~/workspace/shared-editor/html-to-linkedin.js
   Each app carries its own copy of this exact file. */

(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
  } else {
    root.htmlToLinkedInText = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {

  // Block-level tags that end a paragraph / line in plain text.
  var BLOCK = {
    P: true, DIV: true, H1: true, H2: true, H3: true, H4: true,
    H5: true, H6: true, BLOCKQUOTE: true, LI: true, UL: true,
    OL: true, PRE: true, HR: true, FIGURE: true, TABLE: true,
    TR: true, SECTION: true, ARTICLE: true
  };

  function parseHtml(html) {
    // Browser path: real DOM parsing (decodes entities for free).
    if (typeof DOMParser !== 'undefined') {
      var doc = new DOMParser().parseFromString(html, 'text/html');
      return doc.body;
    }
    // Node fallback (no DOM): strip tags with a small state machine.
    return null;
  }

  function textFromNode(node) {
    var out = '';
    var children = node.childNodes || [];
    for (var i = 0; i < children.length; i++) {
      var child = children[i];
      if (child.nodeType === 3) { // text
        out += child.nodeValue;
      } else if (child.nodeType === 1) { // element
        var tag = (child.tagName || '').toUpperCase();
        if (tag === 'BR') {
          out += '\n';
        } else if (tag === 'A') {
          var href = child.getAttribute('href') || '';
          var label = textFromNode(child).trim();
          if (!label) {
            out += href;
          } else if (href && label !== href) {
            out += label + ' (' + href + ')';
          } else {
            out += label;
          }
        } else if (tag === 'IMG') {
          var alt = child.getAttribute('alt') || '';
          if (alt) out += alt;
        } else if (tag === 'HR') {
          out += '\n---\n';
        } else if (tag === 'LI') {
          out += '\n\u2022 ' + textFromNode(child).trim();
        } else {
          out += textFromNode(child);
          if (BLOCK[tag]) out += '\n';
        }
        // Extra blank line after a paragraph-level block.
        if (tag === 'P' || tag === 'H1' || tag === 'H2' || tag === 'H3' ||
            tag === 'H4' || tag === 'H5' || tag === 'H6' ||
            tag === 'BLOCKQUOTE' || tag === 'PRE') {
          out += '\n';
        }
      }
    }
    return out;
  }

  function fallbackStrip(html) {
    // No-DOM fallback: link-aware regex pass, then tag strip.
    var s = String(html || '');
    s = s.replace(/<br\s*\/?>/gi, '\n');
    s = s.replace(/<\/(p|div|h[1-6]|blockquote|tr)>/gi, '\n');
    s = s.replace(/<li[^>]*>/gi, '\n\u2022 ');
    s = s.replace(/<a[^>]*href=["']([^"']+)["'][^>]*>(.*?)<\/a>/gi,
      function (m, href, label) {
        label = label.replace(/<[^>]+>/g, '').trim();
        if (!label) return href;
        return label === href ? label : label + ' (' + href + ')';
      });
    s = s.replace(/<[^>]+>/g, '');
    return s;
  }

  function decodeEntities(s) {
    // Browser path already decodes via textContent; this is for the fallback.
    if (typeof document !== 'undefined') {
      var ta = document.createElement('textarea');
      ta.innerHTML = s;
      return ta.value;
    }
    return s
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;|&apos;/gi, "'")
      .replace(/&rsquo;/gi, '\u2019')
      .replace(/&lsquo;/gi, '\u2018')
      .replace(/&rdquo;/gi, '\u201d')
      .replace(/&ldquo;/gi, '\u201c')
      .replace(/&mdash;/gi, '\u2014')
      .replace(/&ndash;/gi, '\u2013')
      .replace(/&hellip;/gi, '\u2026')
      .replace(/&#(\d+);/g, function (m, n) { return String.fromCharCode(+n); })
      .replace(/&#x([0-9a-fA-F]+);/g, function (m, n) { return String.fromCharCode(parseInt(n, 16)); });
  }

  function htmlToLinkedInText(html) {
    var text;
    var body = parseHtml(html);
    if (body) {
      text = textFromNode(body);
    } else {
      text = decodeEntities(fallbackStrip(html));
    }
    // Normalise: collapse 3+ newlines to 2, trim trailing space per line,
    // drop leading/trailing blank lines.
    text = text.replace(/\r\n?/g, '\n');
    text = text.replace(/[ \t]+\n/g, '\n');
    text = text.replace(/\n{3,}/g, '\n\n');
    return text.trim();
  }

  return htmlToLinkedInText;
});
