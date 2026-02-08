@echo off
echo ========================================
echo 政策搜索平台 - 后端启动脚本
echo ========================================
echo.

echo [1/4] 检查 Node.js 环境...
node -v >nul 2>&1
if errorlevel 1 (
    echo 错误：未检测到 Node.js，请先安装 Node.js
    echo 下载地址：https://nodejs.org/
    pause
    exit /b 1
)
echo Node.js 已安装
echo.

echo [2/4] 安装依赖包...
call npm install
if errorlevel 1 (
    echo 错误：依赖安装失败
    pause
    exit /b 1
)
echo.

echo [3/4] 初始化数据库...
call npm run init-db
if errorlevel 1 (
    echo 错误：数据库初始化失败
    pause
    exit /b 1
)
echo.

echo [4/4] 启动服务器...
echo.
echo ========================================
echo 服务器将在 http://localhost:3000 运行
echo 按 Ctrl+C 停止服务器
echo ========================================
echo.
call npm start
