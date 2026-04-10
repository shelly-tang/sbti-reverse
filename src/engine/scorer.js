/**
 * SBTI 计分与匹配引擎
 */

import { DIMENSION_ORDER } from '../data/dimensions.js';
import { PERSONALITY_TYPES, RAW_TYPES } from '../data/types.js';

/**
 * 计算各维度原始分（两题之和，范围 2~6）
 */
export function calcRawScores(answers) {
  const scores = {};
  for (const dim of DIMENSION_ORDER) {
    scores[dim] = 0;
  }
  for (const [qId, value] of Object.entries(answers)) {
    if (qId.startsWith('drink_gate')) continue;
    // qId 格式: q1 ~ q30, 每维度2题
    const qNum = parseInt(qId.replace('q', ''), 10);
    const dimIndex = Math.floor((qNum - 1) / 2);
    const dim = DIMENSION_ORDER[dimIndex];
    if (dim) {
      scores[dim] += value;
    }
  }
  return scores;
}

/**
 * 原始分 → 等级 (L/M/H)
 * ≤3 → L, =4 → M, ≥5 → H
 */
export function scoreToLevel(raw) {
  if (raw <= 3) return 'L';
  if (raw === 4) return 'M';
  return 'H';
}

/**
 * 等级 → 数值 (L=1, M=2, H=3)
 */
function levelToNum(level) {
  return { L: 1, M: 2, H: 3 }[level];
}

/**
 * 计算用户向量（15维数值）
 */
export function calcUserVector(rawScores) {
  return DIMENSION_ORDER.map(dim => levelToNum(scoreToLevel(rawScores[dim])));
}

/**
 * 计算用户等级数组
 */
export function calcUserLevels(rawScores) {
  return DIMENSION_ORDER.map(dim => scoreToLevel(rawScores[dim]));
}

/**
 * 曼哈顿距离匹配
 */
export function matchType(userVector) {
  const results = [];

  for (const t of RAW_TYPES) {
    const typeData = PERSONALITY_TYPES[t.code];
    const typeVector = typeData.vector;

    let distance = 0;
    let exact = 0;

    for (let i = 0; i < 15; i++) {
      const diff = Math.abs(userVector[i] - typeVector[i]);
      distance += diff;
      if (diff === 0) exact++;
    }

    const similarity = Math.max(0, Math.round((1 - distance / 30) * 100));

    results.push({
      code: t.code,
      distance,
      exact,
      similarity,
    });
  }

  // 排序：distance 最小 → exact 最多 → similarity 最高
  results.sort((a, b) => {
    if (a.distance !== b.distance) return a.distance - b.distance;
    if (a.exact !== b.exact) return b.exact - a.exact;
    return b.similarity - a.similarity;
  });

  return results;
}

/**
 * 检测 DRUNK 特殊人格
 */
export function isDrunk(answers) {
  return answers['drink_gate_q2'] === 2;
}

/**
 * 完整计分流程，返回最终结果
 */
export function getResult(answers) {
  // 1. 检测 DRUNK
  if (isDrunk(answers)) {
    return {
      type: PERSONALITY_TYPES['DRUNK'],
      similarity: 100,
      exact: 15,
      distance: 0,
      isDrunk: true,
      rawScores: calcRawScores(answers),
      levels: calcUserLevels(calcRawScores(answers)),
      userVector: calcUserVector(calcRawScores(answers)),
      rankings: [],
    };
  }

  // 2. 正常计分
  const rawScores = calcRawScores(answers);
  const userVector = calcUserVector(rawScores);
  const levels = calcUserLevels(rawScores);
  const rankings = matchType(userVector);
  const best = rankings[0];

  // 3. 检测 HHHH 兜底
  if (best.similarity < 60) {
    return {
      type: PERSONALITY_TYPES['HHHH'],
      similarity: best.similarity,
      exact: best.exact,
      distance: best.distance,
      isHHHH: true,
      rawScores,
      levels,
      userVector,
      rankings,
    };
  }

  // 4. 正常输出
  return {
    type: PERSONALITY_TYPES[best.code],
    similarity: best.similarity,
    exact: best.exact,
    distance: best.distance,
    rawScores,
    levels,
    userVector,
    rankings,
  };
}
