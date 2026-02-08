// 政策数据
const policiesData = [
    {
        id: 1,
        title: "大学生创业扶持政策实施细则",
        category: "创业",
        department: "人力资源和社会保障部",
        date: "2025-01-15",
        description: "为鼓励和支持大学生创新创业，提供创业担保贷款、税收优惠、场地支持等多项扶持措施。",
        content: "本政策旨在建立健全大学生创业扶持体系，通过提供创业担保贷款最高额度20万元，3年内免征增值税、企业所得税，提供免费创业培训和导师指导，降低大学生创业门槛和风险。适用对象为毕业5年内的全日制大学生。"
    },
    {
        id: 2,
        title: "高校毕业生就业促进计划",
        category: "就业",
        department: "教育部",
        date: "2025-01-10",
        description: "实施高校毕业生就业促进计划，提供就业指导、职业培训、岗位推荐等全方位就业服务。",
        content: "该计划包括：1）建立毕业生就业信息服务平台；2）组织专场招聘会；3）提供免费职业技能培训；4）对困难家庭毕业生给予就业补贴；5）鼓励企业吸纳高校毕业生就业，给予社保补贴和税收优惠。"
    },
    {
        id: 3,
        title: "科技型中小企业研发费用加计扣除政策",
        category: "科技",
        department: "科学技术部、财政部",
        date: "2025-01-08",
        description: "科技型中小企业研发费用可按实际发生额的100%在税前扣除，提高企业创新积极性。",
        content: "为支持科技型中小企业加大研发投入，企业开展研发活动中实际发生的研发费用，未形成无形资产计入当期损益的，在按规定据实扣除的基础上，再按照实际发生额的100%在税前加计扣除；形成无形资产的，按照无形资产成本的200%在税前摊销。"
    },
    {
        id: 4,
        title: "义务教育阶段学生资助政策",
        category: "教育",
        department: "教育部、财政部",
        date: "2025-01-05",
        description: "完善义务教育阶段学生资助体系，确保家庭经济困难学生顺利完成学业。",
        content: "政策内容包括：1）免除学杂费；2）免费提供教科书；3）对家庭经济困难寄宿生补助生活费；4）实施营养改善计划；5）建立健全从学前教育到研究生教育全覆盖的学生资助政策体系。"
    },
    {
        id: 5,
        title: "小微企业税收优惠政策延续实施",
        category: "税收",
        department: "国家税务总局",
        date: "2025-01-03",
        description: "延续实施小微企业税收优惠政策，降低企业税负，激发市场活力。",
        content: "对小型微利企业年应纳税所得额不超过100万元的部分，减按25%计入应纳税所得额，按20%的税率缴纳企业所得税；对年应纳税所得额超过100万元但不超过300万元的部分，减按50%计入应纳税所得额，按20%的税率缴纳企业所得税。"
    },
    {
        id: 6,
        title: "城乡居民基本养老保险政策",
        category: "民生",
        department: "人力资源和社会保障部",
        date: "2024-12-28",
        description: "完善城乡居民基本养老保险制度，提高基础养老金标准，保障老年人基本生活。",
        content: "年满16周岁（不含在校学生），非国家机关和事业单位工作人员及不属于职工基本养老保险制度覆盖范围的城乡居民，可在户籍地参加城乡居民养老保险。个人缴费标准设为每年200元至5000元12个档次，地方可增设档次。"
    },
    {
        id: 7,
        title: "新能源汽车推广应用财政补贴政策",
        category: "科技",
        department: "工业和信息化部、财政部",
        date: "2024-12-25",
        description: "继续实施新能源汽车推广应用财政补贴政策，促进新能源汽车产业发展。",
        content: "对购置符合条件的新能源汽车给予财政补贴，纯电动乘用车续航里程在400公里以上的，补贴1.8万元；插电式混合动力乘用车补贴0.8万元。同时，完善充电基础设施，给予建设补贴和运营补贴。"
    },
    {
        id: 8,
        title: "职业技能提升行动方案",
        category: "就业",
        department: "人力资源和社会保障部",
        date: "2024-12-20",
        description: "实施职业技能提升行动，大规模开展职业技能培训，提高劳动者就业创业能力。",
        content: "3年内开展各类补贴性职业技能培训5000万人次以上，其中2019年培训1500万人次以上；到2021年底，技能劳动者占就业人员总量的比例达到25%以上，高技能人才占技能劳动者的比例达到30%以上。"
    },
    {
        id: 9,
        title: "高新技术企业认定管理办法",
        category: "科技",
        department: "科学技术部",
        date: "2024-12-18",
        description: "规范高新技术企业认定管理，支持高新技术企业发展，享受税收优惠政策。",
        content: "国家需要重点扶持的高新技术企业，减按15%的税率征收企业所得税。高新技术企业认定条件包括：企业申请认定时须注册成立一年以上；拥有核心自主知识产权；产品（服务）属于《国家重点支持的高新技术领域》规定的范围等。"
    },
    {
        id: 10,
        title: "农村义务教育学生营养改善计划",
        category: "教育",
        department: "教育部",
        date: "2024-12-15",
        description: "实施农村义务教育学生营养改善计划，提高农村学生健康水平。",
        content: "为试点地区农村义务教育阶段学生提供营养膳食补助，标准为每生每天5元（全年按照学生在校时间200天计算）。补助资金专项用于为学生提供等值优质的食品，不得以现金形式直接发放。"
    },
    {
        id: 11,
        title: "残疾人就业保障金征收使用管理办法",
        category: "民生",
        department: "财政部",
        date: "2024-12-10",
        description: "规范残疾人就业保障金征收使用管理，促进残疾人就业。",
        content: "用人单位安排残疾人就业的比例不得低于本单位在职职工总数的1.5%。用人单位安排残疾人就业达不到规定比例的，应当缴纳残疾人就业保障金。保障金专项用于残疾人职业培训、就业服务和扶持残疾人就业等支出。"
    },
    {
        id: 12,
        title: "创新创业载体建设补贴政策",
        category: "创业",
        department: "科学技术部",
        date: "2024-12-08",
        description: "支持创新创业载体建设，为创业者提供良好的创业环境和服务。",
        content: "对认定为国家级科技企业孵化器、大学科技园、众创空间的，给予一次性奖励补助50-100万元；对新认定的省级科技企业孵化器、众创空间，给予一次性奖励补助20-50万元。孵化载体为在孵企业提供的孵化服务收入免征增值税。"
    },
    {
        id: 13,
        title: "个人所得税专项附加扣除暂行办法",
        category: "税收",
        department: "国家税务总局",
        date: "2024-12-05",
        description: "实施个人所得税专项附加扣除政策，减轻纳税人税收负担。",
        content: "个人所得税专项附加扣除包括子女教育、继续教育、大病医疗、住房贷款利息、住房租金、赡养老人等6项。子女教育每个子女每月扣除1000元；继续教育每月扣除400元或当年扣除3600元；大病医疗每年限额80000元；住房贷款利息每月扣除1000元；住房租金每月扣除800-1500元；赡养老人每月扣除2000元。"
    },
    {
        id: 14,
        title: "高校毕业生基层就业学费补偿政策",
        category: "就业",
        department: "财政部、教育部",
        date: "2024-12-01",
        description: "对到基层就业的高校毕业生实施学费补偿和国家助学贷款代偿。",
        content: "对到中西部地区、东北地区或艰苦边远地区基层单位就业的高校毕业生，实施相应的学费补偿和国家助学贷款代偿。本专科生每人每年最高不超过8000元，研究生每人每年最高不超过12000元。服务期满3年后申请代偿。"
    },
    {
        id: 15,
        title: "城镇住房保障条例实施细则",
        category: "民生",
        department: "住房和城乡建设部",
        date: "2024-11-28",
        description: "完善城镇住房保障制度，解决城镇低收入家庭住房困难。",
        content: "通过配租公共租赁住房、发放租赁补贴等方式，解决城镇中等偏下收入住房困难家庭、新就业无房职工和在城镇稳定就业的外来务工人员住房问题。公租房租金原则上按照不高于市场租金的70%确定。"
    }
];

