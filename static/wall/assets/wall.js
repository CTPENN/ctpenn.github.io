// CTPENN social wall — prototype front end.
// Sample data only. Not connected to any backend.
//
// The same sample members the backend reference uses (backend/server.js),
// so the wall and the API agree on the shape of the data. When the backend
// lands, this file's data is replaced by calls to /api/feed, /api/nodes,
// /api/network/:userId/degrees, and /api/search.

const SAMPLE_NODES = [
  { id: 'you', name: 'Resofactor', initials: 'YO', photo: 'assets/avatar-resofactor.jpg', field: 'Consciousness Research', role: 'Founder, CTP Space Systems', headline: 'Working on the nodal model — people as information nodes.', degree: 0, resume: 'Founder, CTP Space Systems. Creator of the CTPVerse, continuing the work of Drazen Premate. Field: Consciousness Research. Focus: the nodal model and information-based networking.' },
  { id: 'n1', name: 'Maya Chen', initials: 'MC', photo: 'assets/faces/n1.jpg', parent: 'you', field: 'Consciousness Research', role: 'Researcher', headline: 'Mapping awareness nodes — what a person is, shown topographically.', degree: 1, resume: 'Sample profile. Consciousness research, nodal modelling, and the C-domain as the layer behind the physical one.' },
  { id: 'n2', name: 'Jonas Reyes', initials: 'JR', photo: 'assets/faces/n2.jpg', parent: 'you', field: 'Alt Energy', role: 'Engineer', headline: 'CTP energy systems — from the cycle to the machine.', degree: 1, resume: 'Sample profile. Alt energy engineering. Works on the CTP Energy Cycle and what it means for usable power.' },
  { id: 'n3', name: 'Priya Nair', initials: 'PN', photo: 'assets/faces/n3.jpg', parent: 'you', field: 'Biotech', role: 'Founder', headline: 'Biotech at the edge — what living systems know that we do not.', degree: 1, resume: 'Sample profile. Biotech founder. Interested in how living systems communicate, and what the nodal model says about it.' },
  { id: 'n4', name: 'Daniel Okafor', initials: 'DO', photo: 'assets/faces/n4.jpg', parent: 'you', field: 'AI', role: 'Engineer', headline: 'AI agents that introduce instead of spam.', degree: 1, resume: 'Sample profile. AI engineering. Builds agents that carry the first contact on a member\'s behalf.' },
  { id: 'n5', name: 'Sofia Marchetti', initials: 'SM', photo: 'assets/faces/n5.jpg', parent: 'you', field: 'Holistic Science', role: 'Practitioner', headline: 'Holistic science, whole systems, and the person as a node.', degree: 1, resume: 'Sample profile. Holistic science and wellness. Works on the whole person, not the symptom.' },
  { id: 'n6', name: 'Elias Brandt', initials: 'EB', photo: 'assets/faces/n6.jpg', parent: 'you', field: 'Post-Quantum Physics', role: 'Physicist', headline: 'Post-relativistic physics — the science underneath space-time.', degree: 1, resume: 'Sample profile. Post-quantum physics. The science underneath space-time and its topographies.' },
  { id: 'n7', name: 'Amara Diallo', initials: 'AD', photo: 'assets/faces/n7.jpg', parent: 'n1', field: 'Quantum Computing', role: 'Researcher', headline: 'Quantum computing meets the nodal map.', degree: 2, resume: 'Sample profile. Quantum computing. Connected through Maya Chen.' },
  { id: 'n8', name: 'Noah Lindqvist', initials: 'NL', photo: 'assets/faces/n8.jpg', parent: 'n4', field: 'Machine Learning', role: 'Engineer', headline: 'Machine learning on graph-structured data.', degree: 2, resume: 'Sample profile. Machine learning. Connected through Daniel Okafor.' },
  { id: 'n9', name: 'Ines Duarte', initials: 'ID', photo: 'assets/faces/n9.jpg', parent: 'n2', field: 'Fusion', role: 'Physicist', headline: 'Fusion, energy, and the long road to usable power.', degree: 2, resume: 'Sample profile. Fusion research. Connected through Jonas Reyes.' },
  { id: 'n10', name: 'Kai Tanaka', initials: 'KT', photo: 'assets/faces/n10.jpg', parent: 'n3', field: 'Genomics', role: 'Researcher', headline: 'Genomics — reading the code of living systems.', degree: 2, resume: 'Sample profile. Genomics. Connected through Priya Nair.' },
  { id: 'n11', name: 'Lena Fischer', initials: 'LF', photo: 'assets/faces/n11.jpg', parent: 'n7', field: 'Neural Interfaces', role: 'Engineer', headline: 'Neural interfaces — mind meeting machine, directly.', degree: 3, resume: 'Sample profile. Neural interfaces. Connected through Amara Diallo.' },
  { id: 'n12', name: 'Omar Haddad', initials: 'OH', photo: 'assets/faces/n12.jpg', parent: 'n8', field: 'AI', role: 'Founder', headline: 'AI for introductions, not interruptions.', degree: 3, resume: 'Sample profile. AI founder. Connected through Noah Lindqvist.' },
];

