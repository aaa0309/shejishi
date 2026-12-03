export const profile = {
  name: "陈中梁",
  en: "CHEN ZHONGLIANG",
  role: "平面设计师 / 品牌视觉 / 企业传播",
  location: "中国-湖北",
  email: "1139073622@qq.com",
  phone: "176 0724 0566",
  wechat: "yunbian780",
  availability: "可接 2026 年新项目",
  intro:
    "我是陈中梁，一名专注品牌与企业视觉的平面设计师。近三年来，我的工作横跨画册、产品手册、折页、海报与展架、logo、电商详情页以及 VI 与展会物料，累计印刷近万册，习惯把设计从版面一直跟到印厂落地。",
  intro2:
    "我擅长把专业的、参数化的内容梳理成清晰的信息层级，也相信好设计必须能被复用：通过模板化与素材库，我把物料复用率做到 70%，设计成本降低 25%，日常工时缩短 40%。同时我负责过公众号与小红书的企业内容视觉，6 个月把账号做到 1 万粉，单篇最高曝光 3 万+。在我看来，视觉不是装饰，而是让品牌被看懂、被信任、被转化的工具。",
};

export const nav = [
  { id: "about", index: "01", label: "关于" },
  { id: "work", index: "02", label: "项目" },
  { id: "capabilities", index: "03", label: "优势" },
  { id: "contact", index: "04", label: "联系" },
];

export const stats = [
  { value: 3, suffix: "年", label: "平面设计经验" },
  { value: 9000, suffix: "", label: "册印刷落地" },
  { value: 12, suffix: "", label: "套展会物料" },
  { value: 40, suffix: "%", label: "素材库提效" },
];

export const roles = [
  {
    period: "2025.09 — 2026.03",
    title: "武汉易思达科技 · 平面设计师",
    meta: "产品手册 / 全媒介视觉 / 社媒内容",
  },
  {
    period: "2023.06 — 2025.07",
    title: "国网电力科学研究院武汉南瑞 · 平面设计师",
    meta: "企业画册 / 活动视觉 / 品牌物料",
  },
  {
    period: "2019.09 — 2023.06",
    title: "武汉晴川学院 · 产品设计 本科",
    meta: "设计工程学院 / NCDA 省级三等奖 · 米兰设计周省级二等奖",
  },
];

export const projects = [
  {
    id: "nari-annual",
    index: "01",
    title: "南瑞 2024 企业画册",
    cn: "NARI ANNUAL REPORT",
    tags: ["企业画册", "印刷落地"],
    year: "2025",
    image: "/media/project-01.webp",
    gallery: Array.from(
      { length: 19 },
      (_, i) => `/media/nari-annual/${String(i + 1).padStart(2, "0")}.webp`,
    ),
    alt: "南瑞 2024 年度企业画册：深色背景与蓝色企业画册封面、数据图表",
    role: "主设计师 / 内容梳理 / 印刷对接",
    summary:
      "一周内完成 56 页企业画册：先把各部门材料梳理成可读的章节结构，再以“科技蓝 + 极简白”建立图表、图片与文字的层级。印刷 5,000 册用于企业汇报，并被省级能源局官方转载。",
    deliverables: ["内容结构", "版式设计", "印刷对接"],
  },
  {
    id: "eastar-signal",
    index: "02",
    title: "易思达 产品视觉线",
    cn: "EASTAR SIGNAL SYSTEM",
    tags: ["产品手册", "视觉规范"],
    year: "2025",
    image: "/media/project-02.webp",
    gallery: Array.from(
      { length: 9 },
      (_, i) => `/media/eastar-manual/${String(i + 1).padStart(2, "0")}.webp`,
    ),
    alt: "易思达产品视觉系统：米白纸面、蓝色 SIGNAL 大字与三本产品手册",
    role: "主设计师 / 视觉规范",
    summary:
      "产品视觉线陈旧、线上转化低于行业均值。制定“科技蓝 + 极简白”品牌色系，为人工智能、集成电路、无线电三条产品线设计系列海报与详情页，并输出视觉规范手册，统一后续设计标准。线上询盘量增长 35%，客诉率下降 60%。",
    deliverables: ["品牌色系", "产品手册", "视觉规范"],
  },
];

