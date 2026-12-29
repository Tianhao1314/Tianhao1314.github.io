// Display the precomputed child-count distributions for the synthetic example.
'use strict';
const byId = id => document.getElementById(id);
const zh = document.documentElement.lang === 'zh-CN';
const pct = n => (n * 100).toFixed(1) + '%';
const colors = ['#086760', '#a34627'];

function drawCloud(canvas, group) {
  const ctx = canvas.getContext('2d');
  const xyz = sample.xyz[group];
  const points = [];
  for (let i = 0; i < xyz.length; i += 3) {
    const x = xyz[i], y = xyz[i + 1], z = xyz[i + 2];
    const u = x * Math.cos(.57) - y * Math.sin(.57);
    const v = x * Math.sin(.57) + y * Math.cos(.57);
    const scale = group ? .98 : 1.06;
    points.push([180 + scale * u, 120 - scale * (.94 * z - .34 * v), .94 * v + .34 * z]);
  }
  ctx.fillStyle = colors[group];
  for (const [x, y, depth] of points.sort((a,b) => a[2] - b[2])) {
    ctx.globalAlpha = Math.max(.18, Math.min(1, .6 + depth / 260));
    ctx.beginPath();
    ctx.arc(x, y, 1.95, 0, 2 * Math.PI);
    ctx.fill();
  }
}

function showLevel() {
  const level = Number(byId('depth').value);
  byId('level').value = level;
  const [a, b] = sample.hist.map(group => {
    const counts = group[level - 1];
    const total = counts.reduce((x, y) => x + y, 0);
    return counts.map(count => count / total);
  });
  const mean = dist => dist.reduce((v,p,i) => v + p * (i+1), 0).toFixed(3);
  byId('a').textContent = mean(a);
  byId('b').textContent = mean(b);
  const bars = document.querySelector('.bars');
  const table = document.querySelector('tbody');
  bars.replaceChildren();
  table.replaceChildren();
  a.forEach((v, i) => {
    const pair = document.createElement('div');
    pair.className = 'pair';
    pair.title = (i+1) + ' · ' + pct(v) + ' / ' + pct(b[i]);
    const row = table.insertRow();
    row.insertCell().textContent = i + 1;
    for (const p of [v,b[i]]) {
      const bar = document.createElement('i');
      bar.style.height = (p * 100) + '%';
      pair.append(bar);
      row.insertCell().textContent = pct(p);
    }
    const label = document.createElement('span');
    label.textContent = i + 1;
    pair.append(label);
    bars.append(pair);
  });
  const gap = a.map((v, i) => Math.abs(v - b[i]));
  const idx = level === 1 ? 7 : gap.indexOf(Math.max(...gap));
  const dist = sample.distance[level - 1].toFixed(3);
  byId('verdict').textContent = zh
    ? '第 ' + level + ' 层恰好有 ' + (idx+1) + ' 个子体素被占用的父体素，在球面中占 ' + pct(a[idx]) + '，在扫描线中占 ' + pct(b[idx]) + '。两组分布的 1-Wasserstein 距离为 ' + dist + '。'
    : 'At level ' + level + ', ' + pct(a[idx]) + ' of parents on the sphere and ' + pct(b[idx]) + ' in the scan have ' + (idx+1) + ' occupied children. The 1-Wasserstein distance is ' + dist + '.';
}

document.querySelectorAll('canvas').forEach(drawCloud);
byId('depth').addEventListener('input', showLevel);
showLevel();
const lang = document.querySelector('.lang');
lang.addEventListener('click', () => { lang.hash = location.hash; });