const SAMPLE_POSTS = [
  { id: 'p1', authorId: 'n1', time: '2h', body: 'We are not just networking. We are re-networking reality. The map is the difference — you can see where you stand in it.', likes: 24, shares: 3, comments: [
    { authorId: 'n6', text: 'The map is the whole point. A list never shows you where you stand.' },
    { authorId: 'n4', text: 'And once you can see it, you can navigate it.' },
  ] },
  { id: 'p2', authorId: 'n2', time: '3h', body: 'The CTP Energy Cycle is the process that matters: energy and information moving between the C-domain and the P-domain. The machine follows the science, not the other way around.', likes: 18, shares: 2, comments: [
    { authorId: 'n1', text: 'Science first, hardware second. That order is the whole sequence.' },
  ] },
  { id: 'p3', authorId: 'n4', time: 'Yesterday', body: 'An agent that introduces instead of spamming is the whole point. First contact is the hardest part of networking — so let the agent carry it, and let the member decide how much contact they take.', likes: 31, shares: 6, comments: [
    { authorId: 'n5', text: 'Member-set limits change everything. Nobody gets bothered, nobody gets throttled.' },
    { authorId: 'n3', text: 'This is the part the old platforms will never build. They sell reach back to you.' },
  ] },
  { id: 'p4', authorId: 'n6', time: 'Yesterday', body: 'CTP is what comes after AI. AI is computational. The network is built on a higher-order consciousness — a mind interfacing with CTP and modern digital technology.', likes: 27, shares: 4, comments: [
    { authorId: 'n2', text: 'Post-relativistic. The science underneath space-time, not another app on top of it.' },
  ] },
  { id: 'p5', authorId: 'n3', time: '2 days ago', body: 'Pitch yourself. Promote who you are. Get more views than a throttled feed will ever give you. That is what the network is for.', likes: 15, shares: 1, comments: [] },
  { id: 'p6', authorId: 'n5', time: '2 days ago', body: 'Authenticity, contribution, and coherence matter more than metrics. A resonance-based network, not a ranking.', likes: 22, shares: 2, comments: [
    { authorId: 'n1', text: 'We are here to cohere, not to compete.' },
  ] },
];

function nodeById(id) {
  return SAMPLE_NODES.find((n) => n.id === id) || null;
}

function degreeLabel(degree) {
  if (degree === 0) return 'You';
  if (degree === 1) return '1st';
  if (degree === 2) return '2nd';
  return '3rd';
}

