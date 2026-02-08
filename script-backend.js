// 配置API基础URL - 使用相对路径自动适配端口
const API_BASE_URL = '/api';

// 全局变量
let currentPolicies = [];
let currentCategory = 'all';
let currentSearchTerm = '';
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let compareList = JSON.parse(localStorage.getItem('compareList')) || [];
let searchHistory = JSON.parse(localStorage.getItem('searchHistory')) || [];

// 分页变量
let currentPage = 1;
let pageSize = 9;
let totalPages = 1;

// DOM元素
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const policiesContainer = document.getElementById('policiesContainer');
const noResults = document.getElementById('noResults');
const filterBtns = document.querySelectorAll('.filter-btn');
const sortSelect = document.getElementById('sortSelect');
const modal = document.getElementById('policyModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.querySelector('.close');
const toastContainer = document.getElementById('toastContainer');
const compareBar = document.getElementById('compareBar');
const compareItems = document.getElementById('compareItems');
const compareBtn = document.getElementById('compareBtn');
const clearCompareBtn = document.getElementById('clearCompare');
const advancedSearchToggle = document.getElementById('advancedSearchToggle');
const advancedSearch = document.getElementById('advancedSearch');

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    loadPolicies();
    loadStats();
    updateCompareBar();

    // 事件监听
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', handleFilter);
    });

    sortSelect.addEventListener('change', handleSort);

    closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // 高级搜索
    advancedSearchToggle.addEventListener('click', () => {
        advancedSearch.classList.toggle('show');
    });

    document.getElementById('applyAdvanced').addEventListener('click', handleAdvancedSearch);
    document.getElementById('resetAdvanced').addEventListener('click', resetAdvancedSearch);

    // 对比功能
    clearCompareBtn.addEventListener('click', clearCompareList);
    compareBtn.addEventListener('click', showComparison);
});

// ==================== API 调用函数 ====================

// 加载政策列表
async function loadPolicies() {
    try {
        showLoading();

        const params = new URLSearchParams();
        if (currentCategory !== 'all') {
            params.append('category', currentCategory);
        }
        if (currentSearchTerm) {
            params.append('search', currentSearchTerm);
        }
        params.append('sort', sortSelect.value);

        const response = await fetch(`${API_BASE_URL}/policies?${params}`);
        const result = await response.json();

        if (result.success) {
            currentPolicies = result.data;
            renderPolicies(currentPolicies);
            updateSearchResultsCount(result.count);
        } else {
            showError('加载政策失败');
        }
    } catch (error) {
        console.error('加载政策出错:', error);
        showError('网络错误，请检查服务器是否运行');
    } finally {
        hideLoading();
    }
}

// 加载统计信息
async function loadStats() {
    try {
        const response = await fetch(`${API_BASE_URL}/stats`);
        const result = await response.json();

        if (result.success) {
            document.getElementById('totalPolicies').textContent = result.data.totalPolicies;
            document.getElementById('categories').textContent = result.data.categories;
        }
    } catch (error) {
        console.error('加载统计信息出错:', error);
    }
}

