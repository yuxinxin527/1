// 发布找搭子页面 - JavaScript逻辑

// 全局状态管理
const publishState = {
    type: null,
    description: '',
    time: {
        start: null,
        end: null,
        flexible: false,
        quickOption: null
    },
    location: {
        type: null,
        name: '',
        detail: ''
    },
    aiData: {
        safetyCheck: { passed: true, issues: [] },
        matchPrediction: { min: 8, max: 12, confidence: 85 },
        suggestions: []
    }
};

// AI模板数据
const aiTemplates = {
    study: [
        {
            title: '图书馆学习',
            description: '想找个人一起去图书馆学习，准备期末考试，互相监督，共同进步！',
            time: 'today-afternoon',
            location: 'library'
        },
        {
            title: '考研刷题',
            description: '组队刷题，准备考研/考公，每天固定时间学习，互相鼓励！',
            time: 'tomorrow-morning',
            location: 'library'
        }
    ],
    sport: [
        {
            title: '打篮球',
            description: '打篮球，差一个人，水平不限，重在参与，锻炼身体！',
            time: 'today-evening',
            location: 'playground'
        },
        {
            title: '约跑步',
            description: '约跑步，每天晚上操场跑5公里，坚持锻炼，健康生活！',
            time: 'today-evening',
            location: 'playground'
        }
    ],
    meal: [
        {
            title: '食堂约饭',
            description: '约饭搭子，食堂二楼，一起吃饭聊天，不想一个人吃饭！',
            time: 'tomorrow-afternoon',
            location: 'canteen'
        },
        {
            title: '探店美食',
            description: '探店美食，校园周边新开的餐厅，一起去尝尝！',
            time: 'custom',
            location: 'custom'
        }
    ],
    photo: [
        {
            title: '拍证件照',
            description: '拍证件照，需要互相帮忙拍照，顺便拍点校园风景！',
            time: 'today-afternoon',
            location: 'custom'
        },
        {
            title: '拍毕业照',
            description: '拍毕业照，找个会拍照的同学，留下美好回忆！',
            time: 'custom',
            location: 'custom'
        }
    ],
    entertainment: [
        {
            title: '看电影',
            description: '看电影，新上映的大片，找个人一起去看！',
            time: 'custom',
            location: 'custom'
        },
        {
            title: '打游戏',
            description: '打游戏，开黑组队，王者/吃鸡都可以！',
            time: 'today-evening',
            location: 'custom'
        }
    ]
};

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    initTypeSelection();
    initDescriptionInput();
    initTimeSelection();
    initLocationSelection();
    loadCachedData();
});

// 搭子类型选择
function initTypeSelection() {
    const typeBtns = document.querySelectorAll('.type-btn');
    typeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            typeBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            publishState.type = this.dataset.type;
            updateAIRecommendations();
            cacheFormData();
        });
    });
}

// 描述输入
function initDescriptionInput() {
    const input = document.getElementById('descriptionInput');
    const countSpan = document.getElementById('currentCount');
    
    input.addEventListener('input', function() {
        const length = this.value.length;
        countSpan.textContent = length;
        
        // 更新字数颜色
        if (length > 200) {
            countSpan.style.color = '#f44336';
        } else if (length > 180) {
            countSpan.style.color = '#ff9800';
        } else {
            countSpan.style.color = '#999';
        }
        
        publishState.description = this.value;
        
        // 防抖触发AI分析
        clearTimeout(input.aiTimer);
        input.aiTimer = setTimeout(() => {
            analyzeContent();
            cacheFormData();
        }, 500);
    });
}

// AI内容分析
function analyzeContent() {
    if (!publishState.type || !publishState.description) {
        return;
    }
    
    // 模拟AI分析
    setTimeout(() => {
        // 安全检查
        const safetyCheck = performSafetyCheck(publishState.description);
        publishState.aiData.safetyCheck = safetyCheck;
        updateSafetyStatus(safetyCheck);
        
        // 匹配预测
        const matchPrediction = predictMatches();
        publishState.aiData.matchPrediction = matchPrediction;
        updateMatchPrediction(matchPrediction);
        
        // 生成建议
        if (publishState.description.length < 30) {
            showSuggestion('建议添加更多细节，如具体时间、地点要求等，可提升匹配成功率');
        }
    }, 300);
}

// 安全检查
function performSafetyCheck(text) {
    const issues = [];
    
    // 检查个人联系方式
    if (/\d{11}|微信|QQ|qq/.test(text)) {
        issues.push({
            type: 'error',
            message: '检测到个人联系方式，请勿在描述中留下联系方式'
        });
    }
    
    // 检查商业广告
    if (/兼职|赚钱|日入|月入/.test(text)) {
        issues.push({
            type: 'warning',
            message: '疑似商业广告，校园搭子仅用于正常社交活动'
        });
    }
    
    return {
        passed: issues.length === 0,
        issues: issues
    };
}

