/* CTPVerse theme bridge — ties the mdBook manual to the CTPENN site themes.
   The site and the manual share one origin (ctpenn.github.io), so they share
   localStorage. The site saves the picked theme under `ctpenn-theme`; this
   script reads it and sets data-theme on the book's <html>, and themes.css
   (the site's 67 [data-theme] blocks) + ctpverse.css (mdBook vars mapped
   onto the site's vars) do the rest. Pick a theme on the main site and the
   manual follows it.

   Preview: ?theme=<key> shows the manual in that theme without saving it.
   mdBook's own 5-theme picker is hidden (see ctpverse.css) and its theme is
   pinned to coal, so it never fights the bridge. */
(function () {
    var root = document.documentElement;
    var DEFAULT_THEME = "ctpenn"; // CTPENN, the site default
    var MD_BOOK_THEMES = ["light", "rust", "coal", "navy", "ayu"];

    function themeIsDefined(name) {
        // A defined theme sets --page on <html> via its [data-theme] block.
        root.setAttribute("data-theme", name);
        var page = getComputedStyle(root).getPropertyValue("--page").trim();
        return page !== "";
    }

    function applyTheme(name) {
        if (!name || !themeIsDefined(name)) {
            name = DEFAULT_THEME;
            root.setAttribute("data-theme", name);
        }
        // Pin mdBook to coal so the ctpverse.css variable mapping stays live.
        try { localStorage.setItem("mdbook-theme", "coal"); } catch (e) {}
        root.classList.remove("light", "rust", "navy", "ayu");
        if (!root.classList.contains("coal")) root.classList.add("coal");
    }

    function savedTheme() {
        try { return localStorage.getItem("ctpenn-theme"); } catch (e) { return null; }
    }

    function paramTheme() {
        try {
            var m = /[?&]theme=([A-Za-z0-9-]+)/.exec(location.search);
            return m ? decodeURIComponent(m[1]) : null;
        } catch (e) { return null; }
    }

    // ?theme= previews without saving; otherwise follow the site's saved theme.
    var preview = paramTheme();
    applyTheme(preview || savedTheme() || DEFAULT_THEME);

    // Live follow: theme picked on the main site in another tab updates the book.
    window.addEventListener("storage", function (e) {
        if (e.key === "ctpenn-theme" && !paramTheme()) {
            applyTheme(e.newValue || DEFAULT_THEME);
        }
    });
})();

/* --- Site chrome theme picker (injected nav) ---
   The <select id="themeSelect"> in the site chrome above the book.
   Same key (ctpenn-theme) and VALID list as the main site, so a
   theme picked in the manual is the theme the site shows, and vice
   versa. Runs after applyTheme above, so the picker syncs to the
   theme that was just applied (including ?theme= previews). */
(function () {
    var select = document.getElementById('themeSelect');
    if (!select) return;
    var VALID = ['amber','calamares','cathode-green','catppuccin','cdomain-dark','cdomain-light','cdomain-medium','cdomain-medium-dark','cerulean','club-ctp-dark','club-ctp-light','club-ctp-medium','club-ctp-medium-dark','convergence','convergence-dark','convergence-light','convergence-medium','convergence-medium-dark','corporate','ctp-phase-i','ctpenn','ctpenn-ii','ctpeteams','ctpeteams-ii','ctpix','cyberpunk','dark','deep-current','dracula','eos','eos-dark','eos-light','eos-medium','eos-medium-dark','founder','founder-dark','founder-light','founder-medium','founder-medium-dark','frey-dark','frey-light','frey-medium','frey-medium-dark','l-files-ctp-dark','l-files-ctp-light','l-files-ctp-medium','l-files-ctp-medium-dark','l-files-dark','l-files-white','light','matrix','medium','midnight','midnight-blue','nord','nuke-dark','plasma-field','solarized','space-cadet-dark','space-cadet-light','space-cadet-medium','space-cadet-medium-dark','synthwave','tecknotronic-matrix','tecknotronic-psy','tokyonight','void-signal'];
    function currentTheme() { return document.documentElement.getAttribute("data-theme") || "ctpenn"; }
    select.value = currentTheme();
    function onPick() {
        var name = select.value;
        if (VALID.indexOf(name) === -1) name = 'ctpenn';
        document.documentElement.setAttribute("data-theme", name);
        try { localStorage.setItem('ctpenn-theme', name); } catch (e) {}
        select.value = name;
    }
    select.addEventListener('change', onPick);
    select.addEventListener('input', onPick);
    window.addEventListener("storage", function (e) {
        if (e.key === 'ctpenn-theme') select.value = currentTheme();
    });
})();

/* --- Site chrome height: sidebar + menu-bar sit below the sticky chrome ---
   The chrome (masthead + top nav) is sticky at the top of the page and
   spans the full width, above both the sidebar and the content. Its
   height varies (the nav wraps on narrow screens), so measure the real
   rendered height and expose it as --ctp-chrome-height on <html>.
   ctpverse.css uses it for the sidebar top and the menu-bar sticky top.
   Re-measured on resize, on font load (webfont metrics shift the
   masthead height), and on window load, so the offset tracks the real
   chrome at every width. Runs at end of body, before first paint. */
(function () {
    var root = document.documentElement;
    function measure() {
        var chrome = document.querySelector('.ctp-site-chrome');
        if (!chrome) return;
        root.style.setProperty('--ctp-chrome-height', chrome.offsetHeight + 'px');
    }
    measure();
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(measure);
    }
    var resizeTimer = null;
    window.addEventListener('resize', function () {
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(measure, 120);
    });
    window.addEventListener('load', measure);
})();