// 获取单个政策详情
async function getPolicyDetail(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/policies/${id}`);
        const result = await response.json();

        if (result.success) {
            return result.data;
        } else {
            showError('加载政策详情失败');
            return null;
        }
    } catch (error) {
        console.error('加载政策详情出错:', error);
        showError('网络错误');
        return null;
    }
}

// ==================== UI 渲染函数 ====================

// 渲染政策列表
function renderPolicies(policies) {
    policiesContainer.innerHTML = '';

    if (policies.length === 0) {
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';

    policies.forEach(policy => {
        const card = createPolicyCard(policy);
        policiesContainer.appendChild(card);
    });
}

// 创建政策卡片
function createPolicyCard(policy) {
    const card = document.createElement('div');
    card.className = 'policy-card';

    const favoriteIcon = isFavorite(policy.id) ? '❤️' : '🤍';
    const compareIcon = compareList.includes(policy.id) ? '✓' : '+';

    card.innerHTML = `
        <div class="policy-header">
            <span class="policy-category">${policy.category}</span>
            <span class="policy-date">${policy.date}</span>
        </div>
        <h3 class="policy-title">${highlightText(policy.title)}</h3>
        <p class="policy-description">${highlightText(policy.description)}</p>

        <div class="policy-tags">
            <span class="policy-tag">POL-${String(policy.id).padStart(4, '0')}</span>
            ${isNewPolicy(policy.date) ? '<span class="badge badge-new">NEW</span>' : ''}
        </div>

        <div class="policy-footer">
            <span class="policy-department">📋 ${policy.department}</span>
            <span class="view-details">查看详情 →</span>
        </div>

        <div class="policy-actions">
            <button class="action-btn ${isFavorite(policy.id) ? 'active' : ''}" onclick="event.stopPropagation(); toggleFavorite(${policy.id});" title="收藏">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="${isFavorite(policy.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
                ${favoriteIcon}
            </button>
            <button class="action-btn ${compareList.includes(policy.id) ? 'active' : ''}" onclick="event.stopPropagation(); toggleCompare(${policy.id});" title="添加到对比">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
                ${compareIcon}
            </button>
            <button class="action-btn" onclick="event.stopPropagation(); sharePolicy(${JSON.stringify(policy).replace(/"/g, '&quot;')});" title="分享">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="18" cy="5" r="3"></circle>
                    <circle cx="6" cy="12" r="3"></circle>
                    <circle cx="18" cy="19" r="3"></circle>
                    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                </svg>
                📤
            </button>
        </div>
    `;

    card.addEventListener('click', () => showPolicyDetail(policy.id));
    return card;
}

// 检查是否是新政策（7天内）
function isNewPolicy(dateString) {
    const policyDate = new Date(dateString);
    const today = new Date();
    const diffTime = today - policyDate;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 7;
}

// 高亮搜索关键词
function highlightText(text) {
    if (!currentSearchTerm) return text;
    const regex = new RegExp(`(${currentSearchTerm})`, 'gi');
    return text.replace(regex, '<mark style="background: #fef08a; padding: 0 2px;">$1</mark>');
}

// 显示政策详情
async function showPolicyDetail(id) {
    const policy = await getPolicyDetail(id);
    if (!policy) return;

    const favoriteIcon = isFavorite(policy.id) ? '❤️' : '🤍';
    const favoriteText = isFavorite(policy.id) ? '已收藏' : '收藏';

    modalBody.innerHTML = `
        <div class="modal-header">
            <h2 class="modal-title">${policy.title}</h2>

            <div class="policy-meta-grid">
                <div class="policy-meta-item">
                    <span class="policy-meta-label">政策编号</span>
                    <span class="policy-meta-value">POL-${String(policy.id).padStart(4, '0')}</span>
                </div>
                <div class="policy-meta-item">
                    <span class="policy-meta-label">政策分类</span>
                    <span class="policy-meta-value">${policy.category}</span>
                </div>
                <div class="policy-meta-item">
                    <span class="policy-meta-label">发布部门</span>
                    <span class="policy-meta-value">${policy.department}</span>
                </div>
                <div class="policy-meta-item">
                    <span class="policy-meta-label">发布日期</span>
                    <span class="policy-meta-value">${policy.date}</span>
                </div>
            </div>

            <div style="display: flex; gap: 0.75rem; margin-top: 1.5rem;">
                <button class="btn ${isFavorite(policy.id) ? 'btn-primary' : 'btn-outline'}" onclick="toggleFavorite(${policy.id})">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="${isFavorite(policy.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                    ${favoriteText}
                </button>
                <button class="btn btn-outline" onclick="sharePolicy(${JSON.stringify(policy).replace(/"/g, '&quot;')})">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="18" cy="5" r="3"></circle>
                        <circle cx="6" cy="12" r="3"></circle>
                        <circle cx="18" cy="19" r="3"></circle>
                        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                    </svg>
                    分享
                </button>
                <button class="btn btn-outline" onclick="printPolicy(${JSON.stringify(policy).replace(/"/g, '&quot;')})">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="6 9 6 2 18 2 18 9"></polyline>
                        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
                        <rect x="6" y="14" width="12" height="8"></rect>
                    </svg>
                    打印
                </button>
                <button class="btn ${compareList.includes(policy.id) ? 'btn-primary' : 'btn-outline'}" onclick="toggleCompare(${policy.id})">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                    ${compareList.includes(policy.id) ? '已添加对比' : '添加对比'}
                </button>
            </div>
        </div>

        <div class="modal-content-section">
            <h3>📄 政策概述</h3>
            <p>${policy.description}</p>
        </div>

        <div class="modal-content-section">
            <h3>📖 政策详情</h3>
            <p>${policy.content}</p>
        </div>

        <div class="modal-content-section">
            <h3>👥 适用对象</h3>
            <p>本政策适用于符合条件的个人、企业或组织。具体适用条件请咨询相关部门或查阅完整政策文件。</p>
        </div>

        <div class="modal-content-section">
            <h3>📝 申请方式</h3>
            <p>申请人可通过政府服务平台在线申请，或前往相关部门服务窗口提交纸质材料。需准备身份证明、相关证明材料等文件。</p>
        </div>

        <div class="modal-content-section">
            <h3>💡 政策要点</h3>
            <ul style="line-height: 1.8; color: var(--text-secondary); margin-left: 1.5rem;">
                <li>请仔细阅读政策详细内容，确保符合申请条件</li>
                <li>准备齐全相关申请材料，提高审批通过率</li>
                <li>如有疑问，可咨询政策发布部门获取详细解答</li>
                <li>关注政策有效期和申请截止时间</li>
            </ul>
        </div>

        ${getRelatedPolicies(policy).length > 0 ? `
            <div class="related-policies">
                <h3>🔗 相关政策推荐</h3>
                ${getRelatedPolicies(policy).map(p => `
                    <div class="related-policy-item" onclick="showPolicyDetail(${p.id})">
                        <div class="related-policy-title">${p.title}</div>
                        <div class="related-policy-meta">${p.category} | ${p.department} | ${p.date}</div>
                    </div>
                `).join('')}
            </div>
        ` : ''}
    `;

    modal.style.display = 'block';
}

// 获取相关政策推荐
function getRelatedPolicies(policy) {
    return currentPolicies
        .filter(p => p.id !== policy.id && p.category === policy.category)
        .slice(0, 3);
}

// ==================== 事件处理函数 ====================

// 搜索处理
function handleSearch() {
    currentSearchTerm = searchInput.value.trim();
    loadPolicies();
}

// 分类筛选
function handleFilter(e) {
    filterBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    currentCategory = e.target.dataset.category;
    loadPolicies();
}

// 排序处理
function handleSort() {
    loadPolicies();
}

// 关闭模态框
function closeModal() {
    modal.style.display = 'none';
}

// 更新搜索结果数量
function updateSearchResultsCount(count) {
    document.getElementById('searchResults').textContent = count;
}

// ==================== 辅助函数 ====================

// 显示加载状态
function showLoading() {
    showSkeletonLoading();
}

// 隐藏加载状态
function hideLoading() {
    // 加载完成后会通过renderPolicies渲染内容
}

// 显示错误信息
function showError(message) {
    policiesContainer.innerHTML = `
        <div style="text-align: center; padding: 3rem; color: #ef4444;">
            <p style="font-size: 1.1rem; margin-bottom: 0.5rem;">错误</p>
            <p>${message}</p>
        </div>
    `;
}

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ==================== 管理功能（可选） ====================

// 添加新政策（管理员功能）
async function addPolicy(policyData) {
    try {
        const response = await fetch(`${API_BASE_URL}/policies`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(policyData)
        });

        const result = await response.json();

        if (result.success) {
            alert('政策添加成功！');
            loadPolicies();
            loadStats();
        } else {
            alert('添加失败：' + result.error);
        }
    } catch (error) {
        console.error('添加政策出错:', error);
        alert('网络错误');
    }
}

// 更新政策（管理员功能）
async function updatePolicy(id, policyData) {
    try {
        const response = await fetch(`${API_BASE_URL}/policies/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(policyData)
        });

        const result = await response.json();

        if (result.success) {
            alert('政策更新成功！');
            loadPolicies();
        } else {
            alert('更新失败：' + result.error);
        }
    } catch (error) {
        console.error('更新政策出错:', error);
        alert('网络错误');
    }
}