// 更新安全状态
function updateSafetyStatus(safetyCheck) {
    const statusEl = document.getElementById('safetyStatus');
    if (safetyCheck.passed) {
        statusEl.textContent = '✓ 内容安全';
        statusEl.style.color = 'white';
    } else {
        statusEl.textContent = '⚠ 发现问题';
        statusEl.style.color = '#ffeb3b';
        
        // 显示问题详情
        if (safetyCheck.issues.length > 0) {
            showSuggestion(safetyCheck.issues[0].message);
        }
    }
}

// 匹配预测
function predictMatches() {
    let baseMin = 5;
    let baseMax = 10;
    
    // 根据类型调整
    const typeBonus = {
        study: 3,
        sport: 2,
        meal: 4,
        photo: 1,
        entertainment: 2
    };
    
    if (publishState.type) {
        const bonus = typeBonus[publishState.type] || 0;
        baseMin += bonus;
        baseMax += bonus + 2;
    }
    
    // 根据描述质量调整
    if (publishState.description.length > 50) {
        baseMin += 2;
        baseMax += 3;
    }
    
    // 根据时间灵活性调整
    if (publishState.time.flexible) {
        baseMin += 1;
        baseMax += 2;
    }
    
    return {
        min: baseMin,
        max: baseMax,
        confidence: 85
    };
}

// 更新匹配预测
function updateMatchPrediction(prediction) {
    const predictionEl = document.getElementById('matchPrediction');
    predictionEl.textContent = `预计匹配 ${prediction.min}-${prediction.max} 人`;
}

// 显示AI建议
function showSuggestion(text) {
    const suggestionBox = document.getElementById('aiSuggestion');
    const suggestionText = document.getElementById('suggestionText');
    
    suggestionText.textContent = text;
    suggestionBox.style.display = 'block';
    
    publishState.aiData.suggestions = [{ content: text }];
}

// 采纳AI建议
function applySuggestion() {
    document.getElementById('aiSuggestion').style.display = 'none';
    showToast('已采纳AI建议');
}

// AI优化描述
function optimizeDescription() {
    if (!publishState.description) {
        showToast('请先输入描述内容');
        return;
    }
    
    const btn = event.target.closest('.ai-optimize-btn');
    const originalHTML = btn.innerHTML;
    
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span><span>优化中...</span>';
    
    setTimeout(() => {
        // 模拟AI优化
        let optimized = publishState.description;
        
        // 添加具体细节
        if (!optimized.includes('时间') && !optimized.includes('地点')) {
            optimized += '，时间地点可协商。';
        }
        
        // 添加友好语气
        if (!optimized.includes('！') && !optimized.includes('~')) {
            optimized += '期待与你一起！';
        }
        
        document.getElementById('descriptionInput').value = optimized;
        publishState.description = optimized;
        
        showSuggestion('AI已优化：添加了时间地点说明、增强了友好语气');
        showToast('内容已优化');
        
        btn.disabled = false;
        btn.innerHTML = originalHTML;
        
        // 更新字数
        document.getElementById('currentCount').textContent = optimized.length;
        analyzeContent();
    }, 1500);
}

// 显示AI模板
function showTemplates() {
    if (!publishState.type) {
        showToast('请先选择搭子类型');
        return;
    }
    
    const modal = document.getElementById('templateModal');
    const templateList = document.getElementById('templateList');
    
    const templates = aiTemplates[publishState.type] || [];
    
    templateList.innerHTML = templates.map((template, index) => `
        <div class="template-item" onclick="applyTemplate(${index})">
            <div class="template-title">${template.title}</div>
            <div class="template-desc">${template.description}</div>
        </div>
    `).join('');
    
    modal.classList.add('show');
    modal.style.display = 'flex';
}

// 应用模板
function applyTemplate(index) {
    const templates = aiTemplates[publishState.type];
    if (!templates || !templates[index]) return;
    
    const template = templates[index];
    
    // 填充描述
    document.getElementById('descriptionInput').value = template.description;
    publishState.description = template.description;
    document.getElementById('currentCount').textContent = template.description.length;
    
    // 填充时间
    if (template.time !== 'custom') {
        const timeBtns = document.querySelectorAll('.quick-time-btn');
        timeBtns.forEach(btn => {
            if (btn.dataset.time === template.time) {
                btn.click();
            }
        });
    }
    
    // 填充地点
    if (template.location !== 'custom') {
        const locationBtns = document.querySelectorAll('.location-btn');
        locationBtns.forEach(btn => {
            if (btn.dataset.location === template.location) {
                btn.click();
            }
        });
    }
    
    closeTemplates();
    showToast('已应用AI模板');
    analyzeContent();
}

