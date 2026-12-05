/* CTPENN — demo network graph (SAMPLE DATA ONLY).
   Obsidian-style graph view of the network map: center "You" with 1st, 2nd
   and 3rd degree rings of FIELDS, not people. vis-network 9.1.9, vendored
   locally (static/js/vis-network.min.js — no CDN).
   Drag nodes, scroll to zoom, click a node to highlight its degrees.
   The live map with real member data comes later —
   this demo uses sample data only and claims nothing else. */
(function () {
  var container = document.getElementById('demo-graph');
  var statusEl = document.getElementById('demo-status');
  var resetBtn = document.getElementById('demo-reset');
  if (!container || typeof vis === 'undefined') return;

  var _cs = getComputedStyle(document.documentElement);
  var COLORS = { you: '#5ED0F0',
    d1: (_cs.getPropertyValue('--degree-1') || '#4ADE80').trim() || '#4ADE80',
    d2: (_cs.getPropertyValue('--degree-2') || '#F5B544').trim() || '#F5B544',
    d3: (_cs.getPropertyValue('--degree-3') || '#C084FC').trim() || '#C084FC',
    dim: '#5a5a5a' };
  var DEGREE_COLORS = [COLORS.you, COLORS.d1, COLORS.d2, COLORS.d3];

  function themeColors() {
    var cs = getComputedStyle(document.documentElement);
    return {
      font: (cs.getPropertyValue('--text') || '#E8E8E8').trim() || '#E8E8E8',
      muted: (cs.getPropertyValue('--muted') || '#A8A8A8').trim() || '#A8A8A8',
      edge: (cs.getPropertyValue('--line') || '#B8B8B8').trim() || '#B8B8B8'
    };
  }
  var theme = themeColors();

  /* ---- sample data: fields, not people ---- */
  var ring1 = ['Consciousness Research', 'Biotech', 'Alt Energy', 'AI',
               'Post-Quantum Physics', 'Holistic Science', 'Wellness', 'Spirituality'];
  var ring2 = ['Neural Interfaces', 'Genomics', 'Fusion', 'Machine Learning',
               'Quantum Computing', 'Energy Medicine', 'Longevity', 'Meditation Science'];
  var ring3 = ['Brain-Computer Interfaces', 'CRISPR', 'Solar + Storage', 'LLM Agents',
               'Quantum Sensors', 'Sound Healing', 'Breathwork', 'Consciousness Studies'];

  function ringPos(ring, i, n, radius) {
    var a = (Math.PI * 2 * i) / n - Math.PI / 2 + ring * 0.22;
    return { x: radius * Math.cos(a), y: radius * 0.88 * Math.sin(a) };
  }

  var nodesArr = [];
  var nodeById = {};
  function addNode(id, label, ring, i, n, radius, size, fontSize) {
    var p = ring === 0 ? { x: 0, y: 0 } : ringPos(ring, i, n, radius);
    var node = { id: id, label: label, x: p.x, y: p.y, size: size,
      font: { size: fontSize }, ring: ring };
    nodesArr.push(node);
    nodeById[id] = node;
  }
  addNode('you', 'You', 0, 0, 1, 0, 30, 16);
  ring1.forEach(function (label, i) { addNode('f1-' + i, label, 1, i, 8, 175, 20, 14); });
  ring2.forEach(function (label, i) { addNode('f2-' + i, label, 2, i, 8, 305, 14, 12); });
  ring3.forEach(function (label, i) { addNode('f3-' + i, label, 3, i, 8, 435, 10, 11); });

  var edgePairs = [];
  function link(a, b) { edgePairs.push([a, b]); }
  for (var i = 0; i < 8; i++) {
    link('you', 'f1-' + i);
    link('f1-' + i, 'f2-' + i);
    link('f2-' + i, 'f3-' + i);
  }
  /* cross-links: the network is a web, not a tree */
  link('f1-0', 'f1-7'); link('f1-3', 'f1-4'); link('f1-1', 'f1-6');
  link('f2-0', 'f2-4'); link('f2-1', 'f2-6');
  var edgesArr = edgePairs.map(function (p, idx) { return { id: 'e' + idx, from: p[0], to: p[1] }; });

  /* adjacency for BFS */
  var adj = {};
  edgePairs.forEach(function (p) {
    (adj[p[0]] = adj[p[0]] || []).push(p[1]);
    (adj[p[1]] = adj[p[1]] || []).push(p[0]);
  });
  function bfs(start) {
    var dist = {}; dist[start] = 0;
    var q = [start];
    while (q.length) {
      var cur = q.shift();
      (adj[cur] || []).forEach(function (nb) {
        if (dist[nb] === undefined && dist[cur] < 3) { dist[nb] = dist[cur] + 1; q.push(nb); }
      });
    }
    return dist;
  }

  var nodes = new vis.DataSet(nodesArr);
  var edges = new vis.DataSet(edgesArr);

  var network = new vis.Network(container, { nodes: nodes, edges: edges }, {
    physics: false,
    interaction: { dragNodes: true, dragView: true, zoomView: true, hover: true },
    nodes: {
      shape: 'dot', borderWidth: 2,
      font: { face: 'Rajdhani, sans-serif', strokeWidth: 0, color: theme.font }
    },
    edges: {
      width: 1.2, smooth: { type: 'continuous' },
      color: { color: theme.edge, highlight: theme.edge }
    }
  });

  function paint(dist, selectedId) {
    nodes.update(nodes.get().map(function (n) {
      var d = dist[n.id];
      var color = d === undefined ? COLORS.dim : DEGREE_COLORS[Math.min(d, 3)];
      return {
        id: n.id,
        color: { background: color, border: color,
          highlight: { background: color, border: color },
          hover: { background: color, border: color } },
        font: { color: d === undefined ? theme.muted : theme.font }
      };
    }));
    edges.update(edges.get().map(function (e) {
      var on = dist[e.from] !== undefined && dist[e.to] !== undefined;
      return {
        id: e.id,
        color: { color: on ? theme.edge : 'rgba(120,120,120,0.25)', highlight: theme.edge },
        width: on ? 1.6 : 1
      };
    }));
    if (statusEl) {
      var count = Object.keys(dist).length - 1;
      statusEl.textContent = 'Selected: ' + nodeById[selectedId].label +
        ' — ' + count + ' node' + (count === 1 ? '' : 's') +
        ' within 3 degrees. Click empty space to reset.';
    }
  }

  var currentSelected = 'you';
  function highlight(id) { currentSelected = id; paint(bfs(id), id); }

  network.on('click', function (params) {
    if (params.nodes.length) highlight(params.nodes[0]);
    else highlight('you');
  });
  if (resetBtn) resetBtn.addEventListener('click', function () { highlight('you'); network.fit(); });

  /* re-apply theme-aware colors when the site theme changes */
  var themeSelect = document.getElementById('themeSelect');
  if (themeSelect) themeSelect.addEventListener('change', function () {
    theme = themeColors();
    network.setOptions({
      nodes: { font: { color: theme.font } },
      edges: { color: { color: theme.edge, highlight: theme.edge } }
    });
    highlight(currentSelected);
  });

  highlight('you');
  network.fit();
})();
