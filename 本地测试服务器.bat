@echo off
chcp 65001 >nul
echo ========================================
echo    技能五子棋 - 本地测试服务器
echo ========================================
echo.

echo 正在启动本地服务器...
echo.
echo 服务器地址：http://localhost:8000
echo.
echo 在同一WiFi下的其他设备也可以访问！
echo 请查看下面的IP地址，在其他设备浏览器输入：
echo http://你的IP地址:8000
echo.

ipconfig | findstr /C:"IPv4"

echo.
echo 按 Ctrl+C 可以停止服务器
echo ========================================
echo.

REM 尝试使用 Python
python --version >nul 2>&1
if %errorlevel% equ 0 (
    echo 使用 Python 启动服务器...
    python -m http.server 8000
    goto :end
)

REM 尝试使用 Node.js
node --version >nul 2>&1
if %errorlevel% equ 0 (
    echo 使用 Node.js 启动服务器...
    echo 正在安装 http-server...
    npm install -g http-server
    http-server -p 8000
    goto :end
)

REM 两个都没有
echo ❌ 错误：未找到 Python 或 Node.js
echo.
echo 请安装以下任一工具：
echo - Python: https://www.python.org/downloads/
echo - Node.js: https://nodejs.org/
echo.
pause
exit /b 1

:end
pause