// 关闭模板
function closeTemplates() {
    const modal = document.getElementById('templateModal');
    modal.classList.remove('show');
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
}

// 时间选择
function initTimeSelection() {
    const quickBtns = document.querySelectorAll('.quick-time-btn');
    const customPicker = document.getElementById('customTimePicker');
    
    quickBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            quickBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const timeOption = this.dataset.time;
            
            if (timeOption === 'custom') {
                customPicker.style.display = 'block';
            } else {
                customPicker.style.display = 'none';
                publishState.time.quickOption = timeOption;
                setQuickTime(timeOption);
            }
            
            cacheFormData();
        });
    });
    
    // 时间灵活性
    document.getElementById('timeFlexible').addEventListener('change', function() {
        publishState.time.flexible = this.checked;
        analyzeContent();
        cacheFormData();
    });
    
    // 自定义时间输入
    document.getElementById('startTime').addEventListener('change', function() {
        publishState.time.start = new Date(this.value);
        cacheFormData();
    });
    
    document.getElementById('endTime').addEventListener('change', function() {
        publishState.time.end = new Date(this.value);
        cacheFormData();
    });
}

// 设置快捷时间
function setQuickTime(option) {
    const now = new Date();
    let start, end;
    
    switch(option) {
        case 'today-afternoon':
            start = new Date(now);
            start.setHours(14, 0, 0, 0);
            end = new Date(now);
            end.setHours(17, 0, 0, 0);
            break;
        case 'today-evening':
            start = new Date(now);
            start.setHours(19, 0, 0, 0);
            end = new Date(now);
            end.setHours(21, 0, 0, 0);
            break;
        case 'tomorrow-morning':
            start = new Date(now);
            start.setDate(now.getDate() + 1);
            start.setHours(9, 0, 0, 0);
            end = new Date(start);
            end.setHours(12, 0, 0, 0);
            break;
        case 'tomorrow-afternoon':
            start = new Date(now);
            start.setDate(now.getDate() + 1);
            start.setHours(14, 0, 0, 0);
            end = new Date(start);
            end.setHours(17, 0, 0, 0);
            break;
    }
    
    publishState.time.start = start;
    publishState.time.end = end;
}

// 地点选择
function initLocationSelection() {
    const locationBtns = document.querySelectorAll('.location-btn');
    const customInput = document.getElementById('customLocation');
    
    locationBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            locationBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const locationType = this.dataset.location;
            
            if (locationType === 'custom') {
                customInput.style.display = 'block';
                customInput.focus();
            } else {
                customInput.style.display = 'none';
                publishState.location.type = locationType;
                publishState.location.name = this.textContent.trim();
            }
            
            cacheFormData();
        });
    });
    
    customInput.addEventListener('input', function() {
        publishState.location.name = this.value;
        cacheFormData();
    });
}

// 更新AI推荐
function updateAIRecommendations() {
    const timeRecommendations = {
        study: { time: '下午 3:00-5:00', boost: 25 },
        sport: { time: '晚上 7:00-9:00', boost: 30 },
        meal: { time: '中午 11:30-13:00', boost: 40 },
        photo: { time: '下午 2:00-4:00', boost: 20 },
        entertainment: { time: '晚上 7:00-10:00', boost: 25 }
    };
    
    const rec = timeRecommendations[publishState.type];
    if (rec) {
        document.getElementById('timeSuggestionText').textContent = 
            `AI建议：${rec.time}发布，匹配率提升${rec.boost}%`;
        document.getElementById('bestTimeDisplay').textContent = rec.time;
    }
}

// 显示预览
function showPreview() {
    if (!validateForm()) {
        return;
    }
    
    const previewHTML = generatePreviewHTML();
    const modal = document.getElementById('previewModal');
    const content = document.getElementById('previewContent');
    
    content.innerHTML = previewHTML;
    modal.classList.add('show');
    modal.style.display = 'flex';
}

// 关闭预览
function closePreview() {
    const modal = document.getElementById('previewModal');
    modal.classList.remove('show');
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
}

