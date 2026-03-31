# 🎯 Git 推送 - 快速参考

## ⚡ 最简单的方式

### 🥇 推荐：GitHub Desktop（无需命令行）

1. **下载安装**
   - 访问：https://desktop.github.com/
   - 下载并安装

2. **三步推送**
   ```
   步骤1: File → Add Local Repository → 选择 AIVideo1 文件夹
   步骤2: 如提示创建仓库，点击 "Create Repository"
   步骤3: 点击 "Publish repository" → 输入名称 → Publish
   ```

**✅ 完成！不需要任何命令！**

---

## 🔧 使用脚本（命令行）

### Windows 用户：

**方式1：检查配置**
```powershell
# 双击运行
check-git.bat
```
这会检查：
- ✅ Git 是否安装
- ✅ 是否初始化
- ✅ 哪些文件会被上传
- ✅ .gitignore 是否正确

**方式2：一键推送**
```powershell
# 双击运行
git-push.bat
```
这会自动：
- ✅ 初始化仓库
- ✅ 配置用户信息
- ✅ 添加远程仓库
- ✅ 推送到 GitHub

---

## 📝 手动命令（专业用户）

```powershell
# 1. 初始化
git init
git branch -M main

# 2. 配置用户
git config --global user.name "你的名字"
git config --global user.email "你的邮箱"

# 3. 添加文件
git add .

# 4. 提交
git commit -m "Initial commit"

# 5. 添加远程仓库
git remote add origin https://github.com/username/aivideo.git

# 6. 推送
git push -u origin main
```

---

## 🐛 常见问题

### Q: 提示 "git 不是命令"
**A:** Git 未安装
- 下载：https://git-scm.com/download/win
- 或使用 GitHub Desktop（不需要安装 Git）

### Q: node_modules 文件夹出现在 git status 中
**A:** .gitignore 未生效
```powershell
git rm -r --cached .
git add .
git commit -m "Fix: 更新 .gitignore"
```

### Q: 推送失败 "Permission denied"
**A:** 需要身份验证
1. 使用 GitHub Desktop（自动处理）
2. 或设置 Personal Access Token：
   - GitHub → Settings → Developer settings → Personal access tokens
   - 生成 token，勾选 "repo" 权限
   - 推送时使用 token 作为密码

### Q: 推送很慢
**A:** 检查是否有大文件
```powershell
# 查看大文件
git ls-files | xargs ls -lh | sort -k5 -hr | head -10

# 如果有不该上传的大文件，添加到 .gitignore
```

---

## ✅ 推送前检查清单

- [ ] Git 已安装（或使用 GitHub Desktop）
- [ ] 已在 GitHub 创建仓库
- [ ] 没有 node_modules 在要上传的文件中
- [ ] 没有 .env 文件在要上传的文件中
- [ ] .gitignore 文件存在

---

## 📚 详细文档

- 📖 **完整指南**：[GIT_GUIDE.md](./GIT_GUIDE.md)
- 🚀 **部署指南**：[DEPLOYMENT.md](./DEPLOYMENT.md)
- ⚡ **快速开始**：[QUICKSTART.md](./QUICKSTART.md)

---

## 🎯 推荐流程

```
1. 运行 check-git.bat 检查配置
   ↓
2. 运行 git-push.bat 一键推送
   ↓
3. 访问 GitHub 验证代码已上传
   ↓
4. 开始部署（查看 DEPLOYMENT.md）
```

---

**🎉 选择最适合你的方式，开始推送吧！**

- 🥇 **新手推荐**：GitHub Desktop
- 🔧 **快速推送**：git-push.bat
- 💻 **专业用户**：手动命令
