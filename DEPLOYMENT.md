# 🚀 AIVideo 云端部署指南

本文档提供多种云端部署方案，让您的应用获得公开访问地址。

---

## 📋 部署前准备

### 1. 代码托管到 GitHub

```bash
# 在项目根目录执行
cd AIVideo1
git init
git add .
git commit -m "Initial commit"

# 在 GitHub 创建新仓库后执行
git remote add origin https://github.com/你的用户名/aivideo.git
git push -u origin main
```

---

## 🌟 方案一：Vercel + Render（推荐，完全免费）

### **优点**
- ✅ 完全免费
- ✅ 自动 HTTPS
- ✅ 全球 CDN 加速
- ✅ 自动部署（Git push 即部署）
- ✅ 配置简单

### **步骤 1：部署后端到 Render**

1. **注册账号**
   - 访问 https://render.com
   - 使用 GitHub 账号登录

2. **创建 Web Service**
   - 点击 "New +" → "Web Service"
   - 选择你的 GitHub 仓库
   - 配置如下：
     ```
     Name: aivideo-backend
     Region: Oregon (US West) 或就近选择
     Branch: main
     Root Directory: backend
     Runtime: Python 3
     Build Command: pip install -r requirements.txt
     Start Command: uvicorn main:app --host 0.0.0.0 --port $PORT
     ```

3. **等待部署完成**
   - 部署成功后，你会获得一个地址，例如：
     ```
     https://aivideo-backend.onrender.com
     ```
   - 复制这个地址，后面会用到

4. **测试后端**
   - 访问 `https://aivideo-backend.onrender.com`
   - 应该看到：`{"msg": "AIVideo 视爆AI 后端服务启动成功！"}`

### **步骤 2：部署前端到 Vercel**

1. **注册账号**
   - 访问 https://vercel.com
   - 使用 GitHub 账号登录

2. **导入项目**
   - 点击 "Add New" → "Project"
   - 选择你的 GitHub 仓库
   - 配置如下：
     ```
     Framework Preset: Vite
     Root Directory: frontend
     Build Command: npm run build
     Output Directory: dist
     ```

3. **配置环境变量**
   - 在 "Environment Variables" 中添加：
     ```
     Name: VITE_API_URL
     Value: https://aivideo-backend.onrender.com
     ```
   - 注意：这是你在步骤1中获得的后端地址

4. **部署**
   - 点击 "Deploy"
   - 等待部署完成（约1-2分钟）
   - 你会获得一个地址，例如：
     ```
     https://aivideo.vercel.app
     ```

5. **访问应用**
   - 打开浏览器访问你的 Vercel 地址
   - 🎉 恭喜！你的应用已经上线了！

### **步骤 3：配置自定义域名（可选）**

**Vercel 自定义域名：**
1. 进入项目设置 → Domains
2. 添加你的域名（例如：aivideo.yourdomain.com）
3. 按照提示配置 DNS 记录

**Render 自定义域名：**
1. 进入服务设置 → Custom Domain
2. 添加你的域名
3. 配置 DNS CNAME 记录

---

## 🐳 方案二：Railway（一站式部署，推荐）

### **优点**
- ✅ 前后端可以在一个平台管理
- ✅ 有免费额度（$5/月）
- ✅ 自动 HTTPS
- ✅ 配置超级简单

### **步骤：**

1. **注册账号**
   - 访问 https://railway.app
   - 使用 GitHub 账号登录

2. **创建新项目**
   - 点击 "New Project"
   - 选择 "Deploy from GitHub repo"
   - 选择你的仓库

3. **部署后端**
   - Railway 会自动检测到 Python 项目
   - 配置：
     ```
     Root Directory: backend
     Start Command: uvicorn main:app --host 0.0.0.0 --port $PORT
     ```
   - 点击部署，获得后端地址

4. **部署前端**
   - 在同一项目中，点击 "New Service"
   - 选择同一个 GitHub 仓库
   - 配置：
     ```
     Root Directory: frontend
     Build Command: npm run build
     Start Command: npm run preview -- --port $PORT --host 0.0.0.0
     ```
   - 添加环境变量：
     ```
     VITE_API_URL=<你的后端地址>
     ```

5. **生成公开域名**
   - 在每个服务中，点击 Settings → Generate Domain
   - 获得公开访问地址

---

## ☁️ 方案三：阿里云/腾讯云（国内访问快）

### **使用阿里云 ECS + 宝塔面板**

1. **购买服务器**
   - 最低配置：1核2G，带宽1M
   - 系统：CentOS 7.6 或 Ubuntu 20.04

