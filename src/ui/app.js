/**
 * SBTI 主应用逻辑
 */

import { QUESTIONS, HIDDEN_QUESTIONS } from '../data/questions.js';
import { getResult } from '../engine/scorer.js';
import { renderWelcome, renderQuestion, renderResult } from './render.js';

class SBTIApp {
  constructor() {
    this.answers = {};
    this.currentIndex = 0;
    this.questionFlow = [];
    this.totalDisplay = 30; // 显示给用户的总题数
  }

  start() {
    renderWelcome(() => this.beginTest());
  }

  beginTest() {
    this.answers = {};
    this.currentIndex = 0;
    this.buildQuestionFlow();
    this.showCurrentQuestion();
  }

  buildQuestionFlow() {
    // 30道标准题 + 第一道隐藏题（总是出现）
    this.questionFlow = [
      ...QUESTIONS.map(q => ({ ...q, hidden: false })),
      { ...HIDDEN_QUESTIONS[0], hidden: true },
    ];
    this.totalDisplay = 30;
  }

  showCurrentQuestion() {
    if (this.currentIndex >= this.questionFlow.length) {
      this.showResult();
      return;
    }

    const q = this.questionFlow[this.currentIndex];
    const displayIndex = q.hidden
      ? this.totalDisplay + (this.currentIndex - 30) + 1
      : this.currentIndex + 1;
    const displayTotal = this.totalDisplay + this.countHiddenShown();

    renderQuestion(q, displayIndex, displayTotal, (qId, value) => {
      this.handleAnswer(qId, value);
    }, q.hidden);
  }

  countHiddenShown() {
    let count = 0;
    for (let i = 30; i < this.questionFlow.length; i++) {
      if (i <= this.currentIndex) count++;
    }
    // 如果还没到隐藏题，至少算上即将显示的
    if (this.currentIndex >= 30) count = Math.max(count, 1);
    return count > 0 ? count : 0;
  }

  handleAnswer(qId, value) {
    this.answers[qId] = value;

    // 检查是否需要插入第二道隐藏题
    if (qId === 'drink_gate_q1' && value === 3) {
      // 选了"饮酒"，插入第二道隐藏题
      const q2 = HIDDEN_QUESTIONS[1];
      if (!this.questionFlow.find(q => q.id === 'drink_gate_q2')) {
        this.questionFlow.push({ ...q2, hidden: true });
      }
    }

    this.currentIndex++;
    this.showCurrentQuestion();
  }

  showResult() {
    const result = getResult(this.answers);
    renderResult(result, () => this.start());
  }
}

// 启动
const app = new SBTIApp();
app.start();
