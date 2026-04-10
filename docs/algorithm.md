# SBTI 算法说明

## 维度体系

SBTI 使用 15 个心理维度，分为 5 个模型：

| 模型 | 维度 | 含义 |
|------|------|------|
| 自我模型 | S1 | 自尊自信 |
| 自我模型 | S2 | 自我清晰度 |
| 自我模型 | S3 | 核心价值 |
| 情感模型 | E1 | 依恋安全感 |
| 情感模型 | E2 | 情感投入度 |
| 情感模型 | E3 | 边界与依赖 |
| 态度模型 | A1 | 世界观倾向 |
| 态度模型 | A2 | 规则与灵活度 |
| 态度模型 | A3 | 人生意义感 |
| 行动驱力 | Ac1 | 动机导向 |
| 行动驱力 | Ac2 | 决策风格 |
| 行动驱力 | Ac3 | 执行模式 |
| 社交模型 | So1 | 社交主动性 |
| 社交模型 | So2 | 人际边界感 |
| 社交模型 | So3 | 表达与真实度 |

## 计分规则

1. 共 30 道标准题，每个维度对应 2 道题
2. 每道题有 3 个选项，value 分别为 1、2、3
3. 维度原始分 = 该维度两道题的 value 之和（范围 2~6）
4. 等级转换：
   - 原始分 ≤ 3 → **L**（低）
   - 原始分 = 4 → **M**（中）
   - 原始分 ≥ 5 → **H**（高）

## 匹配算法

将用户的 15 维等级向量与 25 种标准人格的参考向量进行比较：

```
L → 1, M → 2, H → 3

曼哈顿距离 = Σ |userVector[i] - typeVector[i]|  (i = 0..14)
完全命中数 = 距离为 0 的维度数量
相似度 = max(0, round((1 - distance / 30) * 100))
```

排序规则（优先级从高到低）：
1. 曼哈顿距离最小
2. 完全命中维度数最多
3. 相似度百分比最高

## 特殊人格

### DRUNK（醉者）
- 触发条件：隐藏题 drink_gate_q1 选择"饮酒"(value=3)，且 drink_gate_q2 选择"白酒当白开水"(value=2)
- 强制输出 DRUNK 人格，匹配度 100%

### HHHH（未知者）
- 触发条件：正常匹配后，最高匹配的 similarity < 60%
- 兜底输出 HHHH 人格

## 25种标准人格向量

格式：`S1S2S3-E1E2E3-A1A2A3-Ac1Ac2Ac3-So1So2So3`

| 代码 | 中文名 | 向量模式 |
|------|--------|----------|
| CTRL | 拿捏者 | HHH-HMH-MHH-HHH-MHM |
| ATM-er | 送钱者 | HHH-HHM-HHH-HMH-MHL |
| Dior-s | 屌丝 | MHM-MMH-MHM-HMH-LHL |
| BOSS | 领导者 | HHH-HMH-MMH-HHH-LHL |
| THAN-K | 感恩者 | MHM-HMM-HHM-MMH-MHL |
| OH-NO | 哦不人 | HHL-LMH-LHH-HHM-LHL |
| GOGO | 行者 | HHM-HMH-MMH-HHH-MHM |
| SEXY | 尤物 | HMH-HHL-HMM-HMM-HLH |
| LOVE-R | 多情者 | MLH-LHL-HLH-MLM-MLH |
| MUM | 妈妈 | MMH-MHL-HMM-LMM-HLL |
| FAKE | 伪人 | HLM-MML-MLM-MLM-HLH |
| OJBK | 无所谓人 | MMH-MMM-HML-LMM-MML |
| MALO | 吗喽 | MLH-MHM-MLH-MLH-LMH |
| JOKE-R | 小丑 | LLH-LHL-LML-LLL-MLM |
| WOC! | 握草人 | HHL-HMH-MMH-HHM-LHH |
| THIN-K | 思考者 | HHL-HMH-MLH-MHM-LHH |
| SHIT | 愤世者 | HHL-HLH-LMM-HHM-LHH |
| ZZZZ | 装死者 | MHL-MLH-LML-MML-LHM |
| POOR | 贫困者 | HHL-MLH-LMH-HHH-LHL |
| MONK | 僧人 | HHL-LLH-LLM-MML-LHM |
| IMSB | 傻者 | LLM-LMM-LLL-LLL-MLM |
| SOLO | 孤儿 | LML-LLH-LHL-LML-LHM |
| FUCK | 草者 | MLL-LHL-LLM-MLL-HLH |
| DEAD | 死者 | LLL-LLM-LML-LLL-LHM |
| IMFW | 废物 | LLH-LHL-LML-LLL-MLL |
