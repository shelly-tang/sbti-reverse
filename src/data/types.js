/**
 * SBTI 25种标准人格 + 2种特殊人格
 * vector 顺序: S1, S2, S3, E1, E2, E3, A1, A2, A3, Ac1, Ac2, Ac3, So1, So2, So3
 * L=1, M=2, H=3
 */

function parseVector(pattern) {
  const map = { L: 1, M: 2, H: 3 };
  return pattern.replace(/-/g, '').split('').map(c => map[c]);
}

function parsePattern(pattern) {
  return pattern.replace(/-/g, '').split('');
}

const RAW_TYPES = [
  { code: 'CTRL',   pattern: 'HHH-HMH-MHH-HHH-MHM', name: '拿捏者',  desc: '你是天生的掌控者。你清楚自己要什么，也清楚别人在想什么。你不是在控制局面，你只是比别人更早看到了结局。' },
  { code: 'ATM-er', pattern: 'HHH-HHM-HHH-HMH-MHL', name: '送钱者',  desc: '你慷慨、真诚、有能力，但有时候你的付出像ATM一样不设限。你相信给予本身就是力量，只是偶尔忘了给自己留一点。' },
  { code: 'Dior-s', pattern: 'MHM-MMH-MHM-HMH-LHL', name: '屌丝',    desc: '你看起来普通，但内心有自己的坚持。你不追求表面的光鲜，更在意真实的体验。你是那种闷声做大事的人。' },
  { code: 'BOSS',   pattern: 'HHH-HMH-MMH-HHH-LHL', name: '领导者',  desc: '你天生就有领导气质。你目标明确、执行力强，别人愿意跟着你走。你不需要头衔来证明自己的影响力。' },
  { code: 'THAN-K', pattern: 'MHM-HMM-HHM-MMH-MHL', name: '感恩者',  desc: '你对生活怀有感恩之心。你看得到别人的好，也愿意回馈。你的温暖不是表演，是真的从心里流出来的。' },
  { code: 'OH-NO',  pattern: 'HHL-LMH-LHH-HHM-LHL', name: '哦不人',  desc: '你总是在担心还没发生的事。你的危机意识很强，但有时候"哦不"说太多，反而错过了眼前的好事。' },
  { code: 'GOGO',   pattern: 'HHM-HMH-MMH-HHH-MHM', name: '行者',    desc: '你是行动派中的行动派。想到就做，做了就冲。你相信路是走出来的，不是想出来的。' },
  { code: 'SEXY',   pattern: 'HMH-HHL-HMM-HMM-HLH', name: '尤物',    desc: '你有一种天然的吸引力。不是因为外表，而是你身上那种自信和神秘感的混合。你知道自己的魅力，但不会滥用。' },
  { code: 'LOVE-R', pattern: 'MLH-LHL-HLH-MLM-MLH', name: '多情者',  desc: '你的感情丰富得像一部长篇小说。你容易被打动，也容易受伤。你不是花心，你只是对每一份感情都太认真。' },
  { code: 'MUM',    pattern: 'MMH-MHL-HMM-LMM-HLL', name: '妈妈',    desc: '你是朋友圈里的"妈妈"角色。你操心、你照顾、你唠叨，但每一句都是因为在乎。你的爱很重，但很真。' },
  { code: 'FAKE',   pattern: 'HLM-MML-MLM-MLM-HLH', name: '伪人',    desc: '你是社交场上的变色龙。你能在不同场合切换不同的自己，这不是虚伪，这是你的生存智慧。只是有时候连你自己都分不清哪个是真的。' },
  { code: 'OJBK',   pattern: 'MMH-MMM-HML-LMM-MML', name: '无所谓人', desc: '你对大多数事情的态度是"都行"。不是冷漠，是你真的觉得很多事没那么重要。你的佛系不是装的，是骨子里的。' },
  { code: 'MALO',   pattern: 'MLH-MHM-MLH-MLH-LMH', name: '吗喽',    desc: '你是互联网精神的化身。你自嘲、你摆烂、你说自己是吗喽，但其实你比谁都清醒。你用幽默包裹着自己的认真。' },
  { code: 'JOKE-R', pattern: 'LLH-LHL-LML-LLL-MLM', name: '小丑',    desc: '你习惯用笑容掩盖一切。你是人群中的开心果，但没人知道你卸了妆之后的样子。你的快乐是送给别人的礼物，留给自己的却是沉默。' },
  { code: 'WOC!',   pattern: 'HHL-HMH-MMH-HHM-LHH', name: '握草人',  desc: '你的人生充满了"握草"时刻。你反应快、情绪浓烈、表达直接。你不是粗鲁，你只是比别人更真实。' },
  { code: 'THIN-K', pattern: 'HHL-HMH-MLH-MHM-LHH', name: '思考者',  desc: '你的大脑永远在运转。你喜欢分析、推理、寻找事物背后的逻辑。你不是想太多，你只是比别人想得更深。' },
  { code: 'SHIT',   pattern: 'HHL-HLH-LMM-HHM-LHH', name: '愤世者',  desc: '你对这个世界有很多不满。你看到了太多不公平、太多虚伪。你的愤怒不是无理取闹，是因为你心里有一把尺。' },
  { code: 'ZZZZ',   pattern: 'MHL-MLH-LML-MML-LHM', name: '装死者',  desc: '你的人生哲学是"能躺就不坐"。你不是没有能力，你只是觉得很多事情不值得消耗能量。你在等一个真正值得你起身的理由。' },
  { code: 'POOR',   pattern: 'HHL-MLH-LMH-HHH-LHL', name: '贫困者',  desc: '你可能物质上不富裕，但你的精神世界比很多人都丰富。你知道什么是真正重要的，你只是还在等属于你的时机。' },
  { code: 'MONK',   pattern: 'HHL-LLH-LLM-MML-LHM', name: '僧人',    desc: '你的内心有一种超脱的平静。你不争不抢，不是因为不想要，而是你已经想明白了什么才是真正值得追求的。' },
  { code: 'IMSB',   pattern: 'LLM-LMM-LLL-LLL-MLM', name: '傻者',    desc: '你看起来傻傻的，但这种"傻"是一种选择。你选择简单、选择善良、选择不计较。在这个精明的世界里，你的傻是最稀缺的品质。' },
  { code: 'SOLO',   pattern: 'LML-LLH-LHL-LML-LHM', name: '孤儿',    desc: '你习惯了一个人。不是没有人愿意靠近你，而是你觉得一个人更自在。你的孤独不是寂寞，是一种自我选择的自由。' },
  { code: 'FUCK',   pattern: 'MLL-LHL-LLM-MLL-HLH', name: '草者',    desc: '你对世界的态度简单粗暴。你不喜欢绕弯子，有什么说什么。你的直接可能会得罪人，但至少没人会猜不透你。' },
  { code: 'DEAD',   pattern: 'LLL-LLM-LML-LLL-LHM', name: '死者',    desc: '你觉得自己已经"死"过一次了。你经历过某种深刻的失去或幻灭，但正因如此，你比任何人都懂得什么是活着。' },
  { code: 'IMFW',   pattern: 'LLH-LHL-LML-LLL-MLL', name: '废物',    desc: '你自称废物，但废物不会思考自己是不是废物。你的自我否定背后，藏着一个对自己有期待的灵魂。' },
];

// 特殊人格
const SPECIAL_TYPES = [
  {
    code: 'DRUNK',
    name: '醉者',
    desc: '你的灵魂已经泡在酒精里了。你不是在喝酒，你是在用酒精和这个世界谈判。清醒的时候你是普通人，喝醉的时候你才是真正的自己。',
    special: true,
  },
  {
    code: 'HHHH',
    name: '未知者',
    desc: '你是一个无法被归类的存在。你的人格维度组合太过独特，现有的25种模式都无法完全描述你。你就是你，独一无二。',
    special: true,
  },
];

export const PERSONALITY_TYPES = {};

for (const t of RAW_TYPES) {
  PERSONALITY_TYPES[t.code] = {
    code: t.code,
    name: t.name,
    desc: t.desc,
    vector: parseVector(t.pattern),
    pattern: parsePattern(t.pattern),
    patternStr: t.pattern,
  };
}

for (const t of SPECIAL_TYPES) {
  PERSONALITY_TYPES[t.code] = {
    code: t.code,
    name: t.name,
    desc: t.desc,
    special: true,
    vector: null,
    pattern: null,
    patternStr: null,
  };
}

export { RAW_TYPES, SPECIAL_TYPES };
