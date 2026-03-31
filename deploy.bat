@echo off
chcp 65001 >nul
echo 🚀 AIVideo 快速部署脚本 (Windows)
echo ========================
echo.

REM 检查必要工具
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ 请先安装 Git
    pause
    exit /b 1
)

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ 请先安装 Node.js
    pause
    exit /b 1
)

where python >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ 请先安装 Python 3
    pause
    exit /b 1
)

echo ✅ 环境检查通过
echo.

echo 请选择部署方式：
echo 1) Vercel + Render (推荐，免费)
echo 2) Railway (一站式，$5/月)
echo 3) 本地测试运行
set /p choice="请输入选项 (1-3): "

if "%choice%"=="1" goto vercel_render
if "%choice%"=="2" goto railway
if "%choice%"=="3" goto local
goto invalid

:vercel_render
echo.
echo 📦 准备部署到 Vercel + Render...
echo.
echo 步骤 1: 将代码推送到 GitHub
echo ----------------------------------------
set /p repo_url="请输入您的 GitHub 仓库地址: "

if "%repo_url%"=="" (
    echo ❌ 仓库地址不能为空
    pause
    exit /b 1
)

git init
git add .
git commit -m "Initial commit - AIVideo Project"
git remote add origin "%repo_url%"
git push -u origin main

echo.
echo ✅ 代码已推送到 GitHub
echo.
echo 步骤 2: 部署后端到 Render
echo ----------------------------------------
echo 1. 访问 https://render.com
echo 2. 使用 GitHub 登录
echo 3. 创建新的 Web Service
echo 4. 选择您的仓库
echo 5. 配置：
echo    - Root Directory: backend
echo    - Build Command: pip install -r requirements.txt
echo    - Start Command: uvicorn main:app --host 0.0.0.0 --port $PORT
echo.
set /p backend_url="部署完成后，请输入后端地址: "

if "%backend_url%"=="" (
    echo ❌ 后端地址不能为空
    pause
    exit /b 1
)

echo.
echo 步骤 3: 部署前端到 Vercel
echo ----------------------------------------
echo 1. 访问 https://vercel.com
echo 2. 使用 GitHub 登录
echo 3. 导入您的项目
echo 4. 配置：
echo    - Root Directory: frontend
echo    - Framework: Vite
echo    - Build Command: npm run build
echo    - Output Directory: dist
echo 5. 添加环境变量：
echo    - VITE_API_URL = %backend_url%
echo.
echo 🎉 部署完成！
goto end

:railway
echo.
echo 📦 准备部署到 Railway...
echo.
echo 详细步骤请查看 DEPLOYMENT.md
goto end

:local
echo.
echo 🧪 启动本地测试环境...
echo.

REM 启动后端
echo 启动后端服务...
cd backend
start cmd /k "pip install -r requirements.txt && uvicorn main:app --reload --host 0.0.0.0 --port 8000"
cd ..

REM 等待后端启动
timeout /t 3 >nul

REM 启动前端
echo 启动前端服务...
cd frontend
start cmd /k "npm install && set VITE_API_URL=http://localhost:8000 && npm run dev"
cd ..

echo.
echo ✅ 本地服务已启动！
echo.
echo 前端地址: http://localhost:5173
echo 后端地址: http://localhost:8000
echo.
goto end

:invalid
echo ❌ 无效的选项
pause
exit /b 1

:end
echo.
echo 📖 更多部署选项请查看 DEPLOYMENT.md
echo 🎉 祝您使用愉快！
echo.
pause