function degreeBadge(degree) {
  const cls = degree === 0 ? 'you' : 'd' + degree;
  return '<span class="degree-badge ' + cls + '">' + degreeLabel(degree) + '</span>';
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// A member's avatar: their photo when one is set (Resofactor's LinkedIn
// likeness), initials in the orange circle for everyone else.
function avatarHtml(node, small) {
  const dcls = node ? ' d' + node.degree : '';
  const cls = (small ? 'avatar small' : 'avatar') + dcls;
  if (node && node.photo) {
    return '<img class="' + cls + '" src="' + escapeHtml(node.photo) + '" alt="' + escapeHtml(node.name) + '">';
  }
  return '<div class="' + cls + '">' + escapeHtml(node ? node.initials : '?') + '</div>';
}

// --- Feed -----------------------------------------------------------------

function postHtml(post) {
  const author = nodeById(post.authorId);
  const commentsHtml = post.comments.map((c) => {
    const ca = nodeById(c.authorId);
    return '<div class="comment">' + avatarHtml(ca, true) +
      '<div class="comment-body"><div class="name">' + escapeHtml(ca ? ca.name : 'Unknown') + '</div>' + escapeHtml(c.text) + '</div></div>';
  }).join('');
  return '<article class="card post" data-post-id="' + post.id + '">' +
    '<div class="post-head">' + avatarHtml(author, true) +
    '<div class="post-meta"><div class="name"><a href="profile.html?id=' + author.id + '">' + escapeHtml(author.name) + '</a> ' + degreeBadge(author.degree) + '</div>' +
    '<div class="sub"><span class="field-tag">' + escapeHtml(author.field) + '</span> · ' + escapeHtml(author.role) + ' · ' + escapeHtml(post.time) + '</div></div></div>' +
    '<p class="post-body">' + escapeHtml(post.body) + '</p>' +
    '<div class="post-stats"><span class="like-count">' + post.likes + ' likes</span><span class="comment-count">' + post.comments.length + ' comments</span><span>' + post.shares + ' shares</span></div>' +
    '<div class="post-actions">' +
    '<button class="post-action like-btn" type="button">Like</button>' +
    '<button class="post-action comment-btn" type="button">Comment</button>' +
    '<button class="post-action share-btn" type="button">Share</button>' +
    '</div>' +
    '<div class="comments hidden"><div class="comment-list">' + commentsHtml + '</div>' +
    '<div class="comment-input-row"><input type="text" placeholder="Add a comment as Resofactor…" aria-label="Add a comment"><button class="btn small" type="button">Post</button></div>' +
    '</div></article>';
}

function renderFeed(containerId, posts) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = posts.map(postHtml).join('');
}

function initFeed() {
  renderFeed('feed', SAMPLE_POSTS);

  document.getElementById('feed').addEventListener('click', (event) => {
    const btn = event.target.closest('button');
    if (!btn) return;
    const article = event.target.closest('article.post');
    if (!article) return;
    const post = SAMPLE_POSTS.find((p) => p.id === article.dataset.postId);
    if (!post) return;

    if (btn.classList.contains('like-btn')) {
      const liked = btn.classList.toggle('on');
      post.likes += liked ? 1 : -1;
      btn.textContent = liked ? 'Liked' : 'Like';
      article.querySelector('.like-count').textContent = post.likes + ' likes';
    }
    if (btn.classList.contains('comment-btn')) {
      article.querySelector('.comments').classList.toggle('hidden');
    }
    if (btn.classList.contains('share-btn')) {
      post.shares += 1;
      btn.textContent = 'Shared';
      btn.disabled = true;
      article.querySelector('.post-stats').lastElementChild.textContent = post.shares + ' shares';
    }
    if (btn.textContent === 'Post' && btn.closest('.comment-input-row')) {
      const input = btn.closest('.comment-input-row').querySelector('input');
      const text = input.value.trim();
      if (!text) return;
      post.comments.push({ authorId: 'you', text });
      const list = article.querySelector('.comment-list');
      list.insertAdjacentHTML('beforeend',
        '<div class="comment">' + avatarHtml(nodeById('you'), true) +
        '<div class="comment-body"><div class="name">Resofactor</div>' + escapeHtml(text) + '</div></div>');
      article.querySelector('.comment-count').textContent = post.comments.length + ' comments';
      input.value = '';
    }
  });

  const composeBtn = document.getElementById('compose-post-btn');
  const composeBox = document.getElementById('compose-box');
  if (composeBtn && composeBox) {
    composeBtn.addEventListener('click', () => {
      const text = composeBox.value.trim();
      if (!text) return;
      const post = { id: 'p-new-' + Date.now(), authorId: 'you', time: 'Just now', body: text, likes: 0, shares: 0, comments: [] };
      SAMPLE_POSTS.unshift(post);
      renderFeed('feed', SAMPLE_POSTS);
      composeBox.value = '';
    });
  }
}

// --- Network page -----------------------------------------------------------

function networkCardHtml(node) {
  return '<article class="card network-card" data-degree="' + node.degree + '" data-field="' + escapeHtml(node.field) + '">' +
    avatarHtml(node, false) +
    '<div class="name">' + escapeHtml(node.name) + '</div>' +
    '<div>' + degreeBadge(node.degree) + ' <span class="field-tag">' + escapeHtml(node.field) + '</span></div>' +
    '<p class="headline">' + escapeHtml(node.headline) + '</p>' +
    '<a class="btn secondary small" href="profile.html?id=' + node.id + '">View profile</a> ' +
    '<button class="btn accent small connect-btn" type="button">Connect</button>' +
    '</article>';
}

