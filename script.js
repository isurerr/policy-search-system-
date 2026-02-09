// 政策数据 - 按固废种类分类
const policiesData = [
    // ========== 大宗固废（尾矿/冶炼渣）==========
    {
        id: 1,
        title: "尾矿库安全监督管理规定",
        category: "大宗固废",
        department: "应急管理部",
        date: "2024-12-15",
        description: "加强尾矿库安全生产监督管理，防止和减少尾矿库生产安全事故。",
        content: "本规定适用于金属非金属矿山尾矿库的安全监督管理。尾矿库建设项目必须进行安全评价，三等以上尾矿库应当进行专项安全评价。推行尾矿库在线监测系统，实时监控坝体位移、浸润线、库水位等关键参数。对'头顶库'和危、险、病库实施重点监管，限期完成闭库治理。违反规定最高可处200万元罚款。"
    },
    {
        id: 2,
        title: "煤矸石综合利用管理办法",
        category: "大宗固废",
        department: "国家发展改革委、工业和信息化部",
        date: "2024-11-28",
        description: "推动煤矸石综合利用，减少煤矸石堆存占地和环境污染。",
        content: "鼓励煤矸石用于发电、生产建材、充填采空区、土地复垦等。煤矸石发电企业享受增值税即征即退50%政策。利用煤矸石生产的新型墙体材料免征增值税。建立煤矸石排放、贮存、综合利用台账。年排放煤矸石10万吨以上的煤矿，应当配套建设综合利用设施。支持建设煤矸石井下充填示范工程。"
    },
    {
        id: 3,
        title: "粉煤灰综合利用管理办法",
        category: "大宗固废",
        department: "国家发展改革委、科技部、工业和信息化部",
        date: "2024-11-20",
        description: "规范粉煤灰综合利用行为，提高粉煤灰综合利用水平。",
        content: "粉煤灰产生单位应当建立分级管理制度，按照Ⅰ级、Ⅱ级、Ⅲ级进行分级分质利用。优先支持粉煤灰用于水泥、混凝土、建材等领域。推广粉煤灰提取氧化铝、白炭黑、分子筛等高附加值产品。粉煤灰综合利用企业享受资源综合利用增值税即征即退政策。建立粉煤灰综合利用评价体系。"
    },
    {
        id: 4,
        title: "有色金属冶炼渣综合利用指导意见",
        category: "大宗固废",
        department: "工业和信息化部、生态环境部",
        date: "2024-10-25",
        description: "推动有色金属冶炼渣综合利用，提高资源利用效率。",
        content: "重点推进铜渣、铅锌渣、铝渣、赤泥等冶炼渣综合利用。支持从冶炼渣中回收铜、铅、锌、铝等有价金属。鼓励冶炼渣用于生产建材、水泥混合材、矿山充填等。建立冶炼渣环境风险评估制度，分类分级管理。对冶炼渣综合利用率达到80%以上的企业，优先支持技术改造项目。推动建设冶炼渣综合利用示范基地。"
    },
    {
        id: 5,
        title: "钢铁渣综合利用技术规范",
        category: "大宗固废",
        department: "工业和信息化部、住房和城乡建设部",
        date: "2024-10-15",
        description: "规范钢铁渣综合利用技术要求，促进钢铁渣高效利用。",
        content: "明确高炉渣、钢渣的综合利用技术标准。高炉渣优先用于生产矿渣水泥、矿渣粉、矿棉等产品。钢渣用于生产水泥混合材、道路材料、烧结原料等。建立钢渣稳定性检测制度，确保钢渣产品质量。支持企业开展钢渣资源化利用技术研发，对突破关键技术的给予资金支持。推行钢铁渣'近零排放'综合利用模式。"
    },
    {
        id: 6,
        title: "磷石膏综合利用专项行动方案",
        category: "大宗固废",
        department: "工业和信息化部、生态环境部",
        date: "2024-09-30",
        description: "加快磷石膏综合利用，减少磷石膏堆存量和环境风险。",
        content: "到2025年，磷石膏综合利用率达到60%以上，新增堆存量实现零增长。推广磷石膏用于生产水泥缓凝剂、石膏建材、土壤改良剂等。支持磷石膏回填采空区、路基材料等工程应用。建立磷石膏堆场环境监测制度，防范渗漏和扬散污染。对磷石膏综合利用企业给予税收优惠和财政补贴。重点推进长江、黄河流域磷石膏污染治理。"
    },

    // ========== 一般工业固废 ==========
    {
        id: 7,
        title: "中华人民共和国固体废物污染环境防治法",
        category: "一般工业固废",
        department: "全国人民代表大会常务委员会",
        date: "2024-11-01",
        description: "防治固体废物污染环境，保障公众健康，维护生态安全，推进生态文明建设。",
        content: "工业固体废物产生者应当建立健全工业固体废物产生、收集、贮存、运输、利用、处置全过程的污染环境防治责任制度。建立工业固体废物管理台账，如实记录产生工业固体废物的种类、数量、流向、贮存、利用、处置等信息。推行工业固体废物资源综合利用评价制度。产生工业固体废物的单位委托他人运输、利用、处置工业固体废物的，应当对受托方的主体资格和技术能力进行核实。"
    },
    {
        id: 8,
        title: "工业固体废物资源综合利用评价管理暂行办法",
        category: "一般工业固废",
        department: "工业和信息化部、国家发展改革委",
        date: "2024-10-10",
        description: "规范工业固体废物资源综合利用评价，推动工业固体废物综合利用产业发展。",
        content: "建立工业固体废物资源综合利用评价机制，对开展综合利用的产品和工艺进行评价。通过评价的产品可享受增值税、所得税等税收优惠政策。评价范围包括尾矿、废石、煤矸石、粉煤灰、冶炼渣、工业副产石膏、赤泥、电石渣等大宗工业固体废物。建立综合利用产品名录动态调整机制。强化事中事后监管，对弄虚作假的取消资格。"
    },
    {
        id: 9,
        title: "工业副产石膏综合利用指导意见",
        category: "一般工业固废",
        department: "工业和信息化部",
        date: "2024-09-15",
        description: "推动工业副产石膏综合利用，减少工业副产石膏堆存。",
        content: "工业副产石膏包括脱硫石膏、磷石膏、氟石膏、钛石膏等。支持利用工业副产石膏生产石膏板、石膏粉、水泥缓凝剂等产品。推广工业副产石膏用于土壤改良、矿山充填、建筑材料等领域。建立工业副产石膏质量分级标准，分质分类利用。对工业副产石膏综合利用企业给予税收减免和资金支持。建立跨区域工业副产石膏协同利用机制。"
    },
    {
        id: 10,
        title: "大宗固体废弃物综合利用实施方案",
        category: "一般工业固废",
        department: "国家发展改革委、工业和信息化部等10部委",
        date: "2024-08-20",
        description: "提升大宗固体废弃物综合利用水平，促进资源节约和循环利用。",
        content: "到2025年，大宗固废综合利用率达到60%，新增大宗固废综合利用能力5亿吨。建设50个大宗固废综合利用示范基地，示范基地综合利用率达到75%以上。推进尾矿、煤矸石、粉煤灰、冶炼渣等大宗固废规模化、高值化利用。支持企业开展技术创新，突破关键共性技术。完善资源综合利用税收优惠政策。强化工业固废全过程管理信息化监管。"
    },

    // ========== 危险废物 ==========
    {
        id: 11,
        title: "国家危险废物名录（2021年版）",
        category: "危险废物",
        department: "生态环境部、国家发展改革委等",
        date: "2024-07-01",
        description: "明确危险废物种类和管理要求，加强危险废物污染防治。",
        content: "本名录包含467种危险废物，涵盖工业生产、医疗卫生、科研教学等领域产生的危险废物。明确危险废物豁免管理清单，对符合条件的危险废物在特定环节实行豁免管理。强化危险废物环境管理，实行危险废物经营许可证制度。建立危险废物转移联单制度，实现危险废物全过程可追溯。推行危险废物电子转移联单，提升管理信息化水平。"
    },
    {
        id: 12,
        title: "危险废物经营许可证管理办法",
        category: "危险废物",
        department: "生态环境部",
        date: "2024-06-15",
        description: "规范危险废物经营许可证的申请、颁发和监督管理。",
        content: "从事危险废物收集、贮存、利用、处置经营活动的单位，必须取得危险废物经营许可证。许可证有效期5年，分为危险废物收集许可证、危险废物贮存许可证、危险废物利用许可证、危险废物处置许可证。建立危险废物经营单位信用评价制度，实行分级分类管理。对违法从事危险废物经营活动的，依法吊销许可证，处以罚款，并追究刑事责任。"
    },
    {
        id: 13,
        title: "危险废物贮存污染控制标准",
        category: "危险废物",
        department: "生态环境部、国家市场监督管理总局",
        date: "2024-05-30",
        description: "规范危险废物贮存设施的建设和管理，防止危险废物贮存过程污染环境。",
        content: "危险废物贮存设施应采取防渗、防漏、防雨、防晒等措施。贮存设施应设置危险废物识别标志。不同类别危险废物应分区贮存，禁止混合贮存性质不相容的危险废物。贮存设施应配备通讯设备、照明设施、安全防护设备和消防设施。建立危险废物贮存台账，记录危险废物名称、来源、数量、特性、包装容器、入库日期、出库日期等信息。"
    },
    {
        id: 14,
        title: "危险废物转移管理办法",
        category: "危险废物",
        department: "生态环境部、公安部、交通运输部",
        date: "2024-05-01",
        description: "加强危险废物转移监督管理，防范危险废物转移过程环境风险。",
        content: "危险废物转移实行电子联单制度，通过国家危险废物信息管理系统填报、运行危险废物电子转移联单。危险废物移出人、危险废物承运人、危险废物接受人在危险废物转移过程中应当采取防扬散、防流失、防渗漏或者其他防止污染环境的措施。禁止将危险废物提供或者委托给无危险废物经营许可证的单位从事收集、贮存、利用、处置活动。违反规定最高可处100万元罚款。"
    },
    {
        id: 15,
        title: "危险废物集中焚烧处置工程建设技术规范",
        category: "危险废物",
        department: "生态环境部",
        date: "2024-04-15",
        description: "规范危险废物集中焚烧处置设施建设和运行管理。",
        content: "危险废物焚烧炉应采用回转窑焚烧炉、热解焚烧炉等成熟技术。焚烧温度应≥1100℃，烟气停留时间≥2秒。配套建设烟气净化系统，确保污染物排放达标。建立在线监测系统，实时监测烟气排放、炉温、运行工况等参数。制定应急预案，配备应急设施设备。焚烧残渣应进行危险特性鉴别，属于危险废物的应依法处置。"
    },

    // ========== 建筑垃圾 ==========
    {
        id: 16,
        title: "建筑垃圾处理技术标准",
        category: "建筑垃圾",
        department: "住房和城乡建设部",
        date: "2024-12-10",
        description: "规范建筑垃圾处理技术要求，推动建筑垃圾资源化利用。",
        content: "建筑垃圾应按照工程渣土、工程泥浆、工程垃圾、拆除垃圾、装修垃圾进行分类处理。推广建筑垃圾破碎、筛分、分选技术，生产再生骨料、再生砖、再生混凝土等产品。再生产品质量应符合国家和地方标准。鼓励政府投资工程优先使用建筑垃圾再生产品。建立建筑垃圾资源化利用企业备案制度。推行建筑垃圾就地就近处理模式。"
    },
    {
        id: 17,
        title: "城市建筑垃圾管理规定",
        category: "建筑垃圾",
        department: "住房和城乡建设部",
        date: "2024-11-05",
        description: "加强城市建筑垃圾管理，维护城市市容环境卫生。",
        content: "建筑垃圾处置实行核准制度，任何单位和个人需要处置建筑垃圾的，应当向城市人民政府市容环境卫生主管部门申请核准。禁止随意倾倒、抛撒或者堆放建筑垃圾。建筑垃圾运输车辆应当采取密闭措施，按照规定路线行驶，在指定场所倾倒。建立建筑垃圾收费制度，按照'谁产生、谁付费'原则收取建筑垃圾处置费。对违规倾倒建筑垃圾的，处以5000元以上5万元以下罚款。"
    },
    {
        id: 18,
        title: "建筑垃圾资源化利用产业化发展指导意见",
        category: "建筑垃圾",
        department: "国家发展改革委、住房和城乡建设部",
        date: "2024-10-20",
        description: "推动建筑垃圾资源化利用产业化发展，促进循环经济发展。",
        content: "到2025年，建筑垃圾资源化利用率达到60%以上，建成100个建筑垃圾资源化利用示范城市。支持建设建筑垃圾资源化利用项目，对符合条件的项目给予土地、财税、金融等政策支持。推广建筑垃圾再生产品应用，明确政府投资项目再生产品使用比例。建立建筑垃圾资源化利用标准体系。培育建筑垃圾资源化利用龙头企业。推行建筑垃圾源头减量，发展装配式建筑。"
    },

    // ========== 生活垃圾 ==========
    {
        id: 19,
        title: "城市生活垃圾管理办法",
        category: "生活垃圾",
        department: "住房和城乡建设部",
        date: "2024-09-01",
        description: "加强城市生活垃圾管理，改善城市环境卫生。",
        content: "城市生活垃圾应当逐步实行分类投放、分类收集、分类运输、分类处理。推行生活垃圾分类制度，按照可回收物、有害垃圾、厨余垃圾、其他垃圾进行分类。生活垃圾处理设施建设应当符合国家有关标准和技术规范。优先采用焚烧、生化等资源化利用方式处理生活垃圾。建立生活垃圾处理收费制度，实行计量收费、分类计价。推行生产者责任延伸制度。"
    },
    {
        id: 20,
        title: "生活垃圾焚烧发电厂污染控制标准",
        category: "生活垃圾",
        department: "生态环境部、国家市场监督管理总局",
        date: "2024-08-15",
        description: "控制生活垃圾焚烧发电厂污染物排放，保护环境和人体健康。",
        content: "生活垃圾焚烧炉炉膛内焚烧温度应≥850℃，烟气停留时间≥2秒。烟气净化系统应配套建设脱酸、除尘、脱硝等设施。二噁英排放浓度限值为0.1ngTEQ/m³。安装污染物排放自动监测设备，与生态环境主管部门联网。定期开展二噁英监测，每年至少2次。焚烧炉渣综合利用率应达到95%以上。飞灰属于危险废物，应进行稳定化、固化处理后填埋处置。"
    },
    {
        id: 21,
        title: "农村生活垃圾治理验收办法",
        category: "生活垃圾",
        department: "住房和城乡建设部、生态环境部、农业农村部",
        date: "2024-07-20",
        description: "推进农村生活垃圾治理，改善农村人居环境。",
        content: "验收标准包括：村庄保洁制度完善，垃圾及时清运；生活垃圾无害化处理率达到70%以上；非正规垃圾堆放点整治完成率达到90%以上。推行农村生活垃圾分类减量，探索适合农村特点的垃圾分类模式。支持农村生活垃圾就地就近处理，推广堆肥、沼气等资源化利用方式。建立农村保洁员队伍，落实管护经费。推行城乡环卫一体化，实现农村生活垃圾统一收集、运输、处理。"
    },

    // ========== 其他固废 ==========
    {
        id: 22,
        title: "城镇污水处理厂污泥处理处置技术指南",
        category: "其他固废",
        department: "住房和城乡建设部、生态环境部",
        date: "2024-06-30",
        description: "规范污水处理厂污泥处理处置，防止二次污染。",
        content: "污泥处理应达到减量化、稳定化、无害化目标。推广污泥厌氧消化、好氧发酵、干化焚烧等技术。污泥土地利用应满足农用污泥污染物控制标准。污泥焚烧应配套烟气净化设施，确保达标排放。鼓励污泥建材利用，生产水泥、砖瓦等产品。建立污泥产生、运输、处理、处置全过程监管体系。污泥处理处置设施应与污水处理设施同步规划、同步建设、同步运行。"
    },
    {
        id: 23,
        title: "农业固体废物污染环境防治办法",
        category: "其他固废",
        department: "生态环境部、农业农村部",
        date: "2024-05-15",
        description: "防治农业固体废物污染环境，促进农业可持续发展。",
        content: "农业固体废物包括畜禽粪污、农作物秸秆、废旧农膜、农药包装废弃物等。推进畜禽粪污资源化利用，支持建设畜禽粪污集中处理设施。秸秆综合利用率达到90%以上，推广秸秆还田、饲料化、燃料化、基料化、原料化利用。建立农膜回收体系，农膜回收率达到85%以上。推行农药包装废弃物回收处理，农药生产者、经营者、使用者承担相应责任。"
    },
    {
        id: 24,
        title: "医疗废物管理条例",
        category: "其他固废",
        department: "国务院",
        date: "2024-04-01",
        description: "加强医疗废物安全管理，防止疾病传播，保护环境和人体健康。",
        content: "医疗卫生机构应当建立医疗废物管理责任制，设置监控部门或者专（兼）职人员。医疗废物应分类收集，感染性废物、病理性废物、损伤性废物、药物性废物、化学性废物应分别收集。医疗废物暂时贮存时间不得超过48小时。医疗废物集中处置单位应当采用高温焚烧等方式处置医疗废物。建立医疗废物转移联单制度。对违规处置医疗废物的，依法追究刑事责任。"
    },
    {
        id: 25,
        title: "循环经济促进法实施细则",
        category: "其他固废",
        department: "国家发展改革委",
        date: "2024-03-20",
        description: "促进循环经济发展，提高资源利用效率，保护和改善环境。",
        content: "建立健全循环经济发展综合管理制度。推行清洁生产，从源头减少废物产生。发展循环经济产业园区，实现企业间废物交换利用和能源梯级利用。推进资源循环利用基地建设，促进固体废物规模化、高值化利用。完善再生资源回收体系，提高再生资源回收率。建立生产者责任延伸制度，推动生产企业履行产品废弃后回收处理责任。对循环经济重点项目给予财政、税收、金融等政策支持。"
    },
    {
        id: 26,
        title: "固体废物进口管理办法",
        category: "其他固废",
        department: "生态环境部、商务部、国家发展改革委、海关总署",
        date: "2024-02-10",
        description: "严格固体废物进口管理，防止境外固体废物污染环境。",
        content: "禁止进口环境危害大、群众反映强烈的固体废物。进口可用作原料的固体废物必须符合国家环境保护标准。进口单位应当取得固体废物进口许可证。海关依法对进口固体废物实施检验。建立固体废物进口全过程监管体系。严厉打击'洋垃圾'走私，对违法进口固体废物的单位和个人，没收违法所得，并处货值5-10倍罚款。推动实现固体废物零进口目标。"
    },
    {
        id: 27,
        title: "环境污染责任保险管理办法",
        category: "其他固废",
        department: "生态环境部、银保监会",
        date: "2024-01-15",
        description: "建立环境污染责任保险制度，分散环境污染风险。",
        content: "从事危险废物经营、尾矿库运营等高环境风险行业的企业应当投保环境污染责任保险。保险范围包括企业在生产经营过程中发生突发环境污染事故，对第三者造成的人身伤亡、财产损失以及生态环境损害。鼓励企业投保环境污染责任保险，投保企业可享受差异化环境监管政策。保险公司应建立环境风险评估和损失评估机制。推动环境污染强制责任保险立法。"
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
            <p>本政策适用于符合条件的企业、单位或组织。具体适用条件请咨询相关部门或查阅完整政策文件。</p>
        </div>
        <div class="modal-content-section">
            <h3>申请方式</h3>
            <p>申请单位可通过政府服务平台在线申请，或前往相关部门服务窗口提交纸质材料。需准备营业执照、资质证明、相关技术文件等材料。</p>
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
