(function () {
  const img = {
    infrared: 'assets/images/placeholder-infrared.jpg',
    seamless: 'assets/images/wufeng.png',
    manifold: 'assets/images/placeholder-manifold.jpg',
    custom: 'assets/images/placeholder-custom.jpg',
    s63Hero: 'assets/images/s63-hero.png',
    s63Front: 'assets/images/s63-front.png',
    s63Detail: 'assets/images/s63-detail.png',
    servicePre: 'assets/images/service-presales.jpg',
    serviceIn: 'assets/images/service-delivery.jpg',
    serviceAfter: 'assets/images/service-after.jpg',
    semi: 'assets/images/industry-semiconductor.jpg',
    bio: 'assets/images/industry-biopharma.jpg',
    data: 'assets/images/industry-datacenter.jpg',
    energy: 'assets/images/industry-energy.jpg',
    food: 'assets/images/industry-food.jpg',
    chem: 'assets/images/industry-chemical.jpg',
    medical: 'assets/images/industry-medical.jpg',
    aero: 'assets/images/rocket-heatix.jpg',
    // 城市航拍图占位符（需替换为真实免费商用图片）
    cityNanjing: 'assets/images/city-nanjing.jpg',
    cityShanghai: 'assets/images/city-shanghai.jpg',
    cityWuxi: 'assets/images/city-wuxi.jpg',
    citySuzhou: 'assets/images/city-suzhou.jpg',
    cityChuzhou: 'assets/images/city-chuzhou.jpg',
    cityGuangzhou: 'assets/images/city-guangzhou.jpg'
  };

  const tx = (zh, en) => ({ zh, en });
  const lang = () => document.documentElement.lang === 'en' ? 'en' : 'zh';
  const pick = value => typeof value === 'string' ? value : value[lang()] || value.zh || '';
  const esc = value => String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
  const textAttrs = value => `data-zh="${esc(value.zh)}" data-en="${esc(value.en)}"`;
  const textNode = (tag, value, className = '') =>
    `<${tag}${className ? ` class="${className}"` : ''} ${textAttrs(value)}>${esc(pick(value))}</${tag}>`;

  const productCategories = [
    {
      route: 'products/infrared',
      index: '01',
      eyebrow: 'INFRARED WELDING SERIES',
      title: tx('全自动红外焊接系列', 'Automatic Infrared Welding Series'),
      lead: tx('面向高洁净管路连接的标准化设备平台，以非接触式红外热场、智能夹持和工艺配方库实现稳定焊接。', 'A standardized equipment platform for high-purity piping, combining non-contact IR heating, intelligent clamping, and recipe-driven welding.'),
      image: img.infrared,
      metrics: [
        tx('非接触热场', 'Non-contact heat'),
        tx('配方化工艺', 'Recipe process'),
        tx('洁净管路应用', 'Clean piping')
      ],
      children: [
        {
          route: 'products/infrared/s63-standard',
          title: tx('S63 焊机', 'S63 Welder'),
          lead: tx('覆盖主流管径与洁净工艺场景，适合标准化生产与稳定批量交付。', 'Covers mainstream diameters and clean-process use cases for standardized production.'),
          image: img.s63Front
        },
        {
          route: 'products/infrared/s63-pro',
          title: tx('S110 焊机', 'S110 Welder'),
          lead: tx('增强数据记录、过程控制与扩展接口，适配更高等级的自动化产线。', 'Enhanced data logging, process control, and interfaces for higher-level automated lines.'),
          image: img.s63Hero
        }
      ]
    },
    {
      route: 'products/seamless',
      index: '02',
      eyebrow: 'SEAMLESS WELDING TECH',
      title: tx('先进无缝焊接技术', 'Advanced Seamless Welding Technology'),
      lead: tx('围绕超纯流体系统的低颗粒、低死角、低残留连接需求，提供面向高端制造的无缝焊接能力。', 'Seamless welding capability for ultra-pure fluid systems requiring low particles, low dead volume, and low residue.'),
      image: img.seamless,
      metrics: [tx('超纯连接', 'Ultra-pure joints'), tx('低残留结构', 'Low-residue design'), tx('稳定一致性', 'Repeatability')],
      children: [
        {
          route: 'products/seamless/ultra-pure-piping',
          title: tx('超纯管路焊接', 'Ultra-Pure Pipe Welding'),
          lead: tx('适配半导体、生物制药等场景的超纯管路连接与验证。', 'Ultra-pure piping connection and validation for semiconductor and biopharma use cases.'),
          image: img.seamless
        },
        {
          route: 'products/seamless/auto-fitting-alignment',
          title: tx('管件自动化对接', 'Automated Fitting Alignment'),
          lead: tx('通过夹具、定位与自动对接机构提升复杂管件装配一致性。', 'Improves assembly repeatability with tooling, positioning, and automated fitting alignment.'),
          image: img.s63Detail
        }
      ]
    },
    {
      route: 'products/manifold',
      index: '03',
      eyebrow: 'AUTOMATIC MANIFOLD WELDING',
      title: tx('自动分水器接头焊接', 'Automatic Manifold Joint Welding'),
      lead: tx('面向多工位、多规格、高节拍接头焊接需求，构建稳定、可追溯的自动化生产单元。', 'Automated production cells for multi-station, multi-specification, high-throughput manifold joint welding.'),
      image: img.manifold,
      metrics: [tx('多工位节拍', 'Multi-station takt'), tx('精准力控', 'Force control'), tx('自动上下料', 'Auto loading')],
      children: [
        {
          route: 'products/manifold/multi-station',
          title: tx('多工位分水器焊接', 'Multi-Station Manifold Welding'),
          lead: tx('多工位协同焊接，面向批量生产场景提升节拍与一致性。', 'Multi-station welding for higher takt and repeatability in batch production.'),
          image: img.manifold
        },
        {
          route: 'products/manifold/auto-joint-feeding',
          title: tx('接头自动上料系统', 'Auto Joint Feeding System'),
          lead: tx('集成自动上料、定位、检测和焊接闭环，降低人工参与。', 'Integrates feeding, positioning, inspection, and welding loops to reduce manual work.'),
          image: img.serviceIn
        }
      ]
    },
    {
      route: 'products/custom',
      index: '04',
      eyebrow: 'CUSTOM WELDING EQUIPMENT',
      title: tx('定制化焊接设备', 'Custom Welding Equipment'),
      lead: tx('为特殊结构、特殊材料和特殊节拍需求提供非标专机与整线集成能力。', 'Custom machines and line integration for special structures, materials, and takt requirements.'),
      image: img.custom,
      metrics: [tx('非标专机', 'Custom machines'), tx('整线集成', 'Line integration'), tx('工艺验证', 'Process validation')],
      children: [
        {
          route: 'products/custom/special-machine',
          title: tx('非标专机定制', 'Custom Special Machines'),
          lead: tx('围绕客户样件、工艺窗口与产能目标开发专用焊接装备。', 'Purpose-built welding equipment around samples, process windows, and capacity goals.'),
          image: img.custom
        },
        {
          route: 'products/custom/line-integration',
          title: tx('产线集成方案', 'Production Line Integration'),
          lead: tx('打通焊接、检测、追溯和上下游自动化，形成完整产线方案。', 'Connects welding, inspection, traceability, and upstream/downstream automation into complete lines.'),
          image: img.serviceIn
        }
      ]
    }
  ];

  const productDetails = productCategories.flatMap(category =>
    category.children.map((child, childIndex) => ({
      route: child.route,
      nav: 'navProducts',
      type: 'detail',
      eyebrow: category.eyebrow,
      title: child.title,
      lead: child.lead,
      image: child.image,
      parent: category,
      metrics: [
        category.metrics[0],
        category.metrics[1],
        childIndex === 0 ? tx('标准化模块', 'Standard module') : tx('增强型配置', 'Enhanced package')
      ],
      features: [
        tx('面向真实工艺需求配置夹具、热场、运动控制与数据记录模块。', 'Configurable tooling, heat field, motion control, and data logging for real process needs.'),
        tx('支持工艺参数沉淀与重复调用，减少批量生产中的人为波动。', 'Supports recipe reuse to reduce human variation in batch production.'),
        tx('可根据材料、管径、洁净等级和产能目标进行模块化扩展。', 'Modular expansion by material, diameter, cleanliness level, and capacity target.')
      ],
      specs: [
        tx('适用场景：洁净管路 / 自动化产线 / 工艺验证', 'Use cases: clean piping / automated lines / process validation'),
        tx('交付内容：设备、夹具、工艺包、培训与售后支持', 'Delivery: equipment, tooling, process package, training, after-sales support'),
        tx('扩展能力：MES 接口、数据追溯、远程维护', 'Expansion: MES interface, traceability, remote maintenance')
      ]
    }))
  );

  const solutions = [
    ['solutions/semiconductor', 'navSolutions', 'SEMICONDUCTOR', tx('半导体行业焊接解决方案', 'Semiconductor Welding Solutions'), tx('围绕晶圆厂超纯水、湿法制程和化学品输送系统，提供低污染、高一致性、可验证的焊接能力。', 'Low-contamination, repeatable, validated welding for UPW, wet process, and chemical delivery systems.'), img.semi],
    ['solutions/biopharma', 'navSolutions', 'BIOPHARMA', tx('生物制药行业焊接解决方案', 'Biopharma Welding Solutions'), tx('服务配液、灌装、CIP/SIP 与洁净管路系统，支持工艺验证和审计资料交付。', 'For formulation, filling, CIP/SIP, and clean piping systems with validation-ready documentation.'), img.bio],
    ['solutions/datacenter', 'navSolutions', 'DATA CENTER', tx('数据中心液冷管路焊接方案', 'Data Center Liquid Cooling Solutions'), tx('面向液冷服务器、CDU 与冷却分配单元，构建低泄漏风险、长期稳定运行的连接方案。', 'Low-leakage, long-life connections for liquid-cooled servers, CDUs, and coolant distribution units.'), img.data],
    ['solutions/newenergy', 'navSolutions', 'NEW ENERGY', tx('新能源行业焊接解决方案', 'New Energy Welding Solutions'), tx('覆盖储能热管理、氢能与光伏制造设备中的耐温、耐压与耐腐蚀管路连接。', 'Temperature-, pressure-, and corrosion-resistant piping for ESS thermal management, hydrogen, and PV equipment.'), img.energy],
    ['solutions/food', 'navSolutions', 'FOOD & BEVERAGE', tx('食品饮料行业焊接解决方案', 'Food & Beverage Welding Solutions'), tx('满足卫生级设计、CIP 清洗和连续生产要求，降低死角与残留风险。', 'Hygienic welding for CIP cleaning and continuous production with reduced dead volume and residue.'), img.food],
    ['solutions/chemical', 'navSolutions', 'CHEMICAL', tx('石油化工行业焊接解决方案', 'Chemical Industry Welding Solutions'), tx('适配高温、高压、强腐蚀介质工况，为流程管路提供稳定连接。', 'Stable connections for high-temperature, high-pressure, corrosive chemical process piping.'), img.chem],
    ['solutions/medical', 'navSolutions', 'MEDICAL DEVICES', tx('医疗器械行业焊接解决方案', 'Medical Device Welding Solutions'), tx('面向医疗耗材、IVD 管路和无菌制造流程，提供洁净、可靠、可追溯的焊接方案。', 'Clean, reliable, traceable welding for medical consumables, IVD tubing, and sterile manufacturing.'), img.medical],
    ['solutions/aerospace', 'navSolutions', 'AEROSPACE', tx('航空航天行业焊接解决方案', 'Aerospace Welding Solutions'), tx('服务轻量化、耐压与极端环境密封需求，适配关键任务管路系统。', 'Mission-critical piping for lightweight, pressure-rated, extreme-environment sealing requirements.'), img.aero]
  ].map(([route, nav, eyebrow, title, lead, image]) => ({
    route, nav, type: 'solution', eyebrow, title, lead, image,
    metrics: [tx('行业工艺适配', 'Process fit'), tx('验证资料交付', 'Validation package'), tx('长期运行可靠性', 'Long-life reliability')],
    features: [
      tx('先评估行业工况、材料体系、洁净等级和合规要求，再确定设备与工艺包。', 'We assess operating conditions, material systems, cleanliness level, and compliance needs before defining equipment and process packages.'),
      tx('可联动产品、夹具、检测与追溯模块，让行业方案从样件测试延伸到批量生产。', 'Solutions can combine product platforms, tooling, inspection, and traceability from sample tests to production.'),
      tx('方案文档围绕参数窗口、作业流程、检测记录和维护策略组织。', 'Documentation is organized around parameter windows, operating procedures, inspection records, and maintenance strategy.')
    ],
    specs: [
      tx('推荐产品：红外焊接 / 无缝焊接 / 定制自动化', 'Recommended products: IR welding / seamless welding / custom automation'),
      tx('交付方式：样件测试、工艺验证、设备交付、培训支持', 'Delivery: sample test, process validation, equipment delivery, training support'),
      tx('适用目标：降低污染、提升一致性、强化追溯与可靠性', 'Goals: lower contamination, improve repeatability, strengthen traceability and reliability')
    ]
  }));

  const services = [
    ['services/presale', 'PRE-SALES', tx('售前方案咨询', 'Pre-Sales Solution Consulting'), tx('从需求澄清、样件评估到工艺路线建议，帮助客户在采购前明确设备边界与风险。', 'Clarify requirements, evaluate samples, and define process routes before purchasing decisions.'), img.servicePre],
    ['services/insale', 'DELIVERY', tx('售中项目交付', 'Project Delivery Service'), tx('围绕方案冻结、制造装配、FAT 验收和现场导入，建立可管理的交付节奏。', 'Managed delivery around design freeze, build, FAT acceptance, and site introduction.'), img.serviceIn],
    ['services/aftersale', 'AFTER-SALES', tx('售后培训与支持', 'After-Sales Training & Support'), tx('提供操作培训、维护策略、远程支持和持续工艺优化，保障长期稳定运行。', 'Training, maintenance strategy, remote support, and process optimization for long-term operation.'), img.serviceAfter]
  ].map(([route, eyebrow, title, lead, image], i) => ({
    route, nav: 'navServices', type: 'service', eyebrow, title, lead, image,
    metrics: [tx('工程响应', 'Engineering response'), tx('过程文件', 'Process records'), tx('长期支持', 'Long-term support')],
    features: [
      tx('以项目节点管理交付过程，让需求、方案、制造、验收和售后之间保持连续。', 'Project milestone management keeps requirements, solution, build, acceptance, and support continuous.'),
      tx('输出清晰的工艺、培训与维护文件，降低后续使用和扩产成本。', 'Clear process, training, and maintenance documents reduce operating and expansion costs.'),
      tx('可根据客户现场节奏提供远程或到场支持，协助处理工艺波动。', 'Remote or on-site support can be arranged around site rhythm and process variation.')
    ],
    specs: [
      i === 0 ? tx('重点：需求分析、样件测试、方案定义', 'Focus: requirements, sample tests, solution definition') : i === 1 ? tx('重点：项目管理、FAT、现场导入', 'Focus: project management, FAT, site introduction') : tx('重点：培训、维护、远程支持', 'Focus: training, maintenance, remote support'),
      tx('交付对象：设备操作人员、工艺工程师、维护团队', 'Audience: operators, process engineers, maintenance teams'),
      tx('服务目标：缩短导入周期，提高稳定性和可维护性', 'Goal: shorter ramp-up, higher stability, easier maintenance')
    ]
  }));

  const getProductCategory = route => productCategories.find(item => item.route === route);
  const getProductDetail = route => productDetails.find(item => item.route === route);

  const pages = {};

  pages.products = {
    route: 'products',
    nav: 'navProducts',
    type: 'overview',
    eyebrow: 'PRODUCT CENTER',
    title: tx('产品中心', 'Product Center'),
    lead: tx('HEATIX 将精密焊接设备、专用工艺和自动化集成能力组织为四个产品平台，覆盖从单机到产线的完整需求。', 'HEATIX organizes welding equipment, process know-how, and automation integration into four product platforms from standalone machines to full lines.'),
    image: img.manifold,
    metrics: [tx('4 个产品大类', '4 product platforms'), tx('8 个最终产品', '8 final products'), tx('单机到整线', 'Machine to line')],
    children: productCategories,
    finalProducts: productDetails
  };

  pages.solutions = {
    route: 'solutions',
    nav: 'navSolutions',
    type: 'overview',
    eyebrow: 'SOLUTION CENTER',
    title: tx('解决方案中心', 'Solution Center'),
    lead: tx('面向高洁净、高可靠与严苛工况行业，HEATIX 将设备、夹具、工艺与验证文件组合成可落地的行业方案。', 'For high-purity, high-reliability, and demanding industries, HEATIX combines equipment, tooling, process, and validation documents into deployable solutions.'),
    image: img.semi,
    metrics: [tx('8 个行业场景', '8 industry scenarios'), tx('工艺包交付', 'Process package'), tx('验证与追溯', 'Validation traceability')],
    children: solutions
  };

  pages.services = {
    route: 'services',
    nav: 'navServices',
    type: 'overview',
    eyebrow: 'SERVICE SYSTEM',
    title: tx('服务支持体系', 'Service & Support System'),
    lead: tx('从售前评估到项目交付，再到培训和售后维护，HEATIX 用工程服务保障每一套设备真正稳定运行。', 'From pre-sales assessment to delivery, training, and after-sales maintenance, HEATIX engineering service helps every system run reliably.'),
    image: img.serviceIn,
    metrics: [tx('售前', 'Pre-sales'), tx('售中', 'Delivery'), tx('售后', 'After-sales')],
    children: services
  };

  pages.about = {
    route: 'about',
    nav: 'navAbout',
    type: 'about',
    eyebrow: 'ABOUT HEATIX',
    title: tx('关于 HEATIX', 'About HEATIX'),
    lead: tx('HEATIX 是一家专注精密焊接装备、工艺验证与智能自动化交付的工业科技公司。这里预留管理层、员工风采和发展故事内容，后续可替换为真实姓名与照片。', 'HEATIX is an industrial technology company focused on precision welding equipment, process validation, and intelligent automation delivery. This page reserves space for leadership, team stories, and real names/photos.'),
    image: img.s63Detail,
    metrics: [tx('精密焊接', 'Precision welding'), tx('智能自动化', 'Smart automation'), tx('长期服务', 'Long-term service')]
  };

  pages.search = {
    route: 'search',
    nav: null,
    type: 'search',
    eyebrow: 'SEARCH',
    title: tx('搜索结果', 'Search Results'),
    lead: tx('在 HEATIX 官网内容中快速查找产品、解决方案、服务和公司信息。', 'Find products, solutions, services, and company information across HEATIX content.'),
    image: img.s63Hero,
    metrics: []
  };

  pages.contact = {
    route: 'contact',
    nav: 'navContact',
    type: 'contact',
    eyebrow: 'CONTACT HEATIX',
    title: tx('联系 HEATIX', 'Contact HEATIX'),
    lead: tx('覆盖全国的销售代表网络与技术支持体系，为客户提供快速响应的本地化服务。', 'A nationwide sales representative network and technical support system, providing rapid local response for customers.'),
    image: img.serviceIn,
    metrics: [tx('南京办公', 'Nanjing Office'), tx('全国销售', 'National Sales'), tx('全国响应', 'National Response')]
  };

  productCategories.forEach(item => {
    pages[item.route] = {
      ...item,
      nav: 'navProducts',
      type: 'category',
      features: [
        tx('围绕设备平台、夹具模块和工艺配方库进行组合，减少重复开发。', 'Combines equipment platforms, tooling modules, and recipe libraries to reduce repeated development.'),
        tx('支持从样件测试到批量生产的工艺窗口固化，让设备更容易导入现场。', 'Supports process window definition from sample testing to production ramp-up.'),
        tx('可按客户产能、材料、管径和自动化等级进行扩展。', 'Expandable by capacity, material, diameter, and automation level.')
      ],
      specs: [
        tx('一级产品页展示该大类的应用场景、核心能力和最终产品入口。', 'Category pages show use cases, core capability, and final product entries.'),
        tx('用户可继续进入两个二级产品详情页，查看更具体的配置方向。', 'Users can enter two final product detail pages for specific configurations.'),
        tx('所有产品可与解决方案和服务体系组合交付。', 'All products can be delivered with solution and service packages.')
      ]
    };
  });
  productDetails.forEach(item => { pages[item.route] = item; });
  solutions.forEach(item => { pages[item.route] = item; });
  services.forEach(item => { pages[item.route] = item; });
  pages['services/network'] = { ...pages.contact, route: 'services/network' };

  const serviceLocations = [
    { city: tx('南京', 'Nanjing'), person: '光雪莹', phone: '+86(0)13913912766', email: 'guang.xl@heatix.com.cn', x: 55.5, y: 55.5, lx: 35, ly: 26, image: img.cityNanjing, role: tx('销售代表', 'Sales Representative'), address: tx('南京市集庆门大街268号慧谷中心E08-2栋1705室', 'Room 1705, Building E08-2, Huigu Center, Nanjing') },
    { city: tx('上海', 'Shanghai'), person: '段娟', phone: '+86(0)15000987934', email: 'duan.j@heatix.com.cn', x: 65.0, y: 58.4, lx: 58, ly: 34, image: img.cityShanghai, role: tx('销售代表', 'Sales Representative'), address: tx('上海区域销售窗口', 'Shanghai regional sales window'), edge: 'right' },
    { city: tx('无锡', 'Wuxi'), person: '张超萍', phone: '+86(0)13812261194', email: 'zhang.cp@heatix.com.cn', x: 60.0, y: 57.2, lx: 45, ly: 52, image: img.cityWuxi, role: tx('销售代表', 'Sales Representative'), address: tx('无锡区域销售窗口', 'Wuxi regional sales window') },
    { city: tx('苏州', 'Suzhou'), person: '李宝峰', phone: '+86(0)13585091070', email: 'li.bf@heatix.com.cn', x: 62.0, y: 59.0, lx: 57, ly: 68, image: img.citySuzhou, role: tx('销售代表', 'Sales Representative'), address: tx('苏州区域销售窗口', 'Suzhou regional sales window'), edge: 'right', popupUp: true },
    { city: tx('广州', 'Guangzhou'), person: '周磊', phone: '+86(0)19854819525', email: 'zhou.l@heatix.com.cn', x: 45.0, y: 79.5, lx: 15, ly: 77, image: img.cityGuangzhou, role: tx('销售代表', 'Sales Representative'), address: tx('广州区域销售窗口', 'Guangzhou regional sales window'), popupUp: true }
  ];

  const chinaDotRows = [
    [43, 15, 6], [39, 21, 10], [36, 27, 15], [31, 33, 20], [27, 39, 24],
    [25, 45, 27], [27, 51, 28], [31, 57, 27], [36, 63, 23], [42, 69, 18],
    [48, 75, 13], [54, 81, 8], [61, 87, 4]
  ];
  const chinaMapDots = chinaDotRows.flatMap(([startX, y, count], rowIndex) =>
    Array.from({ length: count }, (_, index) => ({
      x: startX + index * 2.05 + (rowIndex % 2 ? 1.0 : 0),
      y: y + ((index % 3) - 1) * .25
    }))
  );
  // 广州区域补充抽象点（不改变整体轮廓）
  const guangzhouExtraDots = [
    { x: 41.0, y: 77.5 }, { x: 44.0, y: 76.0 }, { x: 47.5, y: 77.0 },
    { x: 42.5, y: 79.0 }, { x: 46.0, y: 78.5 }, { x: 49.0, y: 80.0 },
    { x: 43.5, y: 81.0 }, { x: 46.5, y: 81.5 }, { x: 44.0, y: 83.0 },
    { x: 48.0, y: 82.5 }, { x: 41.5, y: 84.0 }, { x: 45.5, y: 84.5 }
  ];
  chinaMapDots.push(...guangzhouExtraDots);

  const teamMembers = [
    { role: tx('创始人 / 总经理', 'Founder / General Manager'), name: tx('姓名待替换', 'Name TBD'), photo: img.s63Front, desc: tx('负责公司战略、关键客户和精密焊接平台化方向。', 'Leads company strategy, key accounts, and precision welding platform direction.') },
    { role: tx('工艺研发负责人', 'Process R&D Lead'), name: tx('姓名待替换', 'Name TBD'), photo: img.s63Detail, desc: tx('负责红外热场、运动控制、夹具模块和设备可靠性。', 'Leads IR thermal fields, motion control, tooling modules, and equipment reliability.') },
    { role: tx('项目交付负责人', 'Project Delivery Lead'), name: tx('姓名待替换', 'Name TBD'), photo: img.serviceIn, desc: tx('负责方案冻结、装配调试、FAT 和交付节奏管理。', 'Manages design freeze, assembly, FAT, and delivery rhythm.') },
    { role: tx('服务支持负责人', 'Service Support Lead'), name: tx('姓名待替换', 'Name TBD'), photo: img.serviceAfter, desc: tx('负责培训、维护、远程支持和长期工艺优化。', 'Supports training, maintenance, remote assistance, and process optimization.') }
  ];

  const chinaRows = [
    [75, 8, 2],   // 黑龙江北部
    [70, 16, 4],  // 内蒙古
    [65, 24, 6],  // 山西、甘肃
    [60, 32, 8],  // 河北、河南、陕西
    [55, 42, 12], // 中部最宽
    [55, 52, 14], // 最宽部分
    [58, 62, 14], // 向东倾斜
    [62, 72, 12], // 江西、福建、广西
    [66, 82, 8],  // 广东
    [72, 92, 4]   // 海南
  ];
  const mapDots = chinaRows.flatMap(([start, y, count], rowIndex) =>
    Array.from({ length: count }, (_, index) => ({
      x: start + index * 2.55 + (rowIndex % 2 ? 1.1 : 0),
      y
    }))
  );

  function renderBreadcrumb(page) {
    const section = page.nav === 'navProducts'
      ? tx('产品', 'Products')
      : page.nav === 'navSolutions'
        ? tx('解决方案', 'Solutions')
        : page.nav === 'navServices'
          ? tx('服务', 'Services')
          : page.nav === 'navContact'
            ? tx('联系', 'Contact')
            : page.nav === 'navAbout'
              ? tx('关于', 'About')
              : tx('搜索', 'Search');
    const sectionRoute = page.nav === 'navProducts'
      ? 'products'
      : page.nav === 'navSolutions'
        ? 'solutions'
        : page.nav === 'navServices'
          ? 'services'
          : page.nav === 'navContact'
            ? 'contact'
            : page.nav === 'navAbout'
              ? 'about'
              : 'search';
    return `
      <div class="sub-breadcrumb v21-breadcrumb">
        <a href="#/" data-nav="home" data-zh="首页" data-en="Home">${lang() === 'en' ? 'Home' : '首页'}</a>
        <span class="br-sep">/</span>
        <a href="#/${sectionRoute}" data-nav="${sectionRoute}" ${textAttrs(section)}>${esc(pick(section))}</a>
        <span class="br-sep">/</span>
        <span class="br-current" ${textAttrs(page.title)}>${esc(pick(page.title))}</span>
      </div>`;
  }

  function renderMetrics(items = []) {
    return `<section class="v27-proof-strip">${items.map((item, index) => `
      <article>
        <small>${String(index + 1).padStart(2, '0')}</small>
        <strong ${textAttrs(item)}>${esc(pick(item))}</strong>
      </article>`).join('')}</section>`;
  }

  function renderCard(item, options = {}) {
    const href = `#/${item.route}`;
    return `
      <a href="${href}" data-nav="${item.route}" class="v27-editorial-card ${options.featured ? 'is-featured' : ''}">
        <figure><img src="${item.image}" alt="${esc(pick(item.title))}" loading="lazy" /></figure>
        <div class="v27-card-copy">
          ${item.eyebrow ? `<small>${esc(item.eyebrow)}</small>` : ''}
          ${textNode('strong', item.title)}
          ${textNode('p', item.lead)}
          <span data-zh="进入页面" data-en="Open page">${lang() === 'en' ? 'Open page' : '进入页面'}</span>
        </div>
      </a>`;
  }

  function renderTextList(title, items = [], page = {}, variant = 'feature') {
    const visual = variant === 'spec'
      ? (page.parent?.image || page.image || img.s63Detail)
      : (page.image || page.parent?.image || img.s63Hero);
    const kicker = variant === 'spec' ? tx('DELIVERY ARCHITECTURE', 'DELIVERY ARCHITECTURE') : tx('ENGINEERING LOGIC', 'ENGINEERING LOGIC');
    const leadItem = items[0] || tx('围绕真实工况组织设备、工艺和服务能力。', 'Organize equipment, process, and service capability around real operating conditions.');
    const rest = items.slice(1);
    return `
      <section class="v27-narrative ${variant === 'spec' ? 'is-reverse' : ''}">
        <div class="v27-narrative-copy">
          <small>${esc(pick(kicker))}</small>
          ${textNode('h2', title)}
          ${textNode('p', leadItem, 'v27-narrative-lead')}
          <div class="v27-narrative-lines">
            ${rest.map((item, index) => `<p><b>${String(index + 2).padStart(2, '0')}</b><span ${textAttrs(item)}>${esc(pick(item))}</span></p>`).join('')}
          </div>
        </div>
        <figure class="v27-narrative-visual">
          <img src="${visual}" alt="${esc(pick(title))}" loading="lazy" />
        </figure>
      </section>`;
  }

  function renderChildren(page) {
    if (!page.children || !page.children.length) return '';
    const title = page.type === 'overview'
      ? (page.nav === 'navProducts' ? tx('平台化产品', 'Product Platforms') : page.nav === 'navSolutions' ? tx('行业解决方案', 'Industry Solutions') : tx('服务路径', 'Service Journey'))
      : tx('最终产品方向', 'Final Product Directions');
    const lead = page.type === 'overview'
      ? (page.nav === 'navSolutions'
        ? tx('整合高性能管路材质与一体化配套设计，为八大主流行业提供标准化、可定制流体管道整体方案。', 'Integrating high-performance piping materials with integrated supporting design to deliver standardized, customizable fluid piping solutions for eight major industries.')
        : page.nav === 'navServices'
        ? tx('全程专属服务跟进，一站式解决项目各类需求', 'Full-process dedicated service follow-up, one-stop resolution for all project needs.')
        : tx('以模块化平台为核心，打造标准化焊接设备与定制化自动化产线完整产品矩阵。', 'Built around modular platforms, delivering a complete product matrix of standardized welding equipment and customized automated production lines.'))
      : tx('从当前平台继续进入更具体的设备配置与应用方向。', 'Continue from this platform into more specific equipment and application directions.');
    return `
      <section class="v27-journey">
        <div class="v27-section-head">
          ${textNode('small', tx('EXPLORE', 'EXPLORE'))}
          ${textNode('h2', title)}
          ${textNode('p', lead)}
        </div>
        <div class="v27-card-river ${page.type === 'overview' ? 'is-overview' : ''}">
          ${page.children.map((item, index) => renderCard(item, { featured: index === 0 && page.type === 'overview' })).join('')}
        </div>
      </section>`;
  }

  function renderFinalProducts(page) {
    if (!page.finalProducts || !page.finalProducts.length) return '';
    return `
      <section class="v27-final-products">
        <div class="v27-section-head">
          ${textNode('small', tx('DIRECT ACCESS', 'DIRECT ACCESS'))}
          ${textNode('h2', tx('最终产品', 'Final Products'))}
          ${textNode('p', tx('全系列洁净管路焊接整机与自动化集成成品方案。', 'Complete clean tubing welding machines and automated integration solutions.'))}
        </div>
        <div class="v27-product-list">
          ${page.finalProducts.map((item, index) => `
            <span class="v27-product-link">
              <span>${String(index + 1).padStart(2, '0')}</span>
              <strong ${textAttrs(item.title)}>${esc(pick(item.title))}</strong>
              <em>${item.eyebrow ? esc(item.eyebrow) : 'HEATIX'}</em>
            </span>`).join('')}
        </div>
      </section>`;
  }

  function renderRelated(page) {
    const related = page.nav === 'navProducts'
      ? productCategories.filter(item => item.route !== page.route).slice(0, 3)
      : page.nav === 'navSolutions'
        ? solutions.filter(item => item.route !== page.route).slice(0, 3)
        : services.filter(item => item.route !== page.route).slice(0, 2);
    return `
      <section class="v27-related">
        <div class="v27-section-head compact">
          ${textNode('small', tx('NEXT READ', 'NEXT READ'))}
          ${textNode('h2', tx('相关入口', 'Related Entries'))}
        </div>
        <div class="v27-related-row">
          ${related.map(item => renderCard(item)).join('')}
        </div>
      </section>`;
  }

  function renderServiceNetworkPage(page) {
    return `
      <section class="v21-hero v22-service-hero v23-contact-hero" style="--hero-img:url('${img.serviceIn}')">
        <div class="v21-hero-copy reveal visible">
          ${renderBreadcrumb(page)}
          <p class="eyebrow">CONTACT HEATIX</p>
          ${textNode('h1', page.title)}
          ${textNode('p', page.lead, 'v21-lead')}
          <div class="v22-service-headline">
            <strong data-zh="科技赋能，智造未来" data-en="Engineered with Innovation">科技赋能，智造未来</strong>
            <span>Engineered with Innovation</span>
          </div>
        </div>
      </section>
      <main class="v21-content">
        <section class="v22-map-section">
          <div class="v21-section-head">
            ${textNode('h2', tx('全国销售与技术支持网络', 'National Sales & Technical Support Network'))}
          </div>
          <div class="v22-map-stage v27-map-stage">
            <div class="v22-abstract-map v27-china-map" aria-label="HEATIX 服务网络地图">
              <div class="v22-map-title">
                <span data-zh="中国服务网络" data-en="China Service Network">${lang() === 'en' ? 'China Service Network' : '中国服务网络'}</span>
                <strong>HEATIX</strong>
              </div>
              ${chinaMapDots.map(dot => `<i style="left:${dot.x}%;top:${dot.y}%;"></i>`).join('')}
              <svg class="v22-map-lines v27-map-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path class="v27-china-outline" d="M47,15 C58,8 75,14 84,27 C90,36 87,48 80,54 C86,65 78,75 70,79 C66,88 56,92 48,85 C38,86 31,76 33,67 C23,61 20,49 29,41 C28,30 36,22 47,15 Z" />
                ${serviceLocations.map(location => `<line x1="${location.x}" y1="${location.y}" x2="${location.lx + 6}" y2="${location.ly + 4}" />`).join('')}
              </svg>
              ${serviceLocations.map(location => `
                  <span class="v22-pin-dot" style="left:${location.x}%;top:${location.y}%;" aria-hidden="true"></span>
                  <article class="v22-map-callout${location.popupUp ? ' popover-up' : ''}${location.edge === 'right' ? ' edge-right' : ''}${location.edge === 'left' ? ' edge-left' : ''}" style="left:${location.lx}%;top:${location.ly}%;" tabindex="0">
                    <small ${textAttrs(location.role)}>${esc(pick(location.role))}</small>
                    <strong>${esc(pick(location.city))}</strong>
                    <div class="v22-pin-card">
                    <img src="${location.image}" alt="${esc(pick(location.city))}" loading="lazy" />
                    <small ${textAttrs(location.role)}>${esc(pick(location.role))}</small>
                    <strong>${esc(pick(location.city))} | ${esc(location.person)}</strong>
                    <p>${esc(pick(location.address))}</p>
                    <p>TEL：${esc(location.phone)}</p>
                    <p>E-mail：${esc(location.email)}</p>
                    </div>
                  </article>
                `).join('')}
            </div>
          </div>
          <div class="v22-contact-grid">
            ${serviceLocations.map(location => `
              <article>
                <small ${textAttrs(location.role)}>${esc(pick(location.role))}</small>
                <strong>${esc(pick(location.city))}</strong>
                <p>${esc(location.person)}</p>
                <p>${esc(pick(location.address))}</p>
                <p>TEL：${esc(location.phone)}</p>
                <a href="mailto:${esc(location.email)}">${esc(location.email)}</a>
              </article>`).join('')}
          </div>
          <div class="v22-service-card v22-service-card--bottom">
            <img src="assets/contact/wechat-qr.svg" alt="HEATIX 微信二维码" />
            <a href="https://www.heatix.com.cn">www.heatix.com.cn</a>
            <p><strong data-zh="赫太克斯（南京）科技有限公司" data-en="HEATIX (Nanjing) Technology Co., Ltd.">赫太克斯（南京）科技有限公司</strong></p>
            <p data-zh="行政办公：南京市集庆门大街268号慧谷中心E08-2栋｜TEL：025-83710063" data-en="Office: Building E08-2, Huigu Center, No.268 Jiqingmen Street, Nanjing | TEL: 025-83710063">行政办公：南京市集庆门大街268号慧谷中心E08-2栋｜TEL：025-83710063</p>
            <p data-zh="工厂地址：滁州市南谯开发区双迎路788号中南高科8栋｜TEL：0550-3071058" data-en="Factory: Building 8, Zhongnan High-tech, No.788 Shuangying Road, Nanqiao Development Zone, Chuzhou | TEL: 0550-3071058">工厂地址：滁州市南谯开发区双迎路788号中南高科8栋｜TEL：0550-3071058</p>
          </div>
          <section class="sub-page-footer v21-footer-cta v23-contact-footer reveal visible">
            <div class="sub-page-footer-inner">
              <div class="sub-footer-text">
                <strong data-zh="把需求交给最近的 HEATIX 窗口" data-en="Route your request to the nearest HEATIX contact">${lang() === 'en' ? 'Route your request to the nearest HEATIX contact' : '把需求交给最近的 HEATIX 窗口'}</strong>
                <p data-zh="无论是售前判断、项目交付还是售后维护，我们会根据区域和工艺类型安排销售代表或技术支持响应。" data-en="For pre-sales assessment, project delivery, or after-sales support, we will route the request by region and process type.">${lang() === 'en' ? 'For pre-sales assessment, project delivery, or after-sales support, we will route the request by region and process type.' : '无论是售前判断、项目交付还是售后维护，我们会根据区域和工艺类型安排销售代表或技术支持响应。'}</p>
              </div>
              <div class="sub-footer-actions">
                <a href="mailto:techsupport@heatix.com.cn" class="btn primary" data-zh="发送邮件" data-en="Send Email">${lang() === 'en' ? 'Send Email' : '发送邮件'}</a>
                <a href="tel:025-83710063" class="btn ghost-dark" data-zh="电话联系" data-en="Call HEATIX">${lang() === 'en' ? 'Call HEATIX' : '电话联系'}</a>
              </div>
            </div>
          </section>
        </section>
      </main>`;
  }

  function renderAboutPage(page) {
    const isEn = lang() === 'en';
    const copy = {
      heroKicker: tx('ENGINEERED FOR CONTROL', 'ENGINEERED FOR CONTROL'),
      heroTitle: tx('把不可见的热，变成可控制的工业能力。', 'Turning invisible heat into controllable industrial capability.'),
      heroLead: tx('HEATIX 面向精密管路、洁净制造和自动化产线，构建从焊接装备、工艺验证到长期服务的完整能力。我们不只交付一台设备，而是交付稳定、可复制、可追溯的连接质量。', 'HEATIX builds complete capability for precision tubing, clean manufacturing, and automated production lines — from welding platforms and process validation to long-term service. We do not only deliver machines; we deliver stable, repeatable, traceable joint quality.'),
      manifestoTitle: tx('不是更复杂，而是更可靠。', 'Not more complex. More reliable.'),
      manifestoLead: tx('真正高级的工业技术，应当把复杂隐藏在系统内部，把确定性交给现场。', 'Advanced industrial technology should hide complexity inside the system and give certainty back to the production floor.'),
      storyTitle: tx('从热场、压力到节拍，每一个变量都被重新组织。', 'Heat field, pressure, takt time — every variable is reorganized.'),
      storyLead: tx('我们用产品化平台承载定制化工艺，把红外焊接、无缝连接、夹具定位、过程记录和售后维护，组合成可以持续迭代的工程体系。', 'We use productized platforms to carry customized processes, combining infrared welding, seamless joining, tooling alignment, process records, and service into an engineering system that can keep evolving.'),
      principleTitle: tx('HEATIX 的设计原则', 'HEATIX design principles'),
      principleLead: tx('从设备平台到工艺验证再到长期服务，HEATIX 围绕热场控制、结构化设计和数据可追溯三个维度构建可交付的工程能力。', 'From equipment platforms through process validation to long-term service, HEATIX builds deliverable engineering capability across thermal control, structured design, and data traceability.'),
      teamTitle: tx('为长期运行而组织的团队', 'A team organized for long-term operation'),
      teamLead: tx('这里可继续替换为真实管理层、工程师和交付团队照片。当前版本先用品牌化结构表达团队角色。', 'This section can later be replaced with real leadership, engineering, and delivery team photos. This version expresses team roles through a branded structure.'),
      ctaTitle: tx('让下一次焊接，成为可验证的系统能力。', 'Make the next weld a verifiable system capability.'),
      ctaText: tx('告诉我们材料、管径、产能和洁净要求，HEATIX 将协助你判断合适的装备平台与工艺路径。', 'Share your material, diameter, capacity, and cleanliness requirements. HEATIX will help assess the right platform and process path.')
    };
    const pillars = [
      {n:'01', t:tx('热场控制', 'Thermal control'), d:tx('围绕红外能量、夹具接触和材料响应建立稳定工艺窗口。', 'Build stable process windows around infrared energy, tooling contact, and material response.')},
      {n:'02', t:tx('结构平台', 'Platform structure'), d:tx('将设备、夹具、传感与软件组织为可扩展的产品平台。', 'Organize equipment, tooling, sensors, and software into expandable product platforms.')},
      {n:'03', t:tx('数据追溯', 'Data traceability'), d:tx('让关键参数、批次记录和验证结果成为质量体系的一部分。', 'Make key parameters, batch records, and validation results part of the quality system.')},
      {n:'04', t:tx('交付闭环', 'Delivery loop'), d:tx('从样件测试到现场导入，再到维护培训，形成长期服务闭环。', 'Close the loop from sample testing and site ramp-up to maintenance and training.')}
    ];
    const roles = [
      {t:tx('工艺工程', 'Process engineering'), d:tx('把客户需求翻译成温度、压力、时间和检测标准。', 'Translate requirements into temperature, pressure, time, and validation standards.')},
      {t:tx('机械与自动化', 'Mechanical & automation'), d:tx('将夹具、运动机构和生产节拍整合为稳定产线单元。', 'Integrate tooling, motion, and takt time into stable production cells.')},
      {t:tx('交付与服务', 'Delivery & service'), d:tx('用培训、备件和远程支持保障设备长期运行。', 'Use training, spares, and support to protect long-term operation.')}
    ];
    return `
      <section class="about-v26-hero about-v26-hero--text-only">
        <div class="about-v26-hero__copy reveal visible">
          ${renderBreadcrumb(page)}
          <p class="about-v26-kicker">${pick(copy.heroKicker)}</p>
          <h1 ${textAttrs(copy.heroTitle)}>${esc(pick(copy.heroTitle))}</h1>
          <p class="about-v26-lead" ${textAttrs(copy.heroLead)}>${esc(pick(copy.heroLead))}</p>
          <div class="about-v26-hero__actions">
            <a href="#contact" class="btn primary" data-zh="咨询项目" data-en="Start a Project">${isEn ? 'Start a Project' : '咨询项目'}</a>
            <a href="#/products" class="btn ghost-dark" data-zh="查看产品平台" data-en="View Platforms">${isEn ? 'View Platforms' : '查看产品平台'}</a>
          </div>
        </div>
      </section>

      <main class="about-v26-main">
        <section class="about-v26-manifest reveal visible">
          <div>
            <p class="about-v26-kicker">MANIFESTO</p>
            <h2 ${textAttrs(copy.manifestoTitle)}>${esc(pick(copy.manifestoTitle))}</h2>
          </div>
          <p ${textAttrs(copy.manifestoLead)}>${esc(pick(copy.manifestoLead))}</p>
        </section>

        <section class="about-v26-metrics reveal visible">
          <article><strong>IR</strong><span data-zh="红外焊接平台" data-en="Infrared welding platform">${isEn ? 'Infrared welding platform' : '红外焊接平台'}</span></article>
          <article><strong>μm</strong><span data-zh="面向精密装配" data-en="Built for precision assembly">${isEn ? 'Built for precision assembly' : '面向精密装配'}</span></article>
          <article><strong>24/7</strong><span data-zh="持续服务支持" data-en="Continuous service support">${isEn ? 'Continuous service support' : '持续服务支持'}</span></article>
        </section>

        <section class="about-v26-story about-v26-story--text-only reveal visible">
          <div class="about-v26-story__copy">
            <p class="about-v26-kicker">SYSTEM THINKING</p>
            <h2 ${textAttrs(copy.storyTitle)}>${esc(pick(copy.storyTitle))}</h2>
            <p ${textAttrs(copy.storyLead)}>${esc(pick(copy.storyLead))}</p>
          </div>
        </section>

        <section class="about-v26-principles reveal visible">
          <div class="about-v26-section-head">
            <p class="about-v26-kicker">PRINCIPLES</p>
            <h2 ${textAttrs(copy.principleTitle)}>${esc(pick(copy.principleTitle))}</h2>
            <p ${textAttrs(copy.principleLead)}>${esc(pick(copy.principleLead))}</p>
          </div>
          <div class="about-v26-pillar-grid">
            ${pillars.map(item => `<article><small>${item.n}</small><h3 ${textAttrs(item.t)}>${esc(pick(item.t))}</h3><p ${textAttrs(item.d)}>${esc(pick(item.d))}</p></article>`).join('')}
          </div>
        </section>

        <section class="about-v26-cta reveal visible">
          <div>
            <p class="about-v26-kicker">NEXT</p>
            <h2 ${textAttrs(copy.ctaTitle)}>${esc(pick(copy.ctaTitle))}</h2>
            <p ${textAttrs(copy.ctaText)}>${esc(pick(copy.ctaText))}</p>
          </div>
          <a href="#contact" class="btn primary" data-zh="联系 HEATIX" data-en="Contact HEATIX">${isEn ? 'Contact HEATIX' : '联系 HEATIX'}</a>
        </section>
      </main>`;
  }

  function buildSearchIndex() {
    return Object.values(pages)
      .filter(page => page.route !== 'search' && page.route !== 'services/network')
      .map(page => ({
        route: page.route,
        nav: page.nav,
        title: page.title,
        lead: page.lead,
        eyebrow: page.eyebrow,
        image: page.image || img.s63Hero
      }));
  }

  function renderSearchPage(page) {
    const rawQuery = decodeURIComponent((location.hash.split('?')[1] || '').replace(/^q=/, '').replace(/\+/g, ' '));
    const query = rawQuery.trim();
    const searchText = query.toLowerCase();
    const results = buildSearchIndex().filter(item => {
      if (!searchText) return true;
      return [
        item.route,
        item.eyebrow,
        item.title?.zh,
        item.title?.en,
        item.lead?.zh,
        item.lead?.en
      ]
        .join(' ')
        .toLowerCase()
        .includes(searchText);
    });
    const grouped = [
      { title: tx('产品', 'Products'), nav: 'navProducts', items: results.filter(item => item.nav === 'navProducts') },
      { title: tx('解决方案', 'Solutions'), nav: 'navSolutions', items: results.filter(item => item.nav === 'navSolutions') },
      { title: tx('服务', 'Services'), nav: 'navServices', items: results.filter(item => item.nav === 'navServices') },
      { title: tx('联系与服务网络', 'Contact & Service Network'), nav: 'navContact', items: results.filter(item => item.nav === 'navContact') },
      { title: tx('关于与公司信息', 'About & Company'), nav: 'navAbout', items: results.filter(item => item.nav === 'navAbout') }
    ].filter(group => group.items.length);

    return `
      <section class="v21-hero v22-search-hero" style="--hero-img:url('${img.s63Hero}')">
        <div class="v21-hero-copy reveal visible">
          ${renderBreadcrumb(page)}
          <p class="eyebrow">SEARCH</p>
          ${textNode('h1', page.title)}
          ${textNode('p', page.lead, 'v21-lead')}
          <form class="v22-search-page-form" id="searchPageForm">
            <input type="search" name="q" value="${esc(query)}" placeholder="${lang() === 'en' ? 'Search HEATIX content' : '搜索 HEATIX 官网内容'}" />
            <button type="submit" data-zh="搜索" data-en="Search">${lang() === 'en' ? 'Search' : '搜索'}</button>
          </form>
        </div>
      </section>
      <main class="v21-content">
        <div class="v22-search-summary">
          <strong>${results.length}</strong>
          <span>${lang() === 'en' ? 'results found for' : '条结果，关键词'}</span>
          <em>${esc(query || (lang() === 'en' ? 'all content' : '全部内容'))}</em>
        </div>
        ${grouped.length ? grouped.map(group => `
          <section class="v21-section">
            <div class="v21-section-head">
              ${textNode('h2', group.title)}
              ${textNode('p', tx('按照 HEATIX 官网信息架构归类展示，帮助你快速抵达相关页面。', 'Grouped by HEATIX site architecture to help you reach relevant pages quickly.'))}
            </div>
            <div class="v21-card-grid v21-card-grid--compact">
              ${group.items.map(item => renderCard(item)).join('')}
            </div>
          </section>`).join('') : `
          <section class="v21-section v22-empty-search">
            ${textNode('h2', tx('暂未找到匹配内容', 'No matching results'))}
            ${textNode('p', tx('可以尝试搜索“红外焊接”“半导体”“售后”“服务网络”等关键词。', 'Try keywords such as IR welding, semiconductor, after-sales, or service network.'))}
          </section>`}
      </main>`;
  }

  function renderPage(route) {
    const page = pages[route] || pages.products;
    if (route === 'contact' || route === 'services/network') return renderServiceNetworkPage(page);
    if (route === 'about') return renderAboutPage(page);
    if (route === 'search') return renderSearchPage(page);
    const isOverview = page.type === 'overview';
    return `
      <section class="v21-hero ${isOverview ? 'v21-hero--overview' : ''}" style="--hero-img:url('${page.image}')">
        <div class="v21-hero-copy reveal visible">
          ${renderBreadcrumb(page)}
          <p class="eyebrow">${esc(page.eyebrow)}</p>
          ${textNode('h1', page.title)}
          ${textNode('p', page.lead, 'v21-lead')}
          <div class="v21-hero-actions">
            <a href="#contact" class="btn primary" data-zh="获取方案" data-en="Get Solution">${lang() === 'en' ? 'Get Solution' : '获取方案'}</a>
            <a href="#/products" class="btn ghost-dark" data-nav="products" data-zh="查看产品" data-en="View Products">${lang() === 'en' ? 'View Products' : '查看产品'}</a>
          </div>
        </div>
        ${isOverview ? '' : `<div class="v21-hero-visual reveal visible"><img src="${page.image}" alt="${esc(pick(page.title))}" loading="lazy" /></div>`}
      </section>
      <main class="v21-content">
        ${renderMetrics(page.metrics)}
        ${renderChildren(page)}
        ${renderFinalProducts(page)}
        ${page.features ? renderTextList(tx('核心能力', 'Core Capabilities'), page.features, page, 'feature') : ''}
        ${page.specs ? renderTextList(tx('交付要点', 'Delivery Notes'), page.specs, page, 'spec') : ''}
        ${!isOverview ? renderRelated(page) : ''}
        <section class="sub-page-footer v21-footer-cta reveal visible">
          <div class="sub-page-footer-inner">
            <div class="sub-footer-text">
              <strong data-zh="让工程师为你的工艺做一次判断" data-en="Let our engineers assess your process">${lang() === 'en' ? 'Let our engineers assess your process' : '让工程师为你的工艺做一次判断'}</strong>
              <p data-zh="提供材料、管径、洁净等级、节拍或自动化需求，HEATIX 将给出初步方案方向。" data-en="Share material, diameter, cleanliness level, takt, or automation needs. HEATIX will provide an initial solution direction.">${lang() === 'en' ? 'Share material, diameter, cleanliness level, takt, or automation needs. HEATIX will provide an initial solution direction.' : '提供材料、管径、洁净等级、节拍或自动化需求，HEATIX 将给出初步方案方向。'}</p>
            </div>
            <div class="sub-footer-actions">
              <a href="#contact" class="btn primary" data-zh="联系 HEATIX" data-en="Contact HEATIX">${lang() === 'en' ? 'Contact HEATIX' : '联系 HEATIX'}</a>
              <a href="#/" data-nav="home" class="btn ghost-dark" data-zh="返回首页" data-en="Back to Home">${lang() === 'en' ? 'Back to Home' : '返回首页'}</a>
            </div>
          </div>
        </section>
      </main>`;
  }

  window.V21_PAGES = pages;
  window.renderV21Page = function renderV21Page(route, target) {
    const shell = target || document.getElementById('v21PageShell');
    if (!shell) return;
    shell.innerHTML = renderPage(route);
  };
})();
