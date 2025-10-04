# 🎮 技能五子棋 (Skill Gomoku)

<div align="center">

![Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

**一个带有特殊技能系统的现代化五子棋游戏**

[在线试玩](#) | [查看演示](#) | [报告问题](https://github.com/你的用户名/skill-gomoku/issues)

</div>

---

## 📖 项目简介

技能五子棋是一款创新的网页游戏，在传统五子棋的基础上加入了**5种独特技能**，让对局更加刺激多变！游戏采用纯前端技术实现，无需服务器，可以在任何现代浏览器中运行。

## 🎮 游戏特色

### 基础玩法
- 15×15标准五子棋棋盘
- 黑白双方轮流落子
- 先连成5子者获胜
- 支持悔棋功能

### 🌟 技能系统

游戏包含5个独特的技能，每个技能每局只能使用一次：

1. **飞沙走石 🌪️**
   - 移除一个敌方棋子
   - 触发"棋子被丢进什刹海"的特效动画
   - 可以打破对方的连子布局

2. **静如止水 💧**
   - 跳过对方的下一回合
   - 获得连续行动的机会
   - 适合在关键时刻使用

3. **力拔山兮 ⚡**
   - 立即获得胜利
   - 终极技能，展现绝对实力
   - 使用需谨慎，机会只有一次

4. **东山再起 🔥**
   - 在败局时重置游戏
   - 需要在即将失败时才能触发
   - 给予失败方翻盘的机会

5. **两极反转 🔄**
   - 强制双方平局
   - 显示"你的棋面都变了"趣味文本
   - 当局势不利时的保命技能

## 🎯 技能使用规则

- ✅ 每个技能每局限用1次
- ✅ 每回合只能发动1个技能
- ✅ 技能使用后按钮变为不可用状态
- ✅ 部分技能需要满足特定条件才能触发
- ✅ 所有技能使用都会在侧边栏显示记录

## 🎨 界面特点

- 现代化渐变背景设计
- 精美的棋盘和棋子渲染
- 流畅的动画效果
- 直观的技能按钮界面
- 实时的技能使用记录
- 响应式设计，支持多种屏幕尺寸

## 🔊 音效系统

游戏包含多种音效：
- 落子音效
- 技能使用音效
- 胜利音效
- 移除棋子音效
- 回合跳过音效

## 🚀 如何开始

1. 在浏览器中打开 `index.html`
2. 黑方先手开始游戏
3. 点击棋盘落子
4. 在适当时机使用技能
5. 先连成5子者获胜

## 💡 游戏技巧

- 合理使用技能可以扭转战局
- 飞沙走石适合破坏对方的进攻
- 静如止水可以创造连续进攻机会
- 东山再起是最后的翻盘手段
- 两极反转可以在必输局面保持不败

## 🛠️ 技术实现

- 纯原生 JavaScript 实现
- Canvas API 绘制棋盘
- CSS3 动画效果
- Web Audio API 生成音效
- 响应式布局设计

## 📱 浏览器兼容性

支持所有现代浏览器：
- Chrome/Edge (推荐)
- Firefox
- Safari
- Opera

## 🚀 快速开始

### 方法一：直接打开（推荐新手）
1. 下载项目文件
2. 双击 `index.html`
3. 开始游戏！

### 方法二：在线部署（推荐分享）
1. Fork 这个项目
2. 在 GitHub 仓库设置中启用 Pages
3. 获得在线网址，分享给朋友！

### 方法三：本地服务器（推荐开发）
```bash
# 双击运行"本地测试服务器.bat"
# 或在终端执行：
python -m http.server 8000
```
然后访问 `http://localhost:8000`

## 📤 部署分享

想让全世界的朋友都能玩你的游戏？请查看 [部署指南.md](部署指南.md)，里面有详细的部署教程！

### 一键部署脚本
- **Windows**: 双击运行 `快速部署.bat`
- **本地测试**: 双击运行 `本地测试服务器.bat`

## 🎯 项目结构

```
skill-gomoku/
├── index.html              # 游戏主页面
├── styles.css              # 样式表
├── game.js                 # 游戏逻辑
├── background-music.mp3    # 背景音乐
├── README.md               # 项目说明
├── 部署指南.md             # 部署教程
├── 快速部署.bat            # Windows快速部署脚本
├── 本地测试服务器.bat      # 本地测试脚本
└── .gitignore              # Git忽略文件
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📝 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

## 👏 致谢

- 感谢所有玩家的支持和反馈
- 灵感来源于传统五子棋游戏

## 📞 联系方式

如有问题或建议，欢迎：
- 提交 [Issue](https://github.com/你的用户名/skill-gomoku/issues)
- 发送邮件到：你的邮箱@example.com

---

<div align="center">

**⭐ 如果你喜欢这个游戏，请给个Star支持一下！⭐**

Made with ❤️ by [你的名字]

🎮 祝你游戏愉快！🎮

</div>

