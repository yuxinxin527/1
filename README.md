# 校园搭子 APP - 部署包

## 📦 文件清单

本文件夹包含完整的可部署文件：

### 主页文件
- `index.html` - 主页HTML
- `styles-mobile.css` - 主页样式
- `script.js` - 主页交互逻辑

### 发布页文件
- `publish.html` - 发布找搭子页面
- `publish-styles.css` - 发布页样式
- `publish-script.js` - 发布页交互逻辑

## 🚀 部署方式

### 方式1：静态网站托管平台

#### Vercel
1. 访问 [vercel.com](https://vercel.com)
2. 注册/登录账号
3. 点击 "New Project"
4. 上传此文件夹或连接 Git 仓库
5. 部署完成，获得公共链接

#### Netlify
1. 访问 [netlify.com](https://netlify.com)
2. 注册/登录账号
3. 拖拽此文件夹到 Netlify Drop
4. 部署完成，获得公共链接

#### GitHub Pages
1. 创建 GitHub 仓库
2. 上传此文件夹所有文件
3. 在仓库设置中启用 GitHub Pages
4. 选择主分支作为源
5. 获得公共链接：`https://用户名.github.io/仓库名/`

### 方式2：云服务器

#### 使用 Nginx
```bash
# 1. 上传文件到服务器
scp -r deploy/* user@server:/var/www/html/

# 2. 配置 Nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/html;
    index index.html;
    
    location / {
        try_files $uri $uri/ =404;
    }
}

# 3. 重启 Nginx
sudo systemctl restart nginx
```

### 方式3：本地测试

#### 使用 Python
```bash
# Python 3
python -m http.server 8000

# 访问 http://localhost:8000
```

#### 使用 Node.js
```bash
# 安装 http-server
npm install -g http-server

# 启动服务
http-server -p 8000

# 访问 http://localhost:8000
```

#### 使用 VS Code
1. 安装 "Live Server" 插件
2. 右键 `index.html`
3. 选择 "Open with Live Server"

## 📱 访问说明

### 主页
- 访问 `index.html` 或根路径
- 查看搭子推荐、活动广场、消息列表等

### 发布页
- 点击主页的"快速找搭子"按钮
- 或直接访问 `publish.html`

## ✨ 功能特性

### 主页功能
- 🎓 学校认证状态
- 🤖 AI智能推荐
- 📚 5种搭子类型（学习、运动、吃饭、拍照、娱乐）
- 💬 消息中心
- 🎯 活动广场
- 👥 QQ好友集成

### 发布页功能
- 📝 需求描述（200字限制）
- ✨ AI快速填写模板
- 🛡️ AI安全检查
- 🎯 AI匹配预测
- ⏰ 时间选择（快捷/自定义）
- 📍 地点选择（常用/自定义）
- 👁️ 发布预览

## 🎨 设计特点

- **移动端优先**：完美适配手机屏幕
- **响应式设计**：PC端显示为居中手机框架
- **渐变主题**：紫色渐变 (#667eea → #764ba2)
- **AI强化**：AI功能贯穿整个应用
- **安全区域**：支持刘海屏适配

## 🔧 技术栈

- **HTML5**：语义化标签
- **CSS3**：Flexbox、Grid、渐变、动画
- **JavaScript**：原生 ES6+
- **存储**：LocalStorage 本地缓存
- **字体**：PingFang SC、系统字体

## 📊 浏览器兼容性

- ✅ Chrome 90+
- ✅ Safari 14+
- ✅ Firefox 88+
- ✅ Edge 90+
- ✅ iOS Safari 14+
- ✅ Android Chrome 90+

## 🔒 注意事项

1. **纯前端应用**：所有数据为模拟数据，无后端服务
2. **数据持久化**：使用 LocalStorage，清除浏览器数据会丢失
3. **AI功能**：为前端模拟，实际部署需接入真实AI服务
4. **QQ集成**：为UI展示，实际需接入QQ开放平台
5. **学校认证**：需接入真实的学校认证系统

## 📞 联系方式

如有问题或建议，欢迎反馈！

---

**版本**：v1.0  
**更新时间**：2026-05-06  
**许可证**：MIT
