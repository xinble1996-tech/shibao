@echo off
chcp 65001 >nul
echo.
echo ================================================
echo   🔍 Git 推送检查工具
echo ================================================
echo.

REM 检查是否在正确的目录
if not exist "backend\" (
    echo ❌ 错误：请在 AIVideo1 目录下运行此脚本！
    echo.
    pause
    exit /b 1
)

echo ✅ 当前目录正确
echo.

REM 检查 Git 是否安装
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Git 未安装
    echo.
    echo 请选择安装方式：
    echo 1. 下载 Git：https://git-scm.com/download/win
    echo 2. 或使用 GitHub Desktop：https://desktop.github.com/
    echo.
    pause
    exit /b 1
)

echo ✅ Git 已安装
git --version
echo.

REM 检查是否初始化 Git
if not exist ".git\" (
    echo ⚠️  Git 仓库未初始化
    echo.
    set /p init="是否现在初始化？(y/n): "
    if /i "%init%"=="y" (
        echo.
        echo 正在初始化 Git 仓库...
        git init
        git branch -M main
        echo ✅ 初始化完成！
        echo.
    ) else (
        echo.
        echo 请先运行: git init
        pause
        exit /b 1
    )
) else (
    echo ✅ Git 仓库已初始化
    echo.
)

REM 检查 .gitignore
if not exist ".gitignore" (
    echo ❌ .gitignore 文件不存在
    echo.
    pause
    exit /b 1
)

echo ✅ .gitignore 文件存在
echo.

REM 检查文件状态
echo 📋 检查文件状态...
echo ================================================
git status
echo ================================================
echo.

REM 检查是否有 node_modules
if exist "frontend\node_modules\" (
    echo ⚠️  警告：检测到 node_modules 文件夹
    echo    这个文件夹很大，应该被 .gitignore 忽略
    echo.
    echo 检查 git status 输出，如果看到 node_modules，说明 .gitignore 未生效
    echo.
)

REM 检查是否有 .env 文件
if exist "frontend\.env" (
    echo ⚠️  警告：检测到 .env 文件
    echo    这个文件包含密钥，不应该上传到 Git
    echo    确保它在 .gitignore 中
    echo.
)

if exist "backend\.env" (
    echo ⚠️  警告：检测到 backend/.env 文件
    echo    这个文件包含密钥，不应该上传到 Git
    echo    确保它在 .gitignore 中
    echo.
)

REM 检查远程仓库
echo 检查远程仓库配置...
git remote -v >nul 2>nul
if %errorlevel% equ 0 (
    echo.
    echo 📡 远程仓库：
    git remote -v
    echo.
    echo ✅ 远程仓库已配置
) else (
    echo ⚠️  未配置远程仓库
    echo.
    echo 请先在 GitHub 创建仓库，然后运行：
    echo git remote add origin https://github.com/你的用户名/aivideo.git
    echo.
)

echo.
echo ================================================
echo   📊 检查完成
echo ================================================
echo.
echo 下一步操作：
echo.
echo 1. 如果看到需要上传的文件，运行：
echo    git add .
echo    git commit -m "Initial commit"
echo.
echo 2. 如果已经 commit，推送到 GitHub：
echo    git push -u origin main
echo.
echo 3. 或者使用 GitHub Desktop（更简单）：
echo    https://desktop.github.com/
echo.
echo 详细说明请查看：GIT_GUIDE.md
echo.
pause
