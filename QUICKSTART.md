# 🚀 一键部署指南

## 最快速的部署方式（5分钟搞定）

### 方式一：使用一键部署按钮

#### 1. 部署后端到 Render

点击下方按钮一键部署：

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)

或手动部署：
1. 访问 https://render.com
2. 点击 "New +" → "Web Service"
3. 连接 GitHub 仓库
4. 选择 `backend` 目录
5. 点击 "Deploy"

**部署完成后，复制后端地址，例如：**
```
https://aivideo-backend.onrender.com
```

#### 2. 部署前端到 Vercel

点击下方按钮一键部署：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

或手动部署：
1. 访问 https://vercel.com
2. 点击 "Add New" → "Project"
3. 导入 GitHub 仓库
4. 选择 `frontend` 目录
5. 添加环境变量：
   ```
   VITE_API_URL = https://aivideo-backend.onrender.com
   ```
6. 点击 "Deploy"

**🎉 完成！你的应用已上线！**

---

### 方式二：使用命令行脚本

#### Windows 用户：
```bash
# 在项目根目录右键打开终端，运行：
deploy.bat
```

#### Mac/Linux 用户：
```bash
# 在项目根目录打开终端，运行：
chmod +x deploy.sh
./deploy.sh
```

按照提示选择部署方式即可。

---

### 方式三：Railway 一站式部署

1. **连接 GitHub**
   - 访问 https://railway.app
   - 使用 GitHub 登录

2. **一键导入**
   - 点击 "New Project"
   - 选择 "Deploy from GitHub repo"
   - Railway 会自动识别前后端并部署

3. **配置环境变量**
   - 前端添加：`VITE_API_URL=<后端地址>`
   - 完成！

---

## 部署后的配置

### 获取公开访问地址

**Vercel：**
- 前端地址：`https://your-app.vercel.app`
- 可以配置自定义域名

**Render：**
- 后端地址：`https://your-backend.onrender.com`
- 免费版有冷启动，首次访问需等待30秒

**Railway：**
- 自动生成域名，可以自定义

### 绑定自定义域名

#### Vercel 域名配置：
1. 进入项目 → Settings → Domains
2. 添加域名：`www.yourdomain.com`
3. 按提示配置 DNS：
   ```
   类型: CNAME
   名称: www
   值: cname.vercel-dns.com
   ```

#### Render 域名配置：
1. 进入服务 → Settings → Custom Domain
2. 添加域名：`api.yourdomain.com`
3. 配置 DNS：
   ```
   类型: CNAME
   名称: api
   值: <render提供的地址>
   ```

---

## 常见问题

### ❓ 部署后前端打开空白页
**解决方案：**
1. 检查浏览器控制台是否有错误
2. 确认环境变量 `VITE_API_URL` 配置正确
3. 在 Vercel 重新部署

### ❓ API 请求失败（CORS 错误）
**解决方案：**
已在 `backend/main.py` 中配置 CORS，如果还有问题：
1. 检查后端是否正常运行
2. 确认后端地址拼写正确
3. 查看后端日志

### ❓ Render 免费版太慢
**原因：**
免费版闲置15分钟后会休眠，首次访问需要30秒唤醒

**解决方案：**
- 升级到付费版（$7/月）
- 或使用 Railway（$5/月）
- 或使用 Cron 定时访问保持唤醒

### ❓ 如何更新代码
```bash
# 1. 修改代码后提交
git add .
git commit -m "更新功能"
git push

# 2. Vercel 和 Render 会自动重新部署
# 3. 等待几分钟即可生效
```

### ❓ 如何查看日志
**Vercel：**
- 项目 → Deployments → 点击部署 → Function Logs

**Render：**
- 服务 → Logs → 实时日志

**Railway：**
- 项目 → 点击服务 → Deployments → View Logs

---

## 性能优化建议

### 1. 启用 CDN 加速
- Vercel 和 Netlify 默认全球 CDN
- Render 可以配置 Cloudflare CDN

### 2. 配置缓存
前端静态资源已配置缓存（在 nginx.conf 中）

### 3. 压缩资源
- Vite 构建时自动压缩
- Nginx 配置了 Gzip 压缩

### 4. 图片优化
- 使用 WebP 格式
- 配置图片懒加载
- 使用 CDN 托管图片

---

## 下一步

✅ **部署完成后，建议配置：**
1. 自定义域名
2. HTTPS 证书（平台自动提供）
3. 环境变量管理
4. 监控和日志
5. 备份策略

✅ **推广你的应用：**
1. 分享到社交媒体
2. 添加到产品目录（Product Hunt等）
3. SEO 优化
4. 用户反馈收集

---

**🎉 恭喜！你的 AI 视频应用已经上线！**

**访问地址：**
- 前端：`https://your-app.vercel.app`
- API：`https://your-backend.onrender.com`

**有问题？** 查看完整文档 [DEPLOYMENT.md](./DEPLOYMENT.md)