function initNetwork() {
  const grid = document.getElementById('network-grid');
  if (!grid) return;
  const others = SAMPLE_NODES.filter((n) => n.id !== 'you');
  grid.innerHTML = others.map(networkCardHtml).join('');

  const fieldSelect = document.getElementById('filter-field');
  const fields = [...new Set(others.map((n) => n.field))].sort();
  fields.forEach((f) => {
    const opt = document.createElement('option');
    opt.value = f;
    opt.textContent = f;
    fieldSelect.appendChild(opt);
  });

  let activeDegree = 'all';
  function applyFilters() {
    const field = fieldSelect.value;
    grid.querySelectorAll('.network-card').forEach((card) => {
      const degreeOk = activeDegree === 'all' || card.dataset.degree === activeDegree;
      const fieldOk = field === '' || card.dataset.field === field;
      card.style.display = degreeOk && fieldOk ? '' : 'none';
    });
  }
  document.querySelectorAll('[data-degree-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-degree-filter]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeDegree = btn.dataset.degreeFilter;
      applyFilters();
    });
  });
  fieldSelect.addEventListener('change', applyFilters);

  grid.addEventListener('click', (event) => {
    const btn = event.target.closest('.connect-btn');
    if (!btn) return;
    btn.textContent = 'Requested';
    btn.disabled = true;
  });
}

// --- Profile page -----------------------------------------------------------

function initProfile() {
  const params = new URLSearchParams(window.location.search);
  const node = nodeById(params.get('id')) || nodeById('n1');
  const hero = document.getElementById('profile-hero');
  if (!hero || !node) return;
  document.title = node.name + ' — CTPENN';
  hero.innerHTML =
    '<div class="hero-top">' + avatarHtml(node, false) +
    '<div><div class="name">' + escapeHtml(node.name) + ' ' + degreeBadge(node.degree) + '</div>' +
    '<div><span class="field-tag">' + escapeHtml(node.field) + '</span> · ' + escapeHtml(node.role) + '</div>' +
    '<p class="headline">' + escapeHtml(node.headline) + '</p>' +
    '<button class="btn accent" type="button" id="profile-connect-btn">Connect</button></div></div>';
  const resumeEl = document.getElementById('profile-resume');
  if (resumeEl) resumeEl.textContent = node.resume;
  const countsEl = document.getElementById('profile-degree-counts');
  if (countsEl) {
    const counts = { 1: 0, 2: 0, 3: 0 };
    SAMPLE_NODES.forEach((n) => { if (n.degree >= 1) counts[n.degree] += 1; });
    countsEl.innerHTML =
      '<div><div class="count">' + counts[1] + '</div><div class="label">1st degree</div></div>' +
      '<div><div class="count">' + counts[2] + '</div><div class="label">2nd degree</div></div>' +
      '<div><div class="count">' + counts[3] + '</div><div class="label">3rd degree</div></div>';
  }
  const postsEl = document.getElementById('profile-posts');
  if (postsEl) {
    const mine = SAMPLE_POSTS.filter((p) => p.authorId === node.id);
    postsEl.innerHTML = mine.length ? mine.map(postHtml).join('') : '<p class="muted">No posts yet (sample data).</p>';
  }
  const connectBtn = document.getElementById('profile-connect-btn');
  if (connectBtn) {
    connectBtn.addEventListener('click', () => {
      connectBtn.textContent = 'Requested';
      connectBtn.disabled = true;
    });
  }
}

// --- Suggested nodes (right rail) -------------------------------------------

function initSuggestions() {
  const el = document.getElementById('suggested-nodes');
  if (!el) return;
  const picks = SAMPLE_NODES.filter((n) => n.degree === 2).slice(0, 3);
  el.innerHTML = picks.map((n) =>
    '<div class="node-suggestion">' + avatarHtml(n, true) +
    '<div class="info"><div class="name">' + escapeHtml(n.name) + '</div>' +
    '<div class="sub">' + escapeHtml(n.field) + ' · ' + degreeLabel(n.degree) + '</div></div>' +
    '<a class="btn secondary small" href="profile.html?id=' + n.id + '">View</a></div>'
  ).join('');
}