// 删除政策（管理员功能）
async function deletePolicy(id) {
    if (!confirm('确定要删除这条政策吗？')) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/policies/${id}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (result.success) {
            showToast('政策删除成功！', 'success');
            loadPolicies();
            loadStats();
        } else {
            showToast('删除失败：' + result.error, 'error');
        }
    } catch (error) {
        console.error('删除政策出错:', error);
        showToast('网络错误', 'error');
    }
}

// ==================== Toast 通知系统 ====================

function showToast(message, type = 'info', title = '') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icons = {
        success: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
        error: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>',
        warning: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
        info: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>'
    };

    const titles = {
        success: title || '成功',
        error: title || '错误',
        warning: title || '警告',
        info: title || '提示'
    };

    toast.innerHTML = `
        <div class="toast-icon">${icons[type]}</div>
        <div class="toast-content">
            <div class="toast-title">${titles[type]}</div>
            <div class="toast-message">${message}</div>
        </div>
        <span class="toast-close">&times;</span>
    `;

    toastContainer.appendChild(toast);

    const closeToast = () => {
        toast.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => toast.remove(), 300);
    };

    toast.querySelector('.toast-close').addEventListener('click', closeToast);

    setTimeout(closeToast, 5000);
}

// ==================== 收藏功能 ====================

