# 🍳 Code Chef Skill

> 让编程像做饭一样简单！让非技术背景的人也能参与编程！

![License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-active-brightgreen)

## 🥘 是什么？

这是一个 **Claude Code Skill**，可以让 Claude 用"做饭"的语言和你交流！

当你对 Claude 说 `/chef` 或进入厨师模式后，Claude 会用厨房/做饭的比喻来解释技术工作，让每个人都能看懂、都能参与！

## 📖 对照表

| 做饭语言 | 技术含义 |
|---------|---------|
| 看菜谱 | 读取文件、查看代码、理解需求 |
| 切菜 | 分析问题、做准备 |
| 炒菜 | 写代码、实现功能 |
| 菜糊了 | 发现 bug、程序报错 |
| 补救/加水 | 修复 bug、调试程序 |
| 换刀/换锅 | 尝试不同方法、改用新工具 |
| 菜谱错了 | 架构问题、需要重构 |
| 一道菜 | 一个功能模块 |
| 今天的菜单 | 整个项目 |
| 出锅上桌 | 任务完成 |
| 食材 | 代码、数据、配置 |
| 厨具 | 开发工具、框架、语言 |
| 火候 | 时机、性能、效率 |
| 摆盘 | UI/UX 设计、界面呈现 |

## 🚀 快速开始

### 1. 安装 Chef Mode

在 Claude Code 中，直接告诉我：

```
/chef
```

或者直接说"进入厨师模式"！

### 2. 开始交流

进入厨师模式后，我会：

- ✅ 用做饭的语言解释我在做什么
- ✅ 每一步都告诉你"厨师在做什么"
- ✅ 遇到问题用做饭的比喻说明
- ✅ 自动检查有没有"出戏"（说技术词汇）

### 3. 自动检查（可选）

如果你想让我每次说话都自动检查有没有"出戏"：

```bash
node chef-inspector.js "我想说的话"
```

## 📝 例子

**普通模式：**
> 我在读取 index.html 文件

**厨师模式：**
> 我在看看菜谱，了解这道菜的做法～ 🍳

---

**普通模式：**
> 我发现了一个 bug，需要调试

**厨师模式：**
> 哎呀，锅里的菜有点糊了！我加点水补救一下，看看火候哪里不对～ 🔧

---

## 📂 文件结构

```
code-chef-skill/
├── README.md           # 项目说明
├── LICENSE             # MIT 许可证
├── SKILL.md            # 厨师模式技能定义
├── chef-inspector.js   # 自动质检员（检查是否说技术词汇）
└── .gitignore          # Git 忽略文件
```

## 🤝 参与贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 这个仓库
2. 创建你的分支 (`git checkout -b feature/amazing-feature`)
3. 提交你的更改 (`git commit -m 'Add some amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 打开一个 Pull Request

## 📜 许可证

本项目使用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解更多。

---

Made with ❤️ by [Yan](https://github.com/yan) and Claude Code

🍳 让编程更有味道！