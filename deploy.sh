#!/bin/bash

echo "🚀 AIVideo 快速部署脚本"
echo "========================"
echo ""

# 检查是否安装了必要的工具
command -v git >/dev/null 2>&1 || { echo "❌ 请先安装 Git"; exit 1; }
command -v node >/dev/null 2>&1 || { echo "❌ 请先安装 Node.js"; exit 1; }
command -v python3 >/dev/null 2>&1 || { echo "❌ 请先安装 Python 3"; exit 1; }

echo "✅ 环境检查通过"
echo ""

# 选择部署方式
echo "请选择部署方式："
echo "1) Vercel + Render (推荐，免费)"
echo "2) Railway (一站式，$5/月)"
echo "3) 本地测试运行"
read -p "请输入选项 (1-3): " choice

case $choice in
  1)
    echo ""
    echo "📦 准备部署到 Vercel + Render..."
    echo ""
    echo "步骤 1: 将代码推送到 GitHub"
    echo "----------------------------------------"
    read -p "请输入您的 GitHub 仓库地址 (例: https://github.com/username/aivideo.git): " repo_url
    
    if [ -z "$repo_url" ]; then
      echo "❌ 仓库地址不能为空"
      exit 1
    fi
    
    git init
    git add .
    git commit -m "Initial commit - AIVideo Project"
    git remote add origin "$repo_url"
    git push -u origin main
    
    echo ""
    echo "✅ 代码已推送到 GitHub"
    echo ""
    echo "步骤 2: 部署后端到 Render"
    echo "----------------------------------------"
    echo "1. 访问 https://render.com"
    echo "2. 使用 GitHub 登录"
    echo "3. 创建新的 Web Service"
    echo "4. 选择您的仓库"
    echo "5. 配置："
    echo "   - Root Directory: backend"
    echo "   - Build Command: pip install -r requirements.txt"
    echo "   - Start Command: uvicorn main:app --host 0.0.0.0 --port \$PORT"
    echo ""
    read -p "部署完成后，请输入后端地址 (例: https://aivideo-backend.onrender.com): " backend_url
    
    if [ -z "$backend_url" ]; then
      echo "❌ 后端地址不能为空"
      exit 1
    fi
    
    echo ""
    echo "步骤 3: 部署前端到 Vercel"
    echo "----------------------------------------"
    echo "1. 访问 https://vercel.com"
    echo "2. 使用 GitHub 登录"
    echo "3. 导入您的项目"
    echo "4. 配置："
    echo "   - Root Directory: frontend"
    echo "   - Framework: Vite"
    echo "   - Build Command: npm run build"
    echo "   - Output Directory: dist"
    echo "5. 添加环境变量："
    echo "   - VITE_API_URL = $backend_url"
    echo ""
    echo "🎉 部署完成！"
    ;;
    
  2)
    echo ""
    echo "📦 准备部署到 Railway..."
    echo ""
    echo "步骤 1: 将代码推送到 GitHub"
    echo "----------------------------------------"
    read -p "请输入您的 GitHub 仓库地址: " repo_url
    
    if [ -z "$repo_url" ]; then
      echo "❌ 仓库地址不能为空"
      exit 1
    fi
    
    git init
    git add .
    git commit -m "Initial commit - AIVideo Project"
    git remote add origin "$repo_url"
    git push -u origin main
    
    echo ""
    echo "✅ 代码已推送到 GitHub"
    echo ""
    echo "步骤 2: 在 Railway 部署"
    echo "----------------------------------------"
    echo "1. 访问 https://railway.app"
    echo "2. 使用 GitHub 登录"
    echo "3. 创建新项目并选择您的仓库"
    echo "4. Railway 会自动检测并部署"
    echo ""
    echo "详细步骤请查看 DEPLOYMENT.md"
    ;;
    
  3)
    echo ""
    echo "🧪 启动本地测试环境..."
    echo ""
    
    # 启动后端
    echo "启动后端服务..."
    cd backend
    pip3 install -r requirements.txt
    uvicorn main:app --reload --host 0.0.0.0 --port 8000 &
    BACKEND_PID=$!
    cd ..
    
    # 等待后端启动
    sleep 3
    
    # 启动前端
    echo "启动前端服务..."
    cd frontend
    npm install
    VITE_API_URL=http://localhost:8000 npm run dev &
    FRONTEND_PID=$!
    cd ..
    
    echo ""
    echo "✅ 本地服务已启动！"
    echo ""
    echo "前端地址: http://localhost:5173"
    echo "后端地址: http://localhost:8000"
    echo ""
    echo "按 Ctrl+C 停止服务"
    
    # 等待用户中断
    trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT
    wait
    ;;
    
  *)
    echo "❌ 无效的选项"
    exit 1
    ;;
esac

echo ""
echo "📖 更多部署选项请查看 DEPLOYMENT.md"
echo "🎉 祝您使用愉快！"
