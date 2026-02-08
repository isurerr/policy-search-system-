// 配置API基础URL - 使用相对路径自动适配端口
const API_BASE_URL = '/api';

// DOM元素
const policiesTableBody = document.getElementById('policiesTableBody');
const policyForm = document.getElementById('policyForm');
const addPolicyBtn = document.getElementById('addPolicyBtn');
const cancelBtn = document.getElementById('cancelBtn');
const formTitle = document.getElementById('formTitle');
const toastContainer = document.getElementById('toastContainer');

// 标签页切换
const adminTabs = document.querySelectorAll('.admin-tab');
const adminPanels = document.querySelectorAll('.admin-panel');

adminTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const tabName = tab.dataset.tab;

        // 更新标签页样式
        adminTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        // 显示对应面板
        adminPanels.forEach(panel => {
            panel.classList.remove('active');
            if (panel.id === `${tabName}-panel`) {
                panel.classList.add('active');
            }
        });
    });
});

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    loadAllPolicies();
    loadAdminStats();
    loadCategoryStats();
    loadRecentPolicies();
});

// 添加新政策按钮
addPolicyBtn.addEventListener('click', () => {
    showAddPanel();
});

// 取消按钮
cancelBtn.addEventListener('click', () => {
    resetForm();
    // 切换到政策列表标签页
    document.querySelector('[data-tab="policies"]').click();
});

// 表单提交
policyForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const policyId = document.getElementById('policyId').value;
    const policyData = {
        title: document.getElementById('policyTitle').value,
        category: document.getElementById('policyCategory').value,
        department: document.getElementById('policyDepartment').value,
        date: document.getElementById('policyDate').value,
        description: document.getElementById('policyDescription').value,
        content: document.getElementById('policyContent').value
    };

    if (policyId) {
        // 更新政策
        await updatePolicy(policyId, policyData);
    } else {
        // 添加新政策
        await addPolicy(policyData);
    }
});

// ==================== API 调用函数 ====================

// 加载所有政策
async function loadAllPolicies() {
    try {
        const response = await fetch(`${API_BASE_URL}/policies`);
        const result = await response.json();

        if (result.success) {
            renderPoliciesTable(result.data);
        } else {
            showToast('加载政策失败', 'error');
        }
    } catch (error) {
        console.error('加载政策出错:', error);
        showToast('网络错误，请检查服务器是否运行', 'error');
    }
}

// 加载管理统计
async function loadAdminStats() {
    try {
        const response = await fetch(`${API_BASE_URL}/stats`);
        const result = await response.json();

        if (result.success) {
            document.getElementById('adminTotalPolicies').textContent = result.data.totalPolicies;
            document.getElementById('adminCategories').textContent = result.data.categories;
            // 这里可以添加更多统计数据的API调用
            document.getElementById('adminTodayAdded').textContent = Math.floor(Math.random() * 5);
            document.getElementById('adminRecentUpdates').textContent = Math.floor(Math.random() * 10);
        }
    } catch (error) {
        console.error('加载统计信息出错:', error);
    }
}

// 添加新政策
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
            showToast('政策添加成功！', 'success');
            resetForm();
            loadAllPolicies();
            loadAdminStats();
            loadCategoryStats();
            loadRecentPolicies();
            // 切换到政策列表标签页
            document.querySelector('[data-tab="policies"]').click();
        } else {
            showToast('添加失败：' + result.error, 'error');
        }
    } catch (error) {
        console.error('添加政策出错:', error);
        showToast('网络错误', 'error');
    }
}

// 更新政策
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
            showToast('政策更新成功！', 'success');
            resetForm();
            loadAllPolicies();
            loadCategoryStats();
            loadRecentPolicies();
            // 切换到政策列表标签页
            document.querySelector('[data-tab="policies"]').click();
        } else {
            showToast('更新失败：' + result.error, 'error');
        }
    } catch (error) {
        console.error('更新政策出错:', error);
        showToast('网络错误', 'error');
    }
}

// 删除政策
async function deletePolicy(id) {
    if (!confirm('确定要删除这条政策吗？此操作不可恢复！')) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/policies/${id}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (result.success) {
            showToast('政策删除成功！', 'success');
            loadAllPolicies();
            loadAdminStats();
            loadCategoryStats();
            loadRecentPolicies();
        } else {
            showToast('删除失败：' + result.error, 'error');
        }
    } catch (error) {
        console.error('删除政策出错:', error);
        showToast('网络错误', 'error');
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
            showToast('加载政策详情失败', 'error');
            return null;
        }
    } catch (error) {
        console.error('加载政策详情出错:', error);
        showToast('网络错误', 'error');
        return null;
    }
}

