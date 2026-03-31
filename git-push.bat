@echo off
chcp 65001 >nul
echo.
echo ================================================
echo   🚀 Git 一键推送工具
echo ================================================
echo.

REM 检查目录
if not exist "backend\" (
    echo ❌ 错误：请在 AIVideo1 目录下运行此脚本！
    pause
    exit /b 1
)

REM 检查 Git
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Git 未安装！
    echo.
    echo 请先安装 Git 或使用 GitHub Desktop
    echo.
    echo 下载地址：
    echo Git: https://git-scm.com/download/win
    echo GitHub Desktop: https://desktop.github.com/
    echo.
    pause
    exit /b 1
)

echo ✅ 环境检查通过
echo.

REM 检查是否已初始化
if not exist ".git\" (
    echo 📦 初始化 Git 仓库...
    git init
    git branch -M main
    echo.
)

REM 检查 Git 配置
git config user.name >nul 2>nul
if %errorlevel% neq 0 (
    echo ⚙️  配置 Git 用户信息
    echo.
    set /p username="请输入您的名字: "
    set /p email="请输入您的邮箱: "
    git config --global user.name "%username%"
    git config --global user.email "%email%"
    echo.
    echo ✅ 配置完成！
    echo.
)

REM 检查远程仓库
git remote get-url origin >nul 2>nul
if %errorlevel% neq 0 (
    echo 📡 配置远程仓库
    echo.
    echo 请先在 GitHub 创建仓库：
    echo 1. 访问 https://github.com/new
    echo 2. Repository name: aivideo
    echo 3. 不要勾选 "Initialize this repository with a README"
    echo 4. 点击 "Create repository"
    echo.
    set /p repo_url="请输入仓库地址 (例如: https://github.com/username/aivideo.git): "
    
    if "%repo_url%"=="" (
        echo ❌ 仓库地址不能为空！
        pause
        exit /b 1
    )
    
    git remote add origin "%repo_url%"
    echo.
    echo ✅ 远程仓库已配置：%repo_url%
    echo.
)

echo 📋 检查文件状态...
echo.
git status
echo.

set /p confirm="确认要推送这些文件吗？(y/n): "
if /i not "%confirm%"=="y" (
    echo.
    echo ❌ 已取消推送
    pause
    exit /b 0
)

echo.
echo 📦 添加文件...
git add .

echo.
set /p message="请输入提交信息 (直接回车使用默认): "
if "%message%"=="" (
    set message=Initial commit: AI视频智能创作平台
)

echo.
echo 💾 提交更改...
git commit -m "%message%"

echo.
echo 🚀 推送到 GitHub...
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo ================================================
    echo   🎉 推送成功！
    echo ================================================
    echo.
    echo 您的代码已成功推送到 GitHub！
    echo.
    echo 📡 仓库地址：
    git remote get-url origin
    echo.
    echo 🎯 下一步：
    echo 1. 访问您的 GitHub 仓库查看代码
    echo 2. 开始部署到云端（查看 DEPLOYMENT.md）
    echo 3. 部署前端到 Vercel
    echo 4. 部署后端到 Render
    echo.
) else (
    echo.
    echo ================================================
    echo   ❌ 推送失败
    echo ================================================
    echo.
    echo 可能的原因：
    echo 1. 网络问题 - 检查网络连接
    echo 2. 权限问题 - 检查 GitHub 账号权限
    echo 3. 仓库地址错误 - 检查远程仓库地址
    echo 4. 需要身份验证 - 使用 Personal Access Token
    echo.
    echo 详细帮助请查看：GIT_GUIDE.md
    echo.
)

pause
