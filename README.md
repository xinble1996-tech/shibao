# 视爆AI（AIVideo）

智能电商视频创作工坊，支持多模态AI自动生成产品短视频、智能剪辑、多语配音字幕、热词标签等。各功能模块独立解耦，易于扩展。

## 功能模块

1. **首页 Home**：品牌介绍/功能亮点，现代UI+光影流动/呼吸光晕动画。
2. **AI视频生成**：上传主图/商详图/文案，AI分析生成脚本并转为视频，支持视频生图、自动旁白配音。
3. **智能剪辑**：AI粗剪视频，ASR自动分段，支持内容删改/插入/高亮卖点。
4. **多语言翻译**：视频/字幕自动翻译多语音轨，生成多语音短视频。
5. **标题与标签生成**：AI基于商品内容生成热门标题和标签。

## 技术选型
- 前端：React + TailwindCSS  
- 后端：FastAPI + Python，便于AI模型集成
- AI服务：GPT-4V、Claude 3、Stable Diffusion、Whisper、主流TTS、LLM等可远程API对接

---

## 项目结构

```
AIVideo/
├── backend/          # FastAPI 后端
│   ├── main.py        # 入口文件
│   ├── modules/       # 功能模块
│   └── requirements.txt
├── frontend/         # React 前端
│   ├── src/
│   │   ├── components/
│   │   └── pages/
│   └── package.json
└── README.md
```

---

## 🚀 快速开始

### 本地开发

**后端（Python 3.9+）:**
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

**前端（Node.js 16+）:**
```bash
cd frontend
npm install
npm run dev
```

### 📦 推送到 GitHub

#### 方式一：GitHub Desktop（最简单，推荐）

1. 下载并安装 [GitHub Desktop](https://desktop.github.com/)
2. File → Add Local Repository → 选择 `AIVideo1` 文件夹
3. 点击 "Publish repository" → 输入仓库名称 → Publish

✅ **完成！不需要任何命令！**

#### 方式二：一键脚本（Windows）

```powershell
# 双击运行
git-push.bat
```

这个脚本会自动：
- ✅ 检查 Git 环境
- ✅ 初始化仓库
- ✅ 配置用户信息
- ✅ 推送到 GitHub

#### 方式三：手动命令

```bash
# 1. 初始化 Git
git init
git branch -M main

# 2. 配置用户信息
git config --global user.name "你的名字"
git config --global user.email "你的邮箱"

# 3. 添加文件
git add .

# 4. 提交
git commit -m "Initial commit: AI视频智能创作平台"

# 5. 添加远程仓库
git remote add origin https://github.com/你的用户名/aivideo.git

# 6. 推送
git push -u origin main
```

### 📚 详细文档

- 📖 **[Git 推送完整指南](./GIT_GUIDE.md)** - 解决所有问题
- ⚡ **[快速参考卡片](./GIT_QUICK_REF.md)** - 3分钟上手
- 🔍 **检查工具** - 运行 `check-git.bat`

### 🌐 部署到云端

推送到 GitHub 后，可以一键部署到云端：

**推荐方案（完全免费）：**
- 💙 **前端** → [Vercel](https://vercel.com/new) - 点击 "Import" 导入 GitHub 仓库
- 💚 **后端** → [Render](https://render.com/deploy) - 选择仓库自动部署

**详细部署指南：**
- 🚀 **[完整部署文档](./DEPLOYMENT.md)**
- ⚡ **[快速开始指南](./QUICKSTART.md)**
- 📘 **[从这里开始](./START_HERE.md)**

---

## ❓ 常见问题

### Git 无法上传文件夹？

✅ **已解决！** 
- Git 只跟踪文件，不跟踪空文件夹
- 我们已经添加 `.gitkeep` 文件保持目录结构
- 查看 [GIT_GUIDE.md](./GIT_GUIDE.md) 了解详情

### 哪些文件不会被上传？

以下文件被 `.gitignore` 忽略（这是正常的）：
- ❌ `node_modules/` - 依赖包（部署时自动安装）
- ❌ `__pycache__/` - Python 缓存
- ❌ `.env` - 环境变量（包含密钥）
- ❌ `frontend/dist/` - 构建输出（部署时生成）
- ❌ `uploads/*` - 用户上传的文件

### 如何检查哪些文件会被上传？

```powershell
# 运行检查脚本
check-git.bat

# 或者使用 Git 命令
git status
```

---

## 📝 备注

本项目为模块化示例，AI模型/云服务接入需自行配置（如AI模型API对接、Env配置说明见各子模块README与注释）

---

## 👏 贡献

欢迎提交 Issue 和 Pull Request！

---

## 🌟 Star History

如果这个项目对你有帮助，请给个 Star ⭐！
