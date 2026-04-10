/**
 * SBTI 渲染函数
 */

import { DIMENSIONS, DIMENSION_GROUPS, LEVEL_DESCRIPTIONS } from '../data/dimensions.js';

/**
 * 渲染欢迎页
 */
export function renderWelcome(onStart) {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="welcome">
      <div class="logo">SBTI</div>
      <h1>人格测试</h1>
      <p class="subtitle">30道题，发现你的人格密码</p>
      <p class="desc">基于15个心理维度的综合评估，匹配25种人格模式之一。</p>
      <button class="btn-primary" id="startBtn">开始测试</button>
      <p class="note">预计用时 3~5 分钟 · 没有对错之分</p>
    </div>
  `;
  document.getElementById('startBtn').addEventListener('click', onStart);
}

/**
 * 渲染单道题目
 */
export function renderQuestion(question, index, total, onAnswer, isHidden = false) {
  const app = document.getElementById('app');
  const progress = Math.round((index / total) * 100);

  let optionsHtml = question.options.map((opt, i) => `
    <button class="option-btn" data-value="${opt.value}" data-index="${i}">
      <span class="option-letter">${String.fromCharCode(65 + i)}</span>
      <span class="option-text">${opt.label}</span>
    </button>
  `).join('');

  app.innerHTML = `
    <div class="question-page">
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${progress}%"></div>
      </div>
      <div class="progress-text">${index} / ${total}</div>
      ${isHidden ? '<div class="hidden-badge">隐藏题</div>' : ''}
      <div class="question-card">
        <h2 class="question-text">${question.text}</h2>
        <div class="options">${optionsHtml}</div>
      </div>
    </div>
  `;

  app.querySelectorAll('.option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const value = parseInt(btn.dataset.value, 10);
      // 点击动画
      btn.classList.add('selected');
      setTimeout(() => onAnswer(question.id, value), 300);
    });
  });
}

/**
 * 渲染结果页
 */
export function renderResult(result, onRestart) {
  const app = document.getElementById('app');
  const { type, similarity, rawScores, levels, rankings } = result;

  // 维度详情
  let dimensionHtml = '';
  DIMENSION_GROUPS.forEach(group => {
    dimensionHtml += `<div class="dim-group">
      <h3 class="dim-group-title">${group.label}</h3>`;
    group.dims.forEach((dim, i) => {
      const idx = getDimIndex(dim);
      const level = levels[idx];
      const raw = rawScores[dim];
      const info = DIMENSIONS[dim];
      const levelDesc = LEVEL_DESCRIPTIONS[dim][level];
      const barWidth = Math.round((raw / 6) * 100);
      dimensionHtml += `
        <div class="dim-row">
          <div class="dim-header">
            <span class="dim-name">${dim} ${info.name}</span>
            <span class="dim-level level-${level.toLowerCase()}">${level}</span>
          </div>
          <div class="dim-bar-bg">
            <div class="dim-bar-fill" style="width: ${barWidth}%"></div>
          </div>
          <div class="dim-desc">${levelDesc}</div>
        </div>`;
    });
    dimensionHtml += `</div>`;
  });

  // Top 5 匹配
  let rankHtml = '';
  if (rankings && rankings.length > 0) {
    const top5 = rankings.slice(0, 5);
    rankHtml = `<div class="rankings">
      <h3>匹配排行</h3>
      ${top5.map((r, i) => `
        <div class="rank-row ${i === 0 ? 'rank-first' : ''}">
          <span class="rank-num">#${i + 1}</span>
          <span class="rank-code">${r.code}</span>
          <span class="rank-sim">${r.similarity}%</span>
          <span class="rank-exact">${r.exact}/15 命中</span>
        </div>
      `).join('')}
    </div>`;
  }

  const specialBadge = result.isDrunk
    ? '<span class="special-badge drunk">DRUNK</span>'
    : result.isHHHH
    ? '<span class="special-badge hhhh">HHHH</span>'
    : '';

  app.innerHTML = `
    <div class="result-page">
      <div class="result-header">
        ${specialBadge}
        <div class="result-code">${type.code}</div>
        <div class="result-name">${type.name}</div>
        <div class="result-similarity">匹配度 ${similarity}%</div>
      </div>
      <div class="result-desc">
        <p>${type.desc}</p>
      </div>
      <div class="result-pattern">
        <h3>你的维度模式</h3>
        <div class="pattern-display">${formatPattern(levels)}</div>
      </div>
      <div class="dimensions-detail">
        <h3>15维度详情</h3>
        ${dimensionHtml}
      </div>
      ${rankHtml}
      <button class="btn-primary" id="restartBtn">重新测试</button>
    </div>
  `;

  document.getElementById('restartBtn').addEventListener('click', onRestart);
}

function getDimIndex(dim) {
  const order = ['S1','S2','S3','E1','E2','E3','A1','A2','A3','Ac1','Ac2','Ac3','So1','So2','So3'];
  return order.indexOf(dim);
}

function formatPattern(levels) {
  // S1S2S3-E1E2E3-A1A2A3-Ac1Ac2Ac3-So1So2So3
  const groups = [];
  for (let i = 0; i < 15; i += 3) {
    groups.push(levels.slice(i, i + 3).join(''));
  }
  return groups.join('-');
}
