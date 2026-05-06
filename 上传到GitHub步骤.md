# 上传到 GitHub 的详细步骤

你的仓库地址：https://github.com/yuxinxin527/1.git

## 方法1：使用 GitHub 网页上传（最简单，推荐）

### 步骤：

1. **打开你的仓库**
   - 访问：https://github.com/yuxinxin527/1

2. **上传文件**
   - 点击页面上的 "Add file" 按钮
   - 选择 "Upload files"
   
3. **拖拽文件**
   - 把 deploy 文件夹里的这些文件全部拖到网页上：
     * index.html
     * styles-mobile.css
     * script.js
     * publish.html
     * publish-styles.css
     * publish-script.js
     * README.md
     * 部署指南.md
     * 文件清单.txt
   
4. **提交**
   - 在下方输入提交信息，比如："初始提交 - 校园搭子APP"
   - 点击 "Commit changes" 绿色按钮

5. **启用 GitHub Pages**
   - 进入仓库的 Settings（设置）
   - 左侧菜单找到 "Pages"
   - Source 选择 "main" 分支
   - 点击 Save
   - 等待1-2分钟

6. **获取公开链接**
   - 你的网站会发布在：https://yuxinxin527.github.io/1/
   - 分享这个链接，任何人都能访问！

---

## 方法2：使用 Git 命令（需要先安装 Git）

### 如果你想用命令行，需要先安装 Git：

**下载 Git：**
- 访问：https://git-scm.com/download/win
- 下载并安装

**安装后，在 deploy 文件夹打开命令行，执行：**

```bash
# 初始化仓库
git init

# 添加所有文件
git add .

# 提交
git commit -m "初始提交 - 校园搭子APP"

# 添加远程仓库
git remote add origin https://github.com/yuxinxin527/1.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

**然后启用 GitHub Pages：**
- 进入仓库 Settings → Pages
- Source 选择 "main" 分支
- 保存

---

## 方法3：使用 GitHub Desktop（图形界面）

1. **下载 GitHub Desktop**
   - 访问：https://desktop.github.com/
   - 下载并安装

2. **克隆仓库**
   - 打开 GitHub Desktop
   - File → Clone Repository
   - 输入：yuxinxin527/1
   - 选择保存位置

3. **复制文件**
   - 把 deploy 文件夹里的所有文件
   - 复制到克隆下来的文件夹

4. **提交并推送**
   - GitHub Desktop 会自动检测到变化
   - 输入提交信息
   - 点击 "Commit to main"
   - 点击 "Push origin"

5. **启用 GitHub Pages**
   - 进入仓库 Settings → Pages
   - Source 选择 "main" 分支

---

## ✅ 验证部署成功

上传并启用 GitHub Pages 后：

1. 访问：https://yuxinxin527.github.io/1/
2. 应该能看到校园搭子的主页
3. 点击"快速找搭子"能跳转到发布页
4. 在手机上打开也能正常显示

---

## 📱 分享链接

部署成功后，你可以分享这个链接：

**主页：** https://yuxinxin527.github.io/1/

**发布页：** https://yuxinxin527.github.io/1/publish.html

任何人打开这个链接都能访问你的校园搭子APP！

---

## ⚠️ 注意事项

1. **首次部署需要等待**
   - GitHub Pages 首次部署需要1-5分钟
   - 如果打不开，等几分钟再试

2. **文件名不要改**
   - 保持 index.html 作为主页
   - 其他文件名也不要改

3. **更新代码**
   - 如果要更新，重复上传步骤即可
   - GitHub Pages 会自动重新部署

---

## 🆘 遇到问题？

### 404 错误
- 检查 GitHub Pages 是否已启用
- 确认分支选择的是 "main"
- 等待几分钟让部署完成

### 样式显示不正常
- 确认所有 CSS 文件都上传了
- 检查文件名是否正确（区分大小写）

### 功能不工作
- 确认所有 JS 文件都上传了
- 打开浏览器开发者工具（F12）查看错误

---

**推荐使用方法1（网页上传），最简单快捷！**
