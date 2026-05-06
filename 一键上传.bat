@echo off
chcp 65001 >nul
echo ========================================
echo 校园搭子 APP - 上传到 GitHub
echo ========================================
echo.

REM 检查是否安装了 Git
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo [错误] 未检测到 Git
    echo.
    echo 请先安装 Git:
    echo 1. 访问 https://git-scm.com/download/win
    echo 2. 下载并安装
    echo 3. 重启命令行后再运行此脚本
    echo.
    pause
    exit /b 1
)

echo [1/6] 初始化 Git 仓库...
git init
if %errorlevel% neq 0 (
    echo [错误] Git 初始化失败
    pause
    exit /b 1
)

echo [2/6] 添加所有文件...
git add .
if %errorlevel% neq 0 (
    echo [错误] 添加文件失败
    pause
    exit /b 1
)

echo [3/6] 创建提交...
git commit -m "初始提交 - 校园搭子APP"
if %errorlevel% neq 0 (
    echo [错误] 提交失败
    pause
    exit /b 1
)

echo [4/6] 添加远程仓库...
git remote add origin https://github.com/yuxinxin527/1.git
if %errorlevel% neq 0 (
    echo [提示] 远程仓库可能已存在，继续...
    git remote set-url origin https://github.com/yuxinxin527/1.git
)

echo [5/6] 设置主分支...
git branch -M main

echo [6/6] 推送到 GitHub...
echo.
echo 注意：如果是第一次推送，可能需要登录 GitHub
echo.
git push -u origin main
if %errorlevel% neq 0 (
    echo.
    echo [错误] 推送失败
    echo.
    echo 可能的原因：
    echo 1. 需要 GitHub 登录认证
    echo 2. 仓库已有内容（需要先 pull）
    echo 3. 网络连接问题
    echo.
    echo 建议：使用网页上传方式（见"上传到GitHub步骤.md"）
    pause
    exit /b 1
)

echo.
echo ========================================
echo ✅ 上传成功！
echo ========================================
echo.
echo 接下来的步骤：
echo 1. 访问 https://github.com/yuxinxin527/1
echo 2. 进入 Settings - Pages
echo 3. Source 选择 "main" 分支
echo 4. 点击 Save
echo 5. 等待1-2分钟
echo 6. 访问 https://yuxinxin527.github.io/1/
echo.
echo 🎉 你的校园搭子APP就可以公开访问了！
echo.
pause
