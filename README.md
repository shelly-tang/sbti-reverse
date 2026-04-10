# SBTI 人格测试（逆向实现）

逆向还原 SBTI 人格测试网站的完整前端实现。纯原生 HTML/CSS/JavaScript，无任何框架依赖。

## 算法概述

- **15个心理维度**：自我模型(S1-S3)、情感模型(E1-E3)、态度模型(A1-A3)、行动驱力(Ac1-Ac3)、社交模型(So1-So3)
- **30道标准题** + 2道隐藏题（DRUNK 检测）
- **计分**：每维度2题，选项 value 1/2/3，维度原始分 = 两题之和(2~6)
- **等级转换**：≤3→L，=4→M，≥5→H
- **匹配**：曼哈顿距离算法，与25种标准人格向量比较
- **特殊人格**：DRUNK（隐藏题触发）、HHHH（最高匹配度<60%时兜底）

详细算法说明见 [docs/algorithm.md](docs/algorithm.md)。

## 人格类型

共25种标准人格 + 2种特殊人格：

CTRL(拿捏者)、ATM-er(送钱者)、Dior-s(屌丝)、BOSS(领导者)、THAN-K(感恩者)、OH-NO(哦不人)、GOGO(行者)、SEXY(尤物)、LOVE-R(多情者)、MUM(妈妈)、FAKE(伪人)、OJBK(无所谓人)、MALO(吗喽)、JOKE-R(小丑)、WOC!(握草人)、THIN-K(思考者)、SHIT(愤世者)、ZZZZ(装死者)、POOR(贫困者)、MONK(僧人)、IMSB(傻者)、SOLO(孤儿)、FUCK(草者)、DEAD(死者)、IMFW(废物)

特殊：DRUNK(醉者)、HHHH(未知者)

## 运行

本项目为纯静态前端，使用 ES Modules，需要通过 HTTP 服务器访问：

```bash
# 方式1：Python
python3 -m http.server 8080

# 方式2：Node.js
npx serve .

# 方式3：VS Code Live Server 插件
```

然后访问 `http://localhost:8080`。

## 项目结构

```
├── index.html              # 入口
├── src/
│   ├── data/
│   │   ├── questions.js    # 30+2 题目数据
│   │   ├── types.js        # 27种人格类型向量与描述
│   │   └── dimensions.js   # 15维度元数据与等级文案
│   ├── engine/
│   │   └── scorer.js       # 计分、等级转换、曼哈顿距离匹配
│   └── ui/
│       ├── app.js          # 主应用流程控制
│       └── render.js       # DOM 渲染函数
├── styles/
│   └── main.css            # 绿色系 UI 样式
└── docs/
    └── algorithm.md        # 算法详细说明
```

## License

MIT