// 全局变量
let currentPolicies = [...policiesData];
let currentCategory = 'all';
let currentSearchTerm = '';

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

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    updateStats();
    renderPolicies(currentPolicies);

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
});

// 更新统计数据
function updateStats() {
    const categories = new Set(policiesData.map(p => p.category));
    document.getElementById('totalPolicies').textContent = policiesData.length;
    document.getElementById('categories').textContent = categories.size;
    document.getElementById('searchResults').textContent = currentPolicies.length;
}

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
    card.innerHTML = `
        <div class="policy-header">
            <span class="policy-category">${policy.category}</span>
            <span class="policy-date">${policy.date}</span>
        </div>
        <h3 class="policy-title">${highlightText(policy.title)}</h3>
        <p class="policy-description">${highlightText(policy.description)}</p>
        <div class="policy-footer">
            <span class="policy-department">${policy.department}</span>
            <span class="view-details">查看详情 →</span>
        </div>
    `;

    card.addEventListener('click', () => showPolicyDetail(policy));
    return card;
}

// 高亮搜索关键词
function highlightText(text) {
    if (!currentSearchTerm) return text;
    const regex = new RegExp(`(${currentSearchTerm})`, 'gi');
    return text.replace(regex, '<mark style="background: #fef08a; padding: 0 2px;">$1</mark>');
}