// --- Map dashboard ----------------------------------------------------------
// The topographical map: you at the center, first/second/third degree rings
// around you. Same sample members as the wall and the backend. Click a node
// to see who that person is — the live map replaces this with real members.

// Degree colors come from the active theme's stylesheet variables
// (--degree-1/2/3). The map re-reads them on every draw, so a theme
// change re-colors the nodes. Fallbacks are the ctpenn theme values.
// Read a theme variable off the document element (the site's main.css
// defines --text, --border-soft, --mark-bg, --degree-* per theme).
function themeVar(name, fallback) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
}

function degreeColor(d) {
  const v = getComputedStyle(document.documentElement).getPropertyValue('--degree-' + d).trim();
  if (v) return v;
  return ({ 0: '#f0a75e', 1: '#4ADE80', 2: '#F5B544', 3: '#C084FC' })[d] || '#f0a75e';
}
const MAP_CENTER = { x: 380, y: 310 };
const MAP_RADII = { 1: 120, 2: 195, 3: 265 };

function mapPositions() {
  const pos = { you: { x: MAP_CENTER.x, y: MAP_CENTER.y } };
  const angles = { you: 0 };
  const ring1 = SAMPLE_NODES.filter((n) => n.degree === 1);
  ring1.forEach((n, i) => {
    const a = (-90 + i * (360 / ring1.length)) * Math.PI / 180;
    angles[n.id] = a;
    pos[n.id] = { x: MAP_CENTER.x + MAP_RADII[1] * Math.cos(a), y: MAP_CENTER.y + MAP_RADII[1] * Math.sin(a) };
  });
  [2, 3].forEach((deg) => {
    const ring = SAMPLE_NODES.filter((n) => n.degree === deg);
    const byParent = {};
    ring.forEach((n) => { (byParent[n.parent] = byParent[n.parent] || []).push(n); });
    Object.keys(byParent).forEach((pid) => {
      const sibs = byParent[pid];
      sibs.forEach((n, i) => {
        const a = angles[pid] + (i - (sibs.length - 1) / 2) * (28 * Math.PI / 180);
        angles[n.id] = a;
        pos[n.id] = { x: MAP_CENTER.x + MAP_RADII[deg] * Math.cos(a), y: MAP_CENTER.y + MAP_RADII[deg] * Math.sin(a) };
      });
    });
  });
  return pos;
}

function renderMapDetail(node) {
  const el = document.getElementById('map-detail');
  if (!el || !node) return;
  const isYou = node.id === 'you';
  el.innerHTML =
    '<div style="text-align:center">' + avatarHtml(node, false) +
    '<div style="font-weight:700;font-size:17px;margin-top:8px">' + escapeHtml(node.name) + ' ' + degreeBadge(node.degree) + '</div>' +
    '<div><span class="field-tag">' + escapeHtml(node.field) + '</span> · ' + escapeHtml(node.role) + '</div></div>' +
    '<p style="font-size:14px;color:var(--text-3,#d8d8d8)">' + escapeHtml(node.headline) + '</p>' +
    '<p class="muted">' + escapeHtml(node.resume) + '</p>' +
    (isYou
      ? '<p class="muted">This is you — the center node. Everyone else on the map sits in rings around you.</p>'
      : '<a class="btn secondary small" href="profile.html?id=' + node.id + '">View profile</a> <button class="btn accent small" type="button" id="map-connect-btn">Connect</button>');
  const btn = document.getElementById('map-connect-btn');
  if (btn) btn.addEventListener('click', () => { btn.textContent = 'Requested'; btn.disabled = true; });
}

