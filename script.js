// 页面切换函数
function showPage(pageId) {
    // 隐藏所有页面
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // 显示目标页面
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        // 滚动到顶部
        document.querySelector('.main-content').scrollTop = 0;
    }
}

// 更新底部导航栏激活状态
function updateNavActive(index) {
    document.querySelectorAll('.nav-item').forEach((item, i) => {
        if (i === index) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// 显示首页
function showHomePage() {
    showPage('homePage');
    updateNavActive(0);
}

// 显示发布匹配页面
function showMatchPage() {
    showPage('matchPage');
}

// 显示活动广场页面
function showActivitiesPage() {
    showPage('activitiesPage');
    updateNavActive(1);
}

// 显示消息列表页面
function showMessagesPage() {
    showPage('messagesPage');
    updateNavActive(2);
}

// 显示个人中心页面
function showProfilePage() {
    showPage('profilePage');
    updateNavActive(3);
}

// 显示AI洞察页面
function showAIInsights() {
    toggleAIChat();
}

// 切换AI聊天助手
function toggleAIChat() {
    const modal = document.getElementById('aiAssistantModal');
    modal.classList.add('active');
}

// 关闭AI助手
function closeAIAssistant() {
    const modal = document.getElementById('aiAssistantModal');
    modal.classList.remove('active');
}

// 发送AI消息
function sendAIMessage() {
    const input = document.getElementById('aiInput');
    const message = input.value.trim();
    if (!message) return;
    
    addAIMessage(message, 'user');
    input.value = '';
    
    // 模拟AI回复
    setTimeout(() => {
        const response = getAIResponse(message);
        addAIMessage(response, 'bot');
    }, 1000);
}

// 添加AI消息
function addAIMessage(content, type) {
    const container = document.getElementById('aiMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `ai-message ${type}`;
    
    const avatar = type === 'user' ? '👤' : '🤖';
    messageDiv.innerHTML = `
        <span class="ai-avatar">${avatar}</span>
        <div class="ai-bubble"><p>${content}</p></div>
    `;
    
    container.appendChild(messageDiv);
    container.scrollTop = container.scrollHeight;
}

// 获取AI回复
function getAIResponse(message) {
    const responses = {
        '如何提高匹配率？': '提高匹配率的小技巧：\n1. 完善个人资料，上传真实照片\n2. 添加更多兴趣标签\n3. 保持发布内容详细具体\n4. 及时回复消息\n5. 保持良好的信用分',
        '推荐一些学习搭子': '根据你的信息，为你推荐：\n📚 李同学 - 计算机专业大三，图书馆学习\n📚 王同学 - 经济学大二，约饭学习\n📚 张同学 - 法学大四，期末复习\n\n点击搭子卡片查看详情并联系！',
        '校园认证有什么好处？': '校园认证的好处：\n✓ 仅匹配本校学生，更安全\n✓ 信用分更高，更容易找到搭子\n✓ 解锁更多功能\n✓ 专属认证标识'
    };
    
    for (const [key, value] of Object.entries(responses)) {
        if (message.includes(key)) return value;
    }
    
    return '感谢你的提问！我会努力学习帮助你。有什么关于找搭子的问题都可以问我哦 😊';
}

// 快速提问
function askAI(question) {
    document.getElementById('aiInput').value = question;
    sendAIMessage();
}

// 刷新AI推荐
function refreshRecommendations() {
    const btn = event.target.closest('.ai-refresh-btn');
    btn.disabled = true;
    btn.innerHTML = '🤖 AI重新分析中...';
    
    setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = '<span class="refresh-icon">🔄</span><span>AI重新推荐</span>';
        toggleAIChat();
        setTimeout(() => {
            addAIMessage('已为你重新分析并推荐3位新搭子！平均匹配度提升到90%以上 🎉', 'bot');
        }, 500);
    }, 1500);
}

// 搭子详情数据
const buddyData = {
    1: {
        avatar: '👨‍🎓',
        name: '李同学',
        school: '清华大学',
        tags: ['计算机', '大三', '学习'],
        desc: '找人一起去图书馆学习，准备期末考试。希望能找到认真学习的伙伴，互相督促进步。',
        location: '图书馆三楼',
        time: '今天下午 14:00-18:00',
        matchScore: 92,
        reason: '同校同学 · 专业相关 · 时间高度重叠'
    },
    2: {
        avatar: '👩‍🎓',
        name: '王同学',
        school: '清华大学',
        tags: ['经济学', '大二', '吃饭'],
        desc: '约饭搭子，食堂二楼。不挑食，希望找个饭搭子一起吃饭聊天。',
        location: '食堂二楼',
        time: '明天中午 12:00',
        matchScore: 88,
        reason: '同校同学 · 用餐时间一致 · 性格匹配'
    },
    3: {
        avatar: '👨‍🎓',
        name: '张同学',
        school: '清华大学',
        tags: ['体育', '大四', '运动'],
        desc: '打篮球，差一个人。每周六下午在篮球场打球，欢迎加入。',
        location: '篮球场',
        time: '今晚 19:00-21:00',
        matchScore: 85,
        reason: '同校同学 · 都喜欢篮球 · 体能相当'
    }
};

// 显示搭子详情
function showBuddyDetail(buddyId) {
    const data = buddyData[buddyId] || buddyData[1];
    const content = document.getElementById('buddyDetailContent');
    
    content.innerHTML = `
        <div class="detail-header">
            <div class="detail-avatar">${data.avatar}</div>
            <div class="detail-name">${data.name}</div>
            <div class="detail-badges">
                <span class="ai-verified">✓ AI认证</span>
                <span class="school-badge">${data.school}</span>
            </div>
        </div>
        <div class="detail-tags">
            ${data.tags.map(tag => `<span class="detail-tag">${tag}</span>`).join('')}
        </div>
        <div class="detail-section">
            <div class="detail-section-title">个人简介</div>
            <div class="detail-section-content">${data.desc}</div>
        </div>
        <div class="detail-section">
            <div class="detail-section-title">活动信息</div>
            <div class="detail-section-content">
                <p>📍 ${data.location}</p>
                <p>⏰ ${data.time}</p>
            </div>
        </div>
        <div class="detail-section">
            <div class="detail-section-title">AI匹配原因</div>
            <div class="ai-match-reason">
                <span class="ai-icon-small">🤖</span>
                <span>${data.reason}</span>
            </div>
        </div>
        <div class="detail-match">
            <span>AI匹配度</span>
            <span class="match-score-large">${data.matchScore}%</span>
        </div>
    `;
    
    const modal = document.getElementById('buddyDetailModal');
    modal.classList.add('active');
}

// 关闭搭子详情
function closeBuddyDetail() {
    const modal = document.getElementById('buddyDetailModal');
    modal.classList.remove('active');
}

// 收藏搭子
function collectBuddy() {
    alert('⭐ 已收藏！可以在"我的收藏"中查看');
    closeBuddyDetail();
}

// 联系搭子
function contactBuddy() {
    alert('💬 正在发起联系...\n\n对方会收到你的搭子请求');
    closeBuddyDetail();
}

// 参与活动
function joinActivity(id) {
    alert('🎯 已报名参与！\n\n请等待发起人确认');
}

// 打开聊天
function openChat(name, id) {
    alert(`💬 正在与 ${name} 聊天...\n\n聊天功能开发中`);
}

// 显示系统消息
function showSystemMessage() {
    alert('📢 系统通知\n\n恭喜！你已完成校园认证\n享受更多专属功能');
}

// 我的发布
function showMyPublish() {
    alert('📝 我的发布\n\n你已发布12条找搭子信息\n其中8条正在进行中');
}

// 我的收藏
function showMyCollections() {
    alert('⭐ 我的收藏\n\n你收藏了5位搭子\n其中2位在线');
}

// 参与的活动
function showMyActivities() {
    alert('🎯 参与的活动\n\n你参与了28次搭子活动\n成功匹配率：85%');
}

// 校园认证状态
function showSchoolVerifyStatus() {
    alert('🎓 校园认证\n\n✅ 已通过清华大学认证\n认证时间：2024年1月15日\n认证方式：学信网验证');
}

// 设置
function showSettings() {
    alert('⚙️ 设置\n\n- 消息通知\n- 隐私设置\n- 账号安全');
}

// 帮助与反馈
function showHelp() {
    alert('❓ 帮助与反馈\n\n遇到问题？\n请联系客服：support@campus.com');
}

// 关于
function showAbout() {
    alert('ℹ️ 关于校园搭子\n\n版本：1.0.0\n\n校园搭子 - 帮你找到最合适的校园伙伴');
}

// 显示学校认证
function showSchoolVerify() {
    showSchoolVerifyStatus();
}

// QQ相关功能
function showQQGroups() {
    showPage('qqGroupsPage');
}

function showQQFriends() {
    showPage('qqFriendsPage');
}

function showQQMoments() {
    showPage('qqSpacesPage');
}

// 邀请QQ好友
function inviteQQFriends() {
    alert('📤 一键邀请\n\n已选择23位QQ好友发送邀请\n等待好友接受邀请...');
}

// 点赞功能
function toggleLike(btn) {
    const icon = btn.querySelector('.action-icon');
    const countEl = btn.querySelector('.action-count');
    let count = parseInt(countEl.textContent) || 0;
    
    if (btn.classList.contains('liked')) {
        btn.classList.remove('liked');
        icon.textContent = '🤍';
        countEl.textContent = count - 1;
    } else {
        btn.classList.add('liked');
        icon.textContent = '❤️';
        countEl.textContent = count + 1;
    }
}

// 加入QQ群
function joinQQGroup(groupName) {
    const btn = event.target;
    btn.textContent = '申请中...';
    btn.disabled = true;
    
    setTimeout(() => {
        btn.textContent = '已申请';
        btn.style.background = '#e0e0e0';
        alert(`✅ 申请已发送！\n\n群名：${groupName}\n请等待群主审核`);
    }, 1000);
}

// 创建新群
function createQQGroup() {
    alert('➕ 创建新群\n\n功能开发中...\n敬请期待！');
}

// 分类标签点击事件
document.addEventListener('DOMContentLoaded', function() {
    // 首页分类标签点击
    const categoryItems = document.querySelectorAll('.category-item');
    categoryItems.forEach(item => {
        item.addEventListener('click', function() {
            categoryItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // 活动筛选标签点击
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // 消息标签切换
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // AI输入框回车发送
    const aiInput = document.getElementById('aiInput');
    if (aiInput) {
        aiInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendAIMessage();
            }
        });
    }
    
    // QQ群筛选标签点击
    const qqFilterBtns = document.querySelectorAll('.qq-filter-btn');
    qqFilterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            qqFilterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // QQ好友标签切换
    const qqFriendsTabs = document.querySelectorAll('.qq-friends-tab');
    qqFriendsTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            qqFriendsTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // QQ空间标签切换
    const qqSpaceTabs = document.querySelectorAll('.qq-space-tab');
    qqSpaceTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            qqSpaceTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // 关注按钮点击
    document.querySelectorAll('.space-follow-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            if (this.classList.contains('following')) {
                this.classList.remove('following');
                this.textContent = '关注';
                this.style.background = '#ff4757';
                this.style.color = 'white';
            } else {
                this.classList.add('following');
                this.textContent = '已关注';
                this.style.background = '#f0f0f0';
                this.style.color = '#999';
            }
        });
    });
    
    // 点击模态框外部关闭
    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
            }
        });
    });
});

// 获取当前时间（HH:MM格式）
function getCurrentTime() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
}

// 页面加载完成后执行
window.addEventListener('load', function() {
    // 添加欢迎提示
    setTimeout(() => {
        console.log('🎉 欢迎使用校园搭子！AI已为你推荐3位合适的伙伴');
    }, 500);
});