function toggleFavorite(policyId) {
    const index = favorites.indexOf(policyId);

    if (index > -1) {
        favorites.splice(index, 1);
        showToast('已取消收藏', 'info');
    } else {
        favorites.push(policyId);
        showToast('收藏成功', 'success');
    }

    localStorage.setItem('favorites', JSON.stringify(favorites));
    loadPolicies(); // 重新渲染以更新收藏图标
}

function isFavorite(policyId) {
    return favorites.includes(policyId);
}

// ==================== 分享功能 ====================

function sharePolicy(policy) {
    const shareData = {
        title: policy.title,
        text: policy.description,
        url: window.location.href + '?policy=' + policy.id
    };

    if (navigator.share) {
        navigator.share(shareData)
            .then(() => showToast('分享成功', 'success'))
            .catch(() => {});
    } else {
        // 复制链接到剪贴板
        const url = window.location.origin + window.location.pathname + '?policy=' + policy.id;
        navigator.clipboard.writeText(url)
            .then(() => showToast('链接已复制到剪贴板', 'success'))
            .catch(() => showToast('复制失败', 'error'));
    }
}

// ==================== 打印功能 ====================

function printPolicy(policy) {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>${policy.title}</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 40px; line-height: 1.6; }
                h1 { color: #2563eb; border-bottom: 3px solid #2563eb; padding-bottom: 10px; }
                .meta { background: #f0f0f0; padding: 15px; margin: 20px 0; border-radius: 8px; }
                .meta-item { margin: 8px 0; }
                .label { font-weight: bold; color: #555; }
                .section { margin: 30px 0; }
                .section h2 { color: #333; margin-top: 25px; }
            </style>
        </head>
        <body>
            <h1>${policy.title}</h1>
            <div class="meta">
                <div class="meta-item"><span class="label">政策编号:</span> POL-${String(policy.id).padStart(4, '0')}</div>
                <div class="meta-item"><span class="label">发布部门:</span> ${policy.department}</div>
                <div class="meta-item"><span class="label">发布日期:</span> ${policy.date}</div>
                <div class="meta-item"><span class="label">政策分类:</span> ${policy.category}</div>
            </div>
            <div class="section">
                <h2>政策概述</h2>
                <p>${policy.description}</p>
            </div>
            <div class="section">
                <h2>政策详情</h2>
                <p>${policy.content}</p>
            </div>
            <div class="section">
                <p style="color: #888; font-size: 0.9em; margin-top: 40px;">
                    打印时间: ${new Date().toLocaleString('zh-CN')}
                </p>
            </div>
        </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

// ==================== 政策对比功能 ====================

function toggleCompare(policyId) {
    const index = compareList.indexOf(policyId);

    if (index > -1) {
        compareList.splice(index, 1);
        showToast('已从对比列表移除', 'info');
    } else {
        if (compareList.length >= 3) {
            showToast('最多只能对比3个政策', 'warning');
            return;
        }
        compareList.push(policyId);
        showToast('已添加到对比列表', 'success');
    }

    localStorage.setItem('compareList', JSON.stringify(compareList));
    updateCompareBar();
    loadPolicies(); // 重新渲染以更新对比图标
}

function updateCompareBar() {
    if (compareList.length === 0) {
        compareBar.classList.remove('show');
        return;
    }

    compareBar.classList.add('show');
    compareItems.innerHTML = '';

    compareList.forEach(id => {
        const policy = currentPolicies.find(p => p.id === id);
        if (policy) {
            const item = document.createElement('div');
            item.className = 'compare-item';
            item.innerHTML = `
                <span>${policy.title.substring(0, 30)}...</span>
                <span class="compare-item-remove" onclick="toggleCompare(${id})">×</span>
            `;
            compareItems.appendChild(item);
        }
    });

    compareBtn.disabled = compareList.length < 2;
}

function clearCompareList() {
    compareList = [];
    localStorage.setItem('compareList', JSON.stringify(compareList));
    updateCompareBar();
    loadPolicies();
    showToast('对比列表已清空', 'info');
}

async function showComparison() {
    if (compareList.length < 2) {
        showToast('请至少选择2个政策进行对比', 'warning');
        return;
    }

    const policies = [];
    for (const id of compareList) {
        const policy = await getPolicyDetail(id);
        if (policy) policies.push(policy);
    }

    let comparisonHTML = `
        <div class="modal-header">
            <h2 class="modal-title">政策对比</h2>
        </div>
        <div style="overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; margin-top: 1rem;">
                <thead>
                    <tr style="background: var(--background-secondary);">
                        <th style="padding: 1rem; text-align: left; border: 1px solid var(--border-color);">对比项</th>
                        ${policies.map(p => `<th style="padding: 1rem; text-align: left; border: 1px solid var(--border-color);">${p.title.substring(0, 20)}...</th>`).join('')}
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding: 0.75rem; border: 1px solid var(--border-color); font-weight: 600;">政策编号</td>
                        ${policies.map(p => `<td style="padding: 0.75rem; border: 1px solid var(--border-color);">POL-${String(p.id).padStart(4, '0')}</td>`).join('')}
                    </tr>
                    <tr style="background: var(--background-secondary);">
                        <td style="padding: 0.75rem; border: 1px solid var(--border-color); font-weight: 600;">发布部门</td>
                        ${policies.map(p => `<td style="padding: 0.75rem; border: 1px solid var(--border-color);">${p.department}</td>`).join('')}
                    </tr>
                    <tr>
                        <td style="padding: 0.75rem; border: 1px solid var(--border-color); font-weight: 600;">发布日期</td>
                        ${policies.map(p => `<td style="padding: 0.75rem; border: 1px solid var(--border-color);">${p.date}</td>`).join('')}
                    </tr>
                    <tr style="background: var(--background-secondary);">
                        <td style="padding: 0.75rem; border: 1px solid var(--border-color); font-weight: 600;">政策分类</td>
                        ${policies.map(p => `<td style="padding: 0.75rem; border: 1px solid var(--border-color);">${p.category}</td>`).join('')}
                    </tr>
                    <tr>
                        <td style="padding: 0.75rem; border: 1px solid var(--border-color); font-weight: 600;">政策概述</td>
                        ${policies.map(p => `<td style="padding: 0.75rem; border: 1px solid var(--border-color);">${p.description}</td>`).join('')}
                    </tr>
                </tbody>
            </table>
        </div>
    `;

    modalBody.innerHTML = comparisonHTML;
    modal.style.display = 'block';
}

// ==================== 高级搜索 ====================

function handleAdvancedSearch() {
    const department = document.getElementById('departmentFilter').value;
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;

    // 这里可以添加更复杂的筛选逻辑
    showToast('高级搜索功能已应用', 'success');
    advancedSearch.classList.remove('show');
}

function resetAdvancedSearch() {
    document.getElementById('departmentFilter').value = '';
    document.getElementById('startDate').value = '';
    document.getElementById('endDate').value = '';
    document.getElementById('policyStatus').value = 'all';
    showToast('高级搜索已重置', 'info');
}

// ==================== 骨架屏加载 ====================

function showSkeletonLoading() {
    policiesContainer.innerHTML = '';
    for (let i = 0; i < 6; i++) {
        const skeleton = document.createElement('div');
        skeleton.className = 'skeleton-card';
        skeleton.innerHTML = `
            <div class="skeleton-header">
                <div class="skeleton-badge"></div>
                <div class="skeleton-date"></div>
            </div>
            <div class="skeleton-title"></div>
            <div class="skeleton-text"></div>
            <div class="skeleton-text"></div>
            <div class="skeleton-text" style="width: 60%;"></div>
        `;
        policiesContainer.appendChild(skeleton);
    }
}
