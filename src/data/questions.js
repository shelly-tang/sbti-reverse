/**
 * SBTI 30道标准题 + 2道隐藏题
 * 每题: { id, dimension, text, options: [{ label, value }] }
 */

export const QUESTIONS = [
  // S1 自尊自信
  {
    id: 'q1', dimension: 'S1',
    text: '看完一篇屌丝自白文，你的反应是？',
    options: [
      { label: '我哭了，这写的不就是我吗', value: 1 },
      { label: '这是什么东西', value: 2 },
      { label: '这不是我，我不是这样的', value: 3 },
    ],
  },
  {
    id: 'q2', dimension: 'S1',
    text: '我不够好，周围的人都比我优秀',
    options: [
      { label: '确实是这样', value: 1 },
      { label: '有时候会这么觉得', value: 2 },
      { label: '不是的', value: 3 },
    ],
  },
  // S2 自我清晰度
  {
    id: 'q3', dimension: 'S2',
    text: '我很清楚真正的自己是什么样的',
    options: [
      { label: '不认同', value: 1 },
      { label: '中立', value: 2 },
      { label: '认同', value: 3 },
    ],
  },
  {
    id: 'q4', dimension: 'S2',
    text: '我内心有真正追求的东西',
    options: [
      { label: '不认同', value: 1 },
      { label: '中立', value: 2 },
      { label: '认同', value: 3 },
    ],
  },
  // S3 核心价值
  {
    id: 'q5', dimension: 'S3',
    text: '我一定要不断往上爬、变得更厉害',
    options: [
      { label: '不认同', value: 1 },
      { label: '中立', value: 2 },
      { label: '认同', value: 3 },
    ],
  },
  {
    id: 'q6', dimension: 'S3',
    text: '外人的评价对我来说无所吊谓',
    options: [
      { label: '不认同', value: 1 },
      { label: '中立', value: 2 },
      { label: '认同', value: 3 },
    ],
  },
  // E1 依恋安全感
  {
    id: 'q7', dimension: 'E1',
    text: '对象5小时没回消息，说在窜稀，你怎么想？',
    options: [
      { label: '拉稀不可能5小时不回消息', value: 1 },
      { label: '有点摇摆不确定', value: 2 },
      { label: '也许是真的不舒服吧', value: 3 },
    ],
  },
  {
    id: 'q8', dimension: 'E1',
    text: '我在感情里经常担心被对方抛弃',
    options: [
      { label: '是的', value: 1 },
      { label: '偶尔会', value: 2 },
      { label: '不是', value: 3 },
    ],
  },
  // E2 情感投入度
  {
    id: 'q9', dimension: 'E2',
    text: '我对天发誓我每份感情都是认真的',
    options: [
      { label: '并没有', value: 1 },
      { label: '也许吧', value: 2 },
      { label: '是的', value: 3 },
    ],
  },
  {
    id: 'q10', dimension: 'E2',
    text: '恋爱对象完美无缺的时候你会？',
    options: [
      { label: '不会陷太深', value: 1 },
      { label: '介于A和B之间', value: 2 },
      { label: '非常珍惜，可能恋爱脑', value: 3 },
    ],
  },
  // E3 边界与依赖
  {
    id: 'q11', dimension: 'E3',
    text: '恋爱之后对象非常黏人，你觉得？',
    options: [
      { label: '那很爽了', value: 1 },
      { label: '都行吧', value: 2 },
      { label: '我比较喜欢独立空间', value: 3 },
    ],
  },
  {
    id: 'q12', dimension: 'E3',
    text: '我在任何关系里都很重视个人空间',
    options: [
      { label: '更喜欢依赖与被依赖的感觉', value: 1 },
      { label: '看情况', value: 2 },
      { label: '是的', value: 3 },
    ],
  },
  // A1 世界观倾向
  {
    id: 'q13', dimension: 'A1',
    text: '大多数人是善良的',
    options: [
      { label: '邪恶的人更多', value: 1 },
      { label: '也许吧', value: 2 },
      { label: '我愿意相信好人更多', value: 3 },
    ],
  },
  {
    id: 'q14', dimension: 'A1',
    text: '一个萌萌的小女孩给你一根棒棒糖',
    options: [
      { label: '呜呜呜真可爱', value: 3 },
      { label: '一脸懵逼', value: 2 },
      { label: '也许是诈骗', value: 1 },
    ],
  },
  // A2 规则与灵活度
  {
    id: 'q15', dimension: 'A2',
    text: '快考试了但是约了男神/女神打游戏',
    options: [
      { label: '翘了去打游戏', value: 1 },
      { label: '请个假', value: 2 },
      { label: '都快考试了还去啥', value: 3 },
    ],
  },
  {
    id: 'q16', dimension: 'A2',
    text: '我喜欢打破常规，不喜欢被束缚',
    options: [
      { label: '认同', value: 1 },
      { label: '中立', value: 2 },
      { label: '不认同', value: 3 },
    ],
  },
  // A3 人生意义感
  {
    id: 'q17', dimension: 'A3',
    text: '我做事通常有目标',
    options: [
      { label: '不认同', value: 1 },
      { label: '中立', value: 2 },
      { label: '认同', value: 3 },
    ],
  },
  {
    id: 'q18', dimension: 'A3',
    text: '人生没有意义，人和动物一样',
    options: [
      { label: '是这样的', value: 1 },
      { label: '也许是也许不是', value: 2 },
      { label: '这简直是胡扯', value: 3 },
    ],
  },
  // Ac1 动机导向
  {
    id: 'q19', dimension: 'Ac1',
    text: '我做事主要是为了取得成果，而不是避免麻烦',
    options: [
      { label: '不认同', value: 1 },
      { label: '中立', value: 2 },
      { label: '认同', value: 3 },
    ],
  },
  {
    id: 'q20', dimension: 'Ac1',
    text: '便秘坐在马桶上30分钟了，你更像哪种？',
    options: [
      { label: '再坐30分钟', value: 1 },
      { label: '拍打屁股试试', value: 2 },
      { label: '用开塞露', value: 3 },
    ],
  },
  // Ac2 决策风格
  {
    id: 'q21', dimension: 'Ac2',
    text: '我做决定比较果断，不喜欢犹豫',
    options: [
      { label: '不认同', value: 1 },
      { label: '中立', value: 2 },
      { label: '认同', value: 3 },
    ],
  },
  {
    id: 'q22', dimension: 'Ac2',
    text: '此题没有题目，请盲选',
    options: [
      { label: '反复思考后选A', value: 1 },
      { label: '要不选B吧', value: 2 },
      { label: '不会就选C', value: 3 },
    ],
  },
  // Ac3 执行模式
  {
    id: 'q23', dimension: 'Ac3',
    text: '别人说你执行力强吗？',
    options: [
      { label: '被逼到最后才强', value: 1 },
      { label: '有时候吧', value: 2 },
      { label: '事情本来就该被推进', value: 3 },
    ],
  },
  {
    id: 'q24', dimension: 'Ac3',
    text: '我做事常常有计划',
    options: [
      { label: '计划不如变化快', value: 1 },
      { label: '有时能完成计划', value: 2 },
      { label: '我讨厌被打破计划', value: 3 },
    ],
  },
  // So1 社交主动性
  {
    id: 'q25', dimension: 'So1',
    text: '游戏网友邀请你线下见面',
    options: [
      { label: '真见面的话有点忐忑', value: 1 },
      { label: '反正谁来聊就聊', value: 2 },
      { label: '打扮好热情聊天', value: 3 },
    ],
  },
  {
    id: 'q26', dimension: 'So1',
    text: '朋友带了他的朋友一起来玩',
    options: [
      { label: '天然有距离感', value: 1 },
      { label: '看对方能玩就玩', value: 2 },
      { label: '朋友的朋友也是我朋友', value: 3 },
    ],
  },
  // So2 人际边界感
  {
    id: 'q27', dimension: 'So2',
    text: '我和人相处主打电子围栏，靠太近会报警',
    options: [
      { label: '认同', value: 3 },
      { label: '中立', value: 2 },
      { label: '不认同', value: 1 },
    ],
  },
  {
    id: 'q28', dimension: 'So2',
    text: '我渴望和信任的人关系密切，熟得像亲戚',
    options: [
      { label: '认同', value: 1 },
      { label: '中立', value: 2 },
      { label: '不认同', value: 3 },
    ],
  },
  // So3 表达与真实度
  {
    id: 'q29', dimension: 'So3',
    text: '有不同看法但没说出来，原因是？',
    options: [
      { label: '这种情况比较少，我一般会说', value: 1 },
      { label: '碍于情面', value: 2 },
      { label: '不想让人知道自己阴暗面', value: 3 },
    ],
  },
  {
    id: 'q30', dimension: 'So3',
    text: '我在不同人面前表现不一样的自己',
    options: [
      { label: '不认同', value: 1 },
      { label: '中立', value: 2 },
      { label: '认同', value: 3 },
    ],
  },
];

/**
 * 隐藏题（DRUNK 检测）
 */
export const HIDDEN_QUESTIONS = [
  {
    id: 'drink_gate_q1',
    text: '您平时有什么爱好？',
    options: [
      { label: '吃喝拉撒', value: 1 },
      { label: '艺术相关的爱好', value: 2 },
      { label: '饮酒', value: 3 },
      { label: '健身', value: 4 },
    ],
  },
  {
    id: 'drink_gate_q2',
    text: '您对饮酒的态度是？',
    triggerWhen: { questionId: 'drink_gate_q1', value: 3 },
    options: [
      { label: '小酌怡情', value: 1 },
      { label: '白酒当白开水', value: 2 },
    ],
  },
];