2. **安装宝塔面板**
   ```bash
   # CentOS
   yum install -y wget && wget -O install.sh http://download.bt.cn/install/install_6.0.sh && sh install.sh
   
   # Ubuntu
   wget -O install.sh http://download.bt.cn/install/install-ubuntu_6.0.sh && sudo bash install.sh
   ```

3. **配置环境**
   - 登录宝塔面板
   - 安装 Nginx、Python 3.9、Node.js 16+

4. **部署后端**
   ```bash
   cd /www/wwwroot
   git clone https://github.com/你的用户名/aivideo.git
   cd aivideo/backend
   pip3 install -r requirements.txt
   
   # 使用 supervisor 守护进程
   uvicorn main:app --host 0.0.0.0 --port 8000
   ```

5. **部署前端**
   ```bash
   cd /www/wwwroot/aivideo/frontend
   npm install
   npm run build
   
   # 在宝塔面板创建网站，指向 dist 目录
   ```

6. **配置 Nginx 反向代理**
   - 前端：指向 `frontend/dist`
   - 后端：反向代理到 `http://127.0.0.1:8000`

---

## 🌐 方案四：Docker + 云服务器（最灵活）

### **创建 Docker 配置**

**后端 Dockerfile：**
```dockerfile
# AIVideo1/backend/Dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

**前端 Dockerfile：**
```dockerfile
# AIVideo1/frontend/Dockerfile
FROM node:18-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

**docker-compose.yml：**
```yaml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    environment:
      - ENV=production
    restart: always

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    environment:
      - VITE_API_URL=http://your-server-ip:8000
    depends_on:
      - backend
    restart: always
```

**部署到服务器：**
```bash
# 1. 安装 Docker 和 Docker Compose
curl -fsSL https://get.docker.com | sh
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# 2. 克隆代码
git clone https://github.com/你的用户名/aivideo.git
cd aivideo

# 3. 启动服务
docker-compose up -d

# 4. 查看状态
docker-compose ps
docker-compose logs -f
```

---

## 📱 方案五：Netlify（纯前端部署）

如果暂时不需要后端功能，可以先部署前端：

1. **注册 Netlify**
   - 访问 https://netlify.com
   - GitHub 登录

2. **导入项目**
   - New site from Git
   - 选择仓库
   - 配置：
     ```
     Base directory: frontend
     Build command: npm run build
     Publish directory: frontend/dist
     ```

3. **部署**
   - 点击 Deploy
   - 获得地址：`https://your-app.netlify.app`

---

## 🔧 常见问题

### 1. **跨域问题**
确保后端已添加 CORS 支持（已在 main.py 中配置）

### 2. **环境变量不生效**
- Vite 项目的环境变量必须以 `VITE_` 开头
- 修改环境变量后需要重新构建

### 3. **Render 免费版冷启动**
- 免费版闲置 15 分钟后会休眠
- 首次访问需要等待 30 秒左右唤醒
- 解决方案：升级付费版或使用其他平台

### 4. **构建失败**
```bash
# 检查 Node 版本
node -v  # 应该 >= 16

# 检查 Python 版本
python --version  # 应该 >= 3.9

# 清除缓存重新安装
rm -rf node_modules package-lock.json
npm install
```

### 5. **API 请求失败**
- 检查环境变量 `VITE_API_URL` 是否正确
- 检查后端是否正常运行
- 打开浏览器控制台查看错误信息

---

## 🎯 推荐方案总结

| 方案 | 难度 | 费用 | 速度 | 推荐指数 |
|------|------|------|------|----------|
| Vercel + Render | ⭐ | 免费 | 快 | ⭐⭐⭐⭐⭐ |
| Railway | ⭐⭐ | $5/月 | 快 | ⭐⭐⭐⭐ |
| 阿里云/腾讯云 | ⭐⭐⭐ | ~¥100/月 | 国内最快 | ⭐⭐⭐⭐ |
| Docker | ⭐⭐⭐⭐ | 服务器费用 | 取决于服务器 | ⭐⭐⭐ |
| Netlify | ⭐ | 免费 | 快 | ⭐⭐⭐ (仅前端) |

**新手推荐：** Vercel + Render（完全免费，5分钟搞定）

**国内用户：** 阿里云 + 宝塔面板（访问速度快，但需要备案）

**专业用户：** Railway 或 Docker（更灵活，易于管理）

---

## 📞 需要帮助？

如果部署过程中遇到问题：
1. 检查控制台错误信息
2. 查看服务日志
3. 确认环境变量配置正确
4. 验证 API 地址可访问

祝您部署顺利！🎉