function initMap() {
  const canvas = document.getElementById('map-canvas');
  if (!canvas) return;
  const pos = mapPositions();
  let activeDegree = 'all';
  let selectedId = 'you';

  function draw() {
    const cRing = themeVar('--border-soft', '#333333');
    const cLine = themeVar('--border-soft', '#333333');
    const cText = themeVar('--text', '#e8e8e8');
    const cAccent = themeVar('--mark-bg', '#f0a75e');
    let s = '<svg class="map-svg" viewBox="0 0 760 640" role="img" aria-label="Network map — sample data">';
    s += '<defs><clipPath id="map-you-clip"><circle cx="' + MAP_CENTER.x + '" cy="' + MAP_CENTER.y + '" r="30"></circle></clipPath>';
    SAMPLE_NODES.forEach((n) => {
      if (n.id === 'you') return;
      const p = pos[n.id];
      s += '<clipPath id="map-clip-' + n.id + '"><circle cx="' + p.x + '" cy="' + p.y + '" r="22"></circle></clipPath>';
    });
    s += '</defs>';
    [1, 2, 3].forEach((d) => {
      s += '<circle cx="' + MAP_CENTER.x + '" cy="' + MAP_CENTER.y + '" r="' + MAP_RADII[d] + '" fill="none" stroke="' + cRing + '" stroke-dasharray="4 4"></circle>';
    });
    SAMPLE_NODES.forEach((n) => {
      if (!n.parent) return;
      const a = pos[n.parent], b = pos[n.id];
      const dim = activeDegree !== 'all' && n.degree !== Number(activeDegree);
      s += '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + cLine + '" stroke-width="1.5" opacity="' + (dim ? 0.15 : 1) + '"></line>';
    });
    SAMPLE_NODES.forEach((n) => {
      const p = pos[n.id];
      const dim = activeDegree !== 'all' && n.degree !== Number(activeDegree) && n.id !== 'you';
      const op = dim ? 0.15 : 1;
      const sel = n.id === selectedId;
      if (n.id === 'you') {
        s += '<g class="map-node" data-node-id="you" opacity="' + op + '">' +
          '<image href="assets/avatar-resofactor.jpg" x="' + (p.x - 30) + '" y="' + (p.y - 30) + '" width="60" height="60" clip-path="url(#map-you-clip)"></image>' +
          '<circle cx="' + p.x + '" cy="' + p.y + '" r="30" fill="none" stroke="' + (sel ? cAccent : cLine) + '" stroke-width="' + (sel ? 3 : 2) + '"></circle>' +
          '<text x="' + p.x + '" y="' + (p.y + 46) + '" fill="' + cText + '" font-size="13" font-weight="700" text-anchor="middle">Resofactor</text></g>';
      } else if (n.photo) {
        s += '<g class="map-node" data-node-id="' + n.id + '" opacity="' + op + '">' +
          '<image href="' + n.photo + '" x="' + (p.x - 22) + '" y="' + (p.y - 22) + '" width="44" height="44" clip-path="url(#map-clip-' + n.id + ')"></image>' +
          '<circle cx="' + p.x + '" cy="' + p.y + '" r="22" fill="none" stroke="' + degreeColor(n.degree) + '" stroke-width="' + (sel ? 4 : 3) + '"></circle>' +
          '<text x="' + p.x + '" y="' + (p.y + 38) + '" fill="' + cText + '" font-size="12" text-anchor="middle">' + escapeHtml(n.name) + '</text></g>';
      } else {
        s += '<g class="map-node" data-node-id="' + n.id + '" opacity="' + op + '">' +
          '<circle cx="' + p.x + '" cy="' + p.y + '" r="22" fill="' + degreeColor(n.degree) + '" stroke="' + (sel ? cAccent : '#000000') + '" stroke-width="' + (sel ? 3 : 2) + '"></circle>' +
          '<text x="' + p.x + '" y="' + (p.y + 5) + '" fill="#000000" font-size="12" font-weight="800" text-anchor="middle">' + escapeHtml(n.initials) + '</text>' +
          '<text x="' + p.x + '" y="' + (p.y + 38) + '" fill="' + cText + '" font-size="12" text-anchor="middle">' + escapeHtml(n.name) + '</text></g>';
      }
    });
    s += '</svg>';
    canvas.innerHTML = s;
  }

  function select(id) {
    selectedId = id;
    draw();
    renderMapDetail(nodeById(id));
  }

  canvas.addEventListener('click', (event) => {
    const g = event.target.closest('.map-node');
    if (g) select(g.dataset.nodeId);
  });
  document.querySelectorAll('[data-map-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-map-filter]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeDegree = btn.dataset.mapFilter;
      draw();
    });
  });
  const themeSelect = document.getElementById('themeSelect');
  if (themeSelect) themeSelect.addEventListener('change', draw);
  draw();
  renderMapDetail(nodeById('you'));
}

// --- Boot -------------------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('feed')) initFeed();
  if (document.getElementById('network-grid')) initNetwork();
  if (document.getElementById('profile-hero')) initProfile();
  if (document.getElementById('map-canvas')) initMap();
  initSuggestions();
});