export const studies = [
  {
    id: "fold-leaf",
    index: "03",
    title: "折页与单页",
    cn: "FOLD & LEAF",
    tags: ["三折页", "四折页", "单页"],
    year: "2024 — 2026",
    image: "/media/study-fold.webp",
    gallery: Array.from(
      { length: 6 },
      (_, i) => `/media/fold-leaf/${String(i + 1).padStart(2, "0")}.webp`,
    ),
    alt: "折页与单页方向稿：米白纸面上的 FOLD 字样与折页结构示意",
    role: "版式设计 / 印刷对接",
    summary:
      "把企业介绍、产品参数与活动信息压缩进三折、四折和单页：先确定展开后的阅读顺序，再控制折线两侧的视觉重量，最后跟纸张、工艺和印厂落地。",
    deliverables: ["折页结构", "信息层级", "印刷文件"],
  },
  {
    id: "poster-display",
    index: "04",
    title: "海报与展架",
    cn: "POSTER & DISPLAY",
    tags: ["活动海报", "易拉宝", "展架"],
    year: "2023 — 2026",
    image: "/media/study-poster.webp",
    gallery: Array.from(
      { length: 10 },
      (_, i) => `/media/poster-display/${String(i + 1).padStart(2, "0")}.webp`,
    ),
    alt: "海报与展架方向稿：深色背景上的米白海报、红色色块与竖版展架",
    role: "主视觉 / 物料延展",
    summary:
      "同一套主视觉延展到海报、易拉宝、展架与现场导视：远看要有识别度，近看要能读完信息；同时按喷绘、写真与不同尺寸调整字号和出血。",
    deliverables: ["主视觉", "物料延展", "现场落地"],
  },
  {
    id: "logo-identity",
    index: "05",
    title: "Logo 与标识",
    cn: "MARK & IDENTITY",
    tags: ["Logo", "标识", "VI 基础"],
    year: "2024 — 2026",
    image: "/media/study-logo.webp",
    gallery: Array.from(
      { length: 7 },
      (_, i) => `/media/logo-identity/${String(i + 1).padStart(2, "0")}.webp`,
    ),
    alt: "Logo 与标识方向稿：黑色网格上的红色圆形标志与 MARK 字样",
    role: "标识设计 / 品牌基础",
    summary:
      "从品牌名称、业务关键词与应用场景出发，完成标志图形、标准字、比例、留白与黑白稿，再延伸到名片、工牌、门头与展会背板。",
    deliverables: ["标志图形", "标准字", "基础规范"],
  },
  {
    id: "ecommerce-detail",
    index: "06",
    title: "电商详情页",
    cn: "E-COMMERCE PAGE",
    tags: ["详情页", "产品视觉", "转化"],
    year: "2025 — 2026",
    image: "/media/study-ecommerce.webp",
    gallery: Array.from(
      { length: 7 },
      (_, i) => `/media/ecommerce-detail/${String(i + 1).padStart(2, "0")}.webp`,
    ),
    alt: "电商详情页方向稿：三张米白商品页面、红色标签与 DETAIL 大字",
    role: "页面设计 / 产品视觉",
    summary:
      "把产品参数翻译成购买理由：首屏建立卖点，中段用场景与对比解释差异，末段用参数、资质与售后建立信任；保持品牌色与字体在长页面里的连续性。",
    deliverables: ["首屏卖点", "场景拆解", "参数与信任"],
  },
];

export const capabilities = [
  {
    index: "01",
    title: "企业画册",
    desc: "从 36P 到 56P，先梳理内容结构，再建立图表、图片与文字的阅读节奏；熟悉印刷文件、纸张与工艺对接。",
    tags: ["内容梳理", "版式", "印刷"],
  },
  {
    index: "02",
    title: "品牌视觉",
    desc: "把企业色、字体、图形与图片规范整理成可复用的模板，让多部门在同一套视觉里工作。",
    tags: ["VI 规范", "品牌色", "模板"],
  },
  {
    index: "03",
    title: "产品手册",
    desc: "把 AI、集成电路、无线电等技术信息翻译成客户能快速理解的图表与版式，统一产品线的视觉语言。",
    tags: ["技术可视化", "产品手册", "信息图"],
  },
  {
    index: "04",
    title: "活动物料",
    desc: "主视觉、邀请函、展位、易拉宝、展架；从提案到现场落地，控制预算与工期。",
    tags: ["主视觉", "展位", "物料"],
  },
  {
    index: "05",
    title: "社媒内容",
    desc: "公众号排版、小红书图文矩阵与内容模板；理解平台节奏，用数据复盘下一次内容。",
    tags: ["公众号", "小红书", "内容模板"],
  },
  {
    index: "06",
    title: "印刷与成本",
    desc: "用模板复用、素材库与标准化流程减少重复劳动；在预算内选择纸张、工艺与装订。",
    tags: ["工艺", "成本", "流程"],
  },
];

export const socials = [];