// 搜索处理
function handleSearch() {
    currentSearchTerm = searchInput.value.trim();
    filterAndRenderPolicies();
}

// 分类筛选
function handleFilter(e) {
    filterBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    currentCategory = e.target.dataset.category;
    filterAndRenderPolicies();
}

// 排序处理
function handleSort() {
    const sortType = sortSelect.value;

    currentPolicies.sort((a, b) => {
        switch(sortType) {
            case 'date-desc':
                return new Date(b.date) - new Date(a.date);
            case 'date-asc':
                return new Date(a.date) - new Date(b.date);
            case 'title':
                return a.title.localeCompare(b.title, 'zh-CN');
            default:
                return 0;
        }
    });

    renderPolicies(currentPolicies);
}

// 过滤并渲染政策
function filterAndRenderPolicies() {
    currentPolicies = policiesData.filter(policy => {
        // 分类筛选
        const categoryMatch = currentCategory === 'all' || policy.category === currentCategory;

        // 搜索筛选
        const searchMatch = !currentSearchTerm ||
            policy.title.toLowerCase().includes(currentSearchTerm.toLowerCase()) ||
            policy.description.toLowerCase().includes(currentSearchTerm.toLowerCase()) ||
            policy.content.toLowerCase().includes(currentSearchTerm.toLowerCase()) ||
            policy.department.toLowerCase().includes(currentSearchTerm.toLowerCase());

        return categoryMatch && searchMatch;
    });

    // 应用当前排序
    handleSort();
    updateStats();
}

// 显示政策详情
function showPolicyDetail(policy) {
    modalBody.innerHTML = `
        <div class="modal-header">
            <h2 class="modal-title">${policy.title}</h2>
            <div class="modal-meta">
                <div class="modal-meta-item">
                    <span class="modal-meta-label">政策分类</span>
                    <span class="modal-meta-value">${policy.category}</span>
                </div>
                <div class="modal-meta-item">
                    <span class="modal-meta-label">发布部门</span>
                    <span class="modal-meta-value">${policy.department}</span>
                </div>
                <div class="modal-meta-item">
                    <span class="modal-meta-label">发布日期</span>
                    <span class="modal-meta-value">${policy.date}</span>
                </div>
                <div class="modal-meta-item">
                    <span class="modal-meta-label">政策编号</span>
                    <span class="modal-meta-value">POL-${String(policy.id).padStart(4, '0')}</span>
                </div>
            </div>
        </div>
        <div class="modal-content-section">
            <h3>政策概述</h3>
            <p>${policy.description}</p>
        </div>
        <div class="modal-content-section">
            <h3>政策详情</h3>
            <p>${policy.content}</p>
        </div>
        <div class="modal-content-section">
            <h3>适用对象</h3>
            <p>本政策适用于符合条件的个人、企业或组织。具体适用条件请咨询相关部门或查阅完整政策文件。</p>
        </div>
        <div class="modal-content-section">
            <h3>申请方式</h3>
            <p>申请人可通过政府服务平台在线申请，或前往相关部门服务窗口提交纸质材料。需准备身份证明、相关证明材料等文件。</p>
        </div>
    `;

    modal.style.display = 'block';
}

// 关闭模态框
function closeModal() {
    modal.style.display = 'none';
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