// 生成预览HTML
function generatePreviewHTML() {
    const typeIcons = {
        study: '📚',
        sport: '🏃',
        meal: '🍜',
        photo: '📷',
        entertainment: '🎮'
    };
    
    const typeNames = {
        study: '学习搭子',
        sport: '运动搭子',
        meal: '吃饭搭子',
        photo: '拍照搭子',
        entertainment: '娱乐搭子'
    };
    
    return `
        <div class="preview-header">
            <h2>发布预览</h2>
            <button class="close-preview-btn" onclick="closePreview()">×</button>
        </div>
        
        <div class="preview-card">
            <div class="preview-user-info">
                <div class="user-avatar">👨‍🎓</div>
                <div class="user-details">
                    <div class="user-name">
                        你的昵称
                        <span class="ai-verified">✓ AI认证</span>
                        <span class="school-badge">清华大学</span>
                    </div>
                    <div class="post-time">刚刚</div>
                </div>
            </div>
            
            <div class="preview-type-badge">
                <span class="type-icon">${typeIcons[publishState.type]}</span>
                <span class="type-text">${typeNames[publishState.type]}</span>
            </div>
            
            <div class="preview-description">
                ${publishState.description}
            </div>
            
            <div class="preview-meta">
                <div class="meta-item">
                    <span class="meta-icon">⏰</span>
                    <span class="meta-text">${formatTime()}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-icon">📍</span>
                    <span class="meta-text">${publishState.location.name}</span>
                </div>
            </div>
            
            <div class="preview-ai-score">
                <span class="ai-icon">🤖</span>
                <span class="score-text">AI预测匹配度：</span>
                <span class="score-value">85%</span>
            </div>
        </div>
        
        <div class="preview-actions">
            <button class="edit-btn" onclick="closePreview()">返回编辑</button>
            <button class="confirm-publish-btn" onclick="confirmPublish()">确认发布</button>
        </div>
    `;
}

// 格式化时间
function formatTime() {
    if (publishState.time.quickOption) {
        const options = {
            'today-afternoon': '今天下午',
            'today-evening': '今天晚上',
            'tomorrow-morning': '明天上午',
            'tomorrow-afternoon': '明天下午'
        };
        return options[publishState.time.quickOption] || '';
    }
    
    if (publishState.time.start && publishState.time.end) {
        const start = publishState.time.start;
        const end = publishState.time.end;
        return `${start.getMonth()+1}月${start.getDate()}日 ${start.getHours()}:${String(start.getMinutes()).padStart(2,'0')}-${end.getHours()}:${String(end.getMinutes()).padStart(2,'0')}`;
    }
    
    return '时间待定';
}

// 表单验证
function validateForm() {
    if (!publishState.type) {
        showToast('请选择搭子类型');
        return false;
    }
    
    if (!publishState.description || publishState.description.length < 10) {
        showToast('请输入至少10字的需求描述');
        return false;
    }
    
    if (!publishState.time.start || !publishState.time.end) {
        showToast('请选择时间');
        return false;
    }
    
    if (!publishState.location.type && !publishState.location.name) {
        showToast('请选择地点');
        return false;
    }
    
    if (!publishState.aiData.safetyCheck.passed) {
        showToast('内容未通过安全检查，请修改后重试');
        return false;
    }
    
    return true;
}

// 提交发布
function submitPublish() {
    if (!validateForm()) {
        return;
    }
    
    const btn = document.getElementById('submitBtn');
    const originalHTML = btn.innerHTML;
    
    btn.disabled = true;
    btn.classList.add('loading');
    btn.innerHTML = '<span class="spinner"></span><span class="btn-text">发布中...</span>';
    
    // 模拟发布请求
    setTimeout(() => {
        showToast('发布成功！');
        clearCachedData();
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }, 2000);
}

// 确认发布（从预览页）
function confirmPublish() {
    closePreview();
    submitPublish();
}

// 返回上一页
function goBack() {
    if (publishState.description || publishState.type) {
        if (confirm('确定要离开吗？未保存的内容将丢失。')) {
            window.location.href = 'index.html';
        }
    } else {
        window.location.href = 'index.html';
    }
}

// 显示提示
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 2000);
}

// 数据缓存
function cacheFormData() {
    try {
        localStorage.setItem('publishDraft', JSON.stringify(publishState));
    } catch (e) {
        console.error('缓存失败:', e);
    }
}

function loadCachedData() {
    try {
        const cached = localStorage.getItem('publishDraft');
        if (cached) {
            const data = JSON.parse(cached);
            
            // 恢复类型选择
            if (data.type) {
                const typeBtn = document.querySelector(`[data-type="${data.type}"]`);
                if (typeBtn) typeBtn.click();
            }
            
            // 恢复描述
            if (data.description) {
                document.getElementById('descriptionInput').value = data.description;
                publishState.description = data.description;
                document.getElementById('currentCount').textContent = data.description.length;
            }
        }
    } catch (e) {
        console.error('加载缓存失败:', e);
    }
}

function clearCachedData() {
    try {
        localStorage.removeItem('publishDraft');
    } catch (e) {
        console.error('清除缓存失败:', e);
    }
}
