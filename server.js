const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');
const http = require('http');

const app = express();
let PORT = 3000;
const DB_FILE = './policies-db.json';

// 中间件
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname)));

// 初始化数据库文件
function initDatabase() {
    if (!fs.existsSync(DB_FILE)) {
        const initialData = {
            policies: [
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
            ],
            nextId: 16
        };
        fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), 'utf-8');
        console.log('✓ 数据库文件已创建');
    } else {
        console.log('✓ 数据库文件已存在');
    }
}

// 读取数据库
function readDatabase() {
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data);
}

// 写入数据库
function writeDatabase(data) {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

// 初始化数据库
initDatabase();

// ==================== API 路由 ====================

// 1. 获取所有政策（支持搜索和筛选）
app.get('/api/policies', (req, res) => {
    try {
        const { category, search, sort } = req.query;
        const db = readDatabase();
        let policies = [...db.policies];

        // 分类筛选
        if (category && category !== 'all') {
            policies = policies.filter(p => p.category === category);
        }

        // 搜索功能
        if (search) {
            const searchLower = search.toLowerCase();
            policies = policies.filter(p =>
                p.title.toLowerCase().includes(searchLower) ||
                p.description.toLowerCase().includes(searchLower) ||
                p.content.toLowerCase().includes(searchLower) ||
                p.department.toLowerCase().includes(searchLower)
            );
        }

        // 排序
        switch(sort) {
            case 'date-desc':
                policies.sort((a, b) => new Date(b.date) - new Date(a.date));
                break;
            case 'date-asc':
                policies.sort((a, b) => new Date(a.date) - new Date(b.date));
                break;
            case 'title':
                policies.sort((a, b) => a.title.localeCompare(b.title, 'zh-CN'));
                break;
        }

        res.json({
            success: true,
            data: policies,
            count: policies.length
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 2. 获取单个政策详情
app.get('/api/policies/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const db = readDatabase();
        const policy = db.policies.find(p => p.id === id);

        if (!policy) {
            res.status(404).json({ success: false, error: '政策不存在' });
            return;
        }

        res.json({ success: true, data: policy });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 3. 添加新政策
app.post('/api/policies', (req, res) => {
    try {
        const { title, category, department, date, description, content } = req.body;

        if (!title || !category || !department || !date || !description || !content) {
            res.status(400).json({ success: false, error: '缺少必填字段' });
            return;
        }

        const db = readDatabase();
        const newPolicy = {
            id: db.nextId,
            title,
            category,
            department,
            date,
            description,
            content
        };

        db.policies.push(newPolicy);
        db.nextId++;
        writeDatabase(db);

        res.json({
            success: true,
            message: '政策添加成功',
            id: newPolicy.id
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 4. 更新政策
app.put('/api/policies/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { title, category, department, date, description, content } = req.body;

        const db = readDatabase();
        const index = db.policies.findIndex(p => p.id === id);

        if (index === -1) {
            res.status(404).json({ success: false, error: '政策不存在' });
            return;
        }

        db.policies[index] = {
            ...db.policies[index],
            title,
            category,
            department,
            date,
            description,
            content
        };

        writeDatabase(db);

        res.json({ success: true, message: '政策更新成功' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 5. 删除政策
app.delete('/api/policies/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const db = readDatabase();
        const index = db.policies.findIndex(p => p.id === id);

        if (index === -1) {
            res.status(404).json({ success: false, error: '政策不存在' });
            return;
        }

        db.policies.splice(index, 1);
        writeDatabase(db);

        res.json({ success: true, message: '政策删除成功' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 6. 获取统计信息
app.get('/api/stats', (req, res) => {
    try {
        const db = readDatabase();
        const categories = [...new Set(db.policies.map(p => p.category))];

        const categoryBreakdown = categories.map(cat => ({
            category: cat,
            count: db.policies.filter(p => p.category === cat).length
        }));

        res.json({
            success: true,
            data: {
                totalPolicies: db.policies.length,
                categories: categories.length,
                categoryBreakdown
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 7. 获取所有分类
app.get('/api/categories', (req, res) => {
    try {
        const db = readDatabase();
        const categories = [...new Set(db.policies.map(p => p.category))].sort();

        res.json({ success: true, data: categories });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// ==================== 前端路由 ====================

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index-backend.html'));
});

// ==================== 启动服务器 ====================

// 检查端口是否可用
function isPortAvailable(port) {
    return new Promise((resolve) => {
        const server = http.createServer();
        server.once('error', (err) => {
            if (err.code === 'EADDRINUSE') {
                resolve(false);
            }
        });
        server.once('listening', () => {
            server.close();
            resolve(true);
        });
        server.listen(port);
    });
}

// 查找可用端口并启动服务器
async function startServer() {
    let attempts = 0;
    const maxAttempts = 10;

    while (attempts < maxAttempts) {
        const available = await isPortAvailable(PORT);
        if (available) {
            app.listen(PORT, () => {
                console.log('\n========================================');
                console.log('✓ 政策搜索平台后端服务器启动成功！');
                console.log('========================================');
                console.log(`\n访问地址: http://localhost:${PORT}`);
                console.log(`管理后台: http://localhost:${PORT}/admin.html`);
                console.log(`\nAPI 接口:`);
                console.log(`  GET    /api/policies - 获取所有政策`);
                console.log(`  GET    /api/policies/:id - 获取单个政策`);
                console.log(`  POST   /api/policies - 添加新政策`);
                console.log(`  PUT    /api/policies/:id - 更新政策`);
                console.log(`  DELETE /api/policies/:id - 删除政策`);
                console.log(`  GET    /api/stats - 获取统计信息`);
                console.log(`  GET    /api/categories - 获取所有分类`);
                console.log('\n按 Ctrl+C 停止服务器\n');
            });
            return;
        } else {
            console.log(`⚠ 端口 ${PORT} 被占用，尝试端口 ${PORT + 1}...`);
            PORT++;
            attempts++;
        }
    }

    console.error('❌ 无法找到可用端口，请手动关闭占用端口的程序');
    process.exit(1);
}

// 启动服务器
startServer();

// 优雅关闭
process.on('SIGINT', () => {
    console.log('\n服务器已关闭');
    process.exit(0);
});
