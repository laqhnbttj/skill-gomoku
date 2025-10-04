@echo off
chcp 65001 >nul
echo ========================================
echo    技能五子棋 - GitHub 快速部署脚本
echo ========================================
echo.

echo [1/5] 初始化 Git 仓库...
git init
if %errorlevel% neq 0 (
    echo 错误：Git 未安装或初始化失败
    echo 请先安装 Git: https://git-scm.com/
    pause
    exit /b 1
)

echo.
echo [2/5] 添加所有文件...
git add .

echo.
echo [3/5] 提交更改...
git commit -m "Initial commit: 技能五子棋游戏"

echo.
echo [4/5] 设置主分支...
git branch -M main

echo.
echo ========================================
echo 接下来需要你的 GitHub 仓库地址！
echo.
echo 请按照以下步骤操作：
echo 1. 访问 https://github.com/new
echo 2. 创建一个新仓库（例如：skill-gomoku）
echo 3. 复制仓库地址（例如：https://github.com/你的用户名/skill-gomoku.git）
echo ========================================
echo.
set /p REPO_URL="请粘贴你的 GitHub 仓库地址: "

echo.
echo [5/5] 推送到 GitHub...
git remote add origin %REPO_URL%
git push -u origin main

echo.
echo ========================================
echo ✅ 部署完成！
echo.
echo 下一步：
echo 1. 访问你的 GitHub 仓库
echo 2. 点击 Settings → Pages
echo 3. Source 选择 "main" 分支
echo 4. 保存后等待1-2分钟
echo 5. 你会得到一个网址，分享给朋友！
echo ========================================
pause