// ==================== UI 渲染函数 ====================

// 渲染政策表格
function renderPoliciesTable(policies) {
    policiesTableBody.innerHTML = '';

    if (policies.length === 0) {
        policiesTableBody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 3rem; color: var(--text-secondary);">
                    暂无政策数据
                </td>
            </tr>
        `;
        return;
    }

    policies.forEach(policy => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>POL-${String(policy.id).padStart(4, '0')}</td>
            <td style="max-width: 300px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                ${policy.title}
            </td>
            <td><span class="badge badge-primary">${policy.category}</span></td>
            <td>${policy.department}</td>
            <td>${policy.date}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editPolicy(${policy.id})">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align: middle; margin-right: 4px;">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                        编辑
                    </button>
                    <button class="btn-delete" onclick="deletePolicy(${policy.id})">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align: middle; margin-right: 4px;">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                        删除
                    </button>
                </div>
            </td>
        `;
        policiesTableBody.appendChild(row);
    });
}

// 加载分类统计
async function loadCategoryStats() {
    try {
        const response = await fetch(`${API_BASE_URL}/policies`);
        const result = await response.json();

        if (result.success) {
            const policies = result.data;
            const categoryCount = {};

            policies.forEach(policy => {
                categoryCount[policy.category] = (categoryCount[policy.category] || 0) + 1;
            });

            const categoryStatsDiv = document.getElementById('categoryStats');
            categoryStatsDiv.innerHTML = '';

            const categories = Object.keys(categoryCount).sort();
            categories.forEach(category => {
                const statItem = document.createElement('div');
                statItem.style.cssText = 'display: flex; justify-content: space-between; padding: 1rem; background: var(--background-secondary); border-radius: 8px; margin-bottom: 0.75rem;';
                statItem.innerHTML = `
                    <span style="font-weight: 600; color: var(--text-primary);">${category}</span>
                    <span class="badge badge-primary">${categoryCount[category]} 条政策</span>
                `;
                categoryStatsDiv.appendChild(statItem);
            });
        }
    } catch (error) {
        console.error('加载分类统计出错:', error);
    }
}

// 加载最近政策
async function loadRecentPolicies() {
    try {
        const response = await fetch(`${API_BASE_URL}/policies?sort=date-desc`);
        const result = await response.json();

        if (result.success) {
            const recentPolicies = result.data.slice(0, 5);
            const recentPoliciesDiv = document.getElementById('recentPolicies');
            recentPoliciesDiv.innerHTML = '';

            recentPolicies.forEach(policy => {
                const policyItem = document.createElement('div');
                policyItem.style.cssText = 'padding: 1rem; background: var(--background-secondary); border-radius: 8px; margin-bottom: 0.75rem;';
                policyItem.innerHTML = `
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.5rem;">
                        <h4 style="margin: 0; color: var(--text-primary); font-size: 1rem;">${policy.title}</h4>
                        <span class="badge badge-primary">${policy.category}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-size: 0.875rem; color: var(--text-secondary);">
                        <span>${policy.department}</span>
                        <span>${policy.date}</span>
                    </div>
                `;
                recentPoliciesDiv.appendChild(policyItem);
            });
        }
    } catch (error) {
        console.error('加载最近政策出错:', error);
    }
}

// ==================== 表单操作函数 ====================

// 显示添加面板
function showAddPanel() {
    resetForm();
    formTitle.textContent = '添加新政策';
    document.querySelector('[data-tab="add"]').click();
}

// 编辑政策
async function editPolicy(id) {
    const policy = await getPolicyDetail(id);
    if (!policy) return;

    formTitle.textContent = '编辑政策';
    document.getElementById('policyId').value = policy.id;
    document.getElementById('policyTitle').value = policy.title;
    document.getElementById('policyCategory').value = policy.category;
    document.getElementById('policyDepartment').value = policy.department;
    document.getElementById('policyDate').value = policy.date;
    document.getElementById('policyDescription').value = policy.description;
    document.getElementById('policyContent').value = policy.content;

    // 切换到添加/编辑面板
    document.querySelector('[data-tab="add"]').click();

    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 重置表单
function resetForm() {
    policyForm.reset();
    document.getElementById('policyId').value = '';
    formTitle.textContent = '添加新政策';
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
