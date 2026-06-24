import type { Product, Artisan, Article, SectionConfig, StatItem, ProcessStep, Testimonial } from "../design-system/types";

// ── Image Registry ────────────────────────────────────────────────────────────

const u = (id: string, w = 1200, h?: number) =>
  `https://images.unsplash.com/photo-${id}?w=${w}${h ? `&h=${h}` : ""}&fit=crop&auto=format&q=82`;

export const IMGS = {
  hero:      { url: u("1776917983194-9d5c73b1ec16", 1920), alt: "Misty terraced mountains, rural Yunnan" },
  loom:      { url: u("1707978932202-751b08324daf", 960), alt: "Ancient wooden weaving loom with silk threads" },
  artisan2:  { url: u("1593671186131-d58817e7dee0", 960), alt: "Artisan standing in traditional workshop" },
  village:   { url: u("1769931437604-37d970acfbf6", 1400), alt: "Misty mountain village, Guizhou province" },
  pillars:   { url: u("1774979131345-3ba6666d62c1", 1400), alt: "Towering stone pillars in morning mist" },
  process:   { url: u("1774979130933-cf40d82185b4", 1400), alt: "Sandstone formations rise from valley mist" },
  river:     { url: u("1779437651154-b08971da294f", 1400), alt: "Karst mountains above the Li River" },
  product1:  { url: u("1758542988969-39a10168b2ce", 800), alt: "Handcrafted tote with traditional brocade weave" },
  product2:  { url: u("1604690078253-f73b6fbfcbd1", 800), alt: "Deep indigo woven textile, batik technique" },
  product3:  { url: u("1705290304455-35ffb433f560", 800), alt: "Layered woven cloth in natural earth tones" },
  texture:   { url: u("1565539433134-f41a89c7346e", 1200), alt: "Fine woven grey textile texture" },
  linen:     { url: u("1518019671582-55004f1bc9ab", 700), alt: "Natural linen draped in soft light" },
  indigo:    { url: u("1770795263576-7f990a4650b5", 700), alt: "Close-up of deep blue indigo denim fabric" },
  landscape2: { url: u("1779437651138-06ff4c2c2f10", 1400), alt: "Winding karst river valley in morning mist" },
};

// ── Artisans ──────────────────────────────────────────────────────────────────

export const artisans: Record<string, Artisan> = {
  "chen-lihua": {
    slug: "chen-lihua",
    name: "Chen Lihua",
    chineseName: "陈丽华",
    age: 64,
    village: "Xizhou Village",
    province: "Yunnan",
    technique: "Bai Minority Brocade",
    yearsExperience: 47,
    bio: {
      en: "Born into the last generation of master weavers in Xizhou, Chen Lihua learned the ancient Bai brocade on her grandmother's loom at age seven. Her patterns—geometric birds and flowering vines—are a living vocabulary passed from woman to woman for three hundred years. She weaves in silence, she says, because the threads already know what they want to become.",
      zh: "陈丽华生于西州最后一代织造大师之家，七岁便在祖母的织机上学习古老的白族锦缎。她的图案——几何鸟纹与花藤——是三百年来女性口口相传的活语言。她说，她在寂静中织造，因为丝线自知所往。",
    },
    honors: ["Living Heritage Practitioner (Yunnan Province, 2019)", "National Arts and Crafts Master (2022)"],
    portrait: IMGS.loom,
    workImages: [IMGS.product1, IMGS.texture],
  },
  "wang-yuzhen": {
    slug: "wang-yuzhen",
    name: "Wang Yuzhen",
    chineseName: "王玉珍",
    age: 71,
    village: "Langde Upper Village",
    province: "Guizhou",
    technique: "Miao Batik Resist-Dyeing",
    yearsExperience: 55,
    bio: {
      en: "Wang Yuzhen is considered the finest practitioner of cold-wax batik in all of Guizhou. Her indigo vats—fed with plants she grows herself—have never been emptied in forty years. Each cloth she creates takes between sixty and ninety days to complete. In 2021, the Chinese government designated her a Living National Treasure. She declined the honorary plaque and asked instead for new vats.",
      zh: "王玉珍被誉为贵州冷蜡蜡染技艺最杰出的传承者。她的靛蓝染缸以自种植物为料，四十年来从未清空。她的每件织物历时六十至九十天方可完成。2021年，中国政府授予她【国家非物质文化遗产传承人】称号。她婉拒了荣誉匾额，只请求添置新的染缸。",
    },
    honors: ["Living National Treasure (China, 2021)", "UNESCO Intangible Heritage Nominee (2023)"],
    portrait: IMGS.artisan2,
    workImages: [IMGS.product2, IMGS.indigo],
  },
  "liu-meiying": {
    slug: "liu-meiying",
    name: "Liu Meiying",
    chineseName: "刘梅英",
    age: 58,
    village: "Tongdao County",
    province: "Hunan",
    technique: "Dong Minority Back-Strap Loom",
    yearsExperience: 51,
    bio: {
      en: "At 58, Liu Meiying is the youngest master in the Muben network. She learned the Dong back-strap loom at four years old, weaving alongside her mother and aunts in the village courtyard. She has never owned a sewing machine. Her textiles are built entirely from cultivated cotton dyed with persimmon tannin and walnut shell pigment—materials gathered from her own land.",
      zh: "58岁的刘梅英是木本网络中最年轻的大师。她四岁起跟随母亲和姑姑在村院中学习侗族腰机织造，从未拥有过一台缝纫机。她的织物完全由自种棉花制成，以柿子单宁和核桃壳色素染色——皆取自自家土地。",
    },
    honors: ["Hunan Provincial Intangible Heritage Inheritor (2020)"],
    portrait: IMGS.village,
    workImages: [IMGS.product3, IMGS.linen],
  },
};

// ── Products ──────────────────────────────────────────────────────────────────

export const products: Record<string, Product> = {
  "brocade-mountain-tote": {
    id: "SL-2024-001",
    slug: "brocade-mountain-tote",
    edition: "Edition 1 of 1",
    productType: "one-of-one",
    name: { en: "Brocade Mountain Tote", zh: "锦绣山河托特包" },
    description: {
      en: "A structured tote woven on Chen Lihua's 1940s floor loom over 94 days. The geometric mountain motif is an original Bai pattern—each diamond represents a peak in the Cangshan range visible from the artisan's window. Interior lined with undyed local cotton. No two threads the same color.",
      zh: "这款结构托特包由陈丽华在1940年代的落地织机上历时94天织就。几何山纹图案是原创白族纹样——每个菱形代表苍山山脉中艺人窗外可见的一座山峰。内衬未染色当地棉布，无两根线颜色相同。",
    },
    artisanSlug: "chen-lihua",
    village: "Xizhou Village",
    province: "Yunnan",
    technique: "Bai Minority Brocade Weave",
    materials: { en: "Hand-spun raw silk, natural indigo, iron mordant, walnut dye", zh: "手纺生丝，天然靛蓝，铁媒染，核桃染料" },
    creationDays: 94,
    price: 98,
    currency: "USD",
    images: [IMGS.product1, IMGS.texture],
    category: "bag",
    collectionSlug: "mountain-archive-2024",
    available: true,
    year: 2024,
  },
  "indigo-cloud-wrap": {
    id: "SL-2024-007",
    slug: "indigo-cloud-wrap",
    edition: "Edition 1 of 1",
    productType: "one-of-one",
    name: { en: "Indigo Cloud Wrap", zh: "靛蓝云卷披肩" },
    description: {
      en: "Drawn from Wang Yuzhen's 40-year indigo vat using the cold-wax resist method perfected by Miao artisans over two centuries. The cloud formations are not printed but resist-dyed: wax is applied by hand, the cloth submerged, the wax cracked to allow seepage. No two pieces emerge alike.",
      zh: "取自王玉珍四十年靛蓝染缸，采用苗族工匠两百年间锤炼的冷蜡防染技法。云纹并非印染而成，而是防染所得：手工上蜡，布料浸染，裂蜡渗色。每件成品独一无二。",
    },
    artisanSlug: "wang-yuzhen",
    village: "Langde Upper Village",
    province: "Guizhou",
    technique: "Miao Batik Resist-Dyeing",
    materials: { en: "Hand-spun cotton, 40-year cold-wax vat, wild Indigofera tinctoria", zh: "手纺棉，四十年冷蜡染缸，野生木蓝" },
    creationDays: 61,
    price: 85,
    currency: "USD",
    images: [IMGS.product2, IMGS.indigo],
    category: "scarf",
    collectionSlug: "mountain-archive-2024",
    available: true,
    year: 2024,
  },
  "earth-loom-textile": {
    id: "SL-2024-012",
    slug: "earth-loom-textile",
    edition: "Edition 1 of 1",
    productType: "one-of-one",
    name: { en: "Earth & Loom Textile", zh: "大地与机布" },
    description: {
      en: "Woven by Liu Meiying on a back-strap loom unchanged in design for seven hundred years. The warp tension is maintained entirely by the weaver's body—she leans into the cloth as she creates it. The brown-to-amber gradient is achieved through sequential persimmon tannin baths, each lasting three days.",
      zh: "刘梅英以七百年未变的腰机织造，经线张力全凭织者身体维持——她在织造中向织物倾身。棕色至琥珀色的渐变由多次柿子单宁浸染实现，每次历时三日。",
    },
    artisanSlug: "liu-meiying",
    village: "Tongdao County",
    province: "Hunan",
    technique: "Dong Minority Back-Strap Loom",
    materials: { en: "Cultivated cotton, persimmon tannin, walnut shell pigment, spring water", zh: "自种棉，柿子单宁，核桃壳色素，山泉水" },
    creationDays: 78,
    price: 79,
    currency: "USD",
    images: [IMGS.product3, IMGS.linen],
    category: "textile",
    collectionSlug: "mountain-archive-2024",
    available: true,
    year: 2024,
  },
};

// ── Articles ──────────────────────────────────────────────────────────────────

export const articles: Record<string, Article> = {
  "last-indigo-vat": {
    slug: "last-indigo-vat",
    title: { en: "The Last Indigo Vat in Guizhou", zh: "贵州最后的靛蓝染缸" },
    excerpt: { en: "Wang Yuzhen has not let her vat go cold in forty years. We spent five days in Langde documenting what may be the oldest continuous cold-wax indigo practice in the province.", zh: "王玉珍的染缸四十年未曾冷却。我们在朗德度过了五天，记录这可能是全省最古老的持续冷蜡靛蓝技艺。" },
    category: "Field Notes",
    date: "June 12, 2024",
    readTime: 8,
    coverImage: IMGS.pillars,
    author: "Muben Editorial",
  },
  "three-hundred-stitches": {
    slug: "three-hundred-stitches",
    title: { en: "Three Hundred Stitches per Square Centimeter", zh: "每平方厘米三百针" },
    excerpt: { en: "A close study of Miao counted-thread embroidery: its mathematical precision, its symbolic grammar, and why it cannot be replicated by machine.", zh: "深入研究苗族数纱刺绣：其数学精准性、象征语法，以及机器无法复制的原因。" },
    category: "Craft Archive",
    date: "April 3, 2024",
    readTime: 11,
    coverImage: IMGS.linen,
    author: "Dr. Lin Wei",
  },
  "grammar-of-the-loom": {
    slug: "grammar-of-the-loom",
    title: { en: "Liu Meiying and the Grammar of the Loom", zh: "刘梅英与织机的语法" },
    excerpt: { en: "At 58, Liu Meiying is the youngest master in our network. She learned the Dong back-strap loom at four years old. She has never owned a sewing machine.", zh: "58岁的刘梅英是我们网络中最年轻的大师。她四岁学习侗族腰机织造，从未拥有过缝纫机。" },
    category: "Artisan Profile",
    date: "February 28, 2024",
    readTime: 6,
    coverImage: IMGS.river,
    author: "Muben Editorial",
  },
};

// ── Shared Section Data ───────────────────────────────────────────────────────

export const impactStats: StatItem[] = [
  { number: "47", label: { en: "Master Artisans", zh: "位大师" }, sub: { en: "Active in our network", zh: "活跃于我们的网络" } },
  { number: "12", label: { en: "Villages", zh: "个村庄" }, sub: { en: "Across 5 provinces", zh: "遍布5个省份" } },
  { number: "23", label: { en: "Craft Techniques", zh: "种工艺技法" }, sub: { en: "Preserved since 2019", zh: "自2019年起传承" } },
  { number: "100%", label: { en: "Handmade", zh: "纯手工" }, sub: { en: "No machines, ever", zh: "永不使用机器" } },
];

export const processSteps: ProcessStep[] = [
  { num: "一", numZh: "一", en: "Raw Material", zh: "原料采集", desc: { en: "Wild mulberry silk from mountain sericulture, natural indigo from Indigofera tinctoria, and hand-spun cotton gathered by the artisan herself.", zh: "来自山地蚕桑的野生桑蚕丝，木蓝所产天然靛蓝，以及艺人亲手纺制的棉线。" } },
  { num: "二", numZh: "二", en: "Natural Dyeing", zh: "草木染色", desc: { en: "Colors drawn from plants: weld for gold, persimmon tannin for brown, iron-mordanted indigo for deep blue. Each dye bath takes three to five days.", zh: "色彩取自植物：木犀草染金，柿子单宁染棕，铁媒靛蓝染深蓝。每次染浴历时三至五天。" } },
  { num: "三", numZh: "三", en: "Thread Preparation", zh: "纺纱整经", desc: { en: "Threads are hand-twisted, tensioned on the warping frame, and ordered by count. This alone may take two weeks for a single piece.", zh: "丝线手捻成纱，张紧于整经架，按数排列。仅此工序，一件作品便需两周。" } },
  { num: "四", numZh: "四", en: "Weaving", zh: "手工织造", desc: { en: "On a back-strap or floor loom unchanged for centuries. The weaver works six hours per day, producing three to ten centimeters of finished cloth.", zh: "使用百年未变的腰机或落地织机。织者每日工作六小时，完成三至十厘米成布。" } },
  { num: "五", numZh: "五", en: "Finishing", zh: "后整理", desc: { en: "The cloth is washed in mountain spring water, pressed with river stones, and rested for seven days before it may be cut or assembled.", zh: "织物以山泉水洗涤，以河石熨平，静置七日，方可裁剪或拼合。" } },
  { num: "六", numZh: "六", en: "Authentication", zh: "溯源认证", desc: { en: "Each piece is documented with maker, technique, materials, creation dates, and GPS coordinates of origin. A provenance certificate is hand-signed by the artisan.", zh: "每件作品均记录制作者、工艺、材料、制作日期及原产地GPS坐标，附艺人亲签的溯源证书。" } },
];

export const testimonials: Testimonial[] = [
  { quote: { en: "I have handled textiles in sixty countries. Nothing I have encountered carries the weight of history the way a Muben piece does. It is not clothing—it is archaeology you can wear.", zh: "我在六十个国家接触过织物。没有任何东西像木本作品那样承载历史的分量。这不是服装——这是可以穿戴的考古。" }, attribution: "Isabelle Moreau", role: "Senior Curator, Musée des Arts Décoratifs, Paris" },
  { quote: { en: "Our home has seven Muben pieces. Each one introduces itself differently depending on the light. My daughter asks about the women who made them. That, I think, is the point.", zh: "我家有七件木本作品。每件都随光线变化呈现不同面貌。我女儿总问起制作它们的女性。我想，这正是其意义所在。" }, attribution: "Michael Chen", role: "Collector, Hong Kong" },
  { quote: { en: "In thirty years of sourcing for major fashion houses, I have never seen technique at this level paired with this level of cultural integrity. Muben is operating in a category of one.", zh: "从事高级时装采购三十年，我从未见过如此高超的技艺与如此完整的文化内涵并存。木本独树一帜。" }, attribution: "Kenji Tanaka", role: "Independent Textile Consultant, Tokyo" },
];

export const pressQuotes = [
  { pub: "Financial Times", quote: "Redefining what a luxury brand can mean in the 21st century." },
  { pub: "Vogue", quote: "The most important cultural fashion project to emerge from China in a generation." },
  { pub: "The Guardian", quote: "Not a shop. Not a gallery. Something altogether more necessary." },
  { pub: "Le Monde", quote: "La mémoire vivante des textiles de Chine." },
  { pub: "Wallpaper*", quote: "Where craft becomes conscience." },
];

// ── Homepage Config ───────────────────────────────────────────────────────────

export const homepageConfig: SectionConfig[] = [
  {
    id: "home-hero",
    type: "hero-banner",
    theme: "dark",
    layout: "fullscreen",
    data: {
      tagline: { en: "木本 · Nature. Origin. Craft.", zh: "木本传承" },
      title: { en: "Where Thread\nBecomes Memory", zh: "织线\n化为记忆" },
      subtitle: { en: "Est. 2019 · Yunnan · Guizhou · Hunan", zh: "2019年创立 · 云南 · 贵州 · 湖南" },
      image: IMGS.hero,
      cta: { label: { en: "Explore the Collection", zh: "探索藏品" }, href: "#/collection" },
    },
  },
  {
    id: "home-manifesto",
    type: "manifesto",
    theme: "light",
    data: {
      quote: { en: '"Every weave carries the breath of the woman who made it. Every color holds the memory of a mountain. We do not sell objects—we pass on lives."', zh: '"每一道织纹都承载着织者的气息。每一种颜色都蕴藏着山的记忆。我们不售卖物品——我们传递生命。"' },
      attribution: { en: "Muben Cultural Heritage Foundation · Yunnan, China", zh: "木本文化遗产基金会 · 中国云南" },
    },
  },
  {
    id: "home-artisan-1",
    type: "artisan-profile",
    theme: "light",
    layout: "portrait-left",
    data: { artisanSlug: "chen-lihua" },
  },
  {
    id: "home-artisan-2",
    type: "artisan-profile",
    theme: "warm",
    layout: "portrait-right",
    data: { artisanSlug: "wang-yuzhen" },
  },
  // ── Process of creation ─────────────────────────────────────────────────────
  {
    id: "home-process",
    type: "process-timeline",
    theme: "dark",
    data: {
      label: { en: "How Each Piece Is Made", zh: "制作过程" },
      title: { en: "Six Acts of Creation", zh: "六幕创作" },
    },
  },

  // ── Curated collection ──────────────────────────────────────────────────────
  {
    id: "home-collection",
    type: "product-showcase",
    theme: "light",
    layout: "grid-3",
    data: {
      label: { en: "New Arrivals", zh: "新作" },
      title: { en: "The Collection", zh: "藏品系列" },
      subtitle: { en: "Each piece is made once, by one artisan, for one home. From $79 — handwoven, natural-dyed, certified.", zh: "每件作品仅制一次。79美元起——全手工，天然染色，附证书。" },
      productSlugs: ["brocade-mountain-tote", "indigo-cloud-wrap", "earth-loom-textile"],
    },
  },

  // ── Heritage origins map ────────────────────────────────────────────────────
  {
    id: "home-map",
    type: "heritage-map",
    theme: "dark",
    data: {
      label: { en: "Where the Craft Lives", zh: "工艺的故土" },
      title: { en: "Three Provinces,\nCenturies of Tradition", zh: "三省，数百年传承" },
    },
  },

  // ── Impact numbers ──────────────────────────────────────────────────────────
  {
    id: "home-impact",
    type: "impact-metrics",
    theme: "dark",
    data: {
      label: { en: "Living Heritage", zh: "活态遗产" },
      title: { en: "Craft as Conservation", zh: "工艺即保护" },
      body: { en: "Of the 1,557 intangible cultural heritage textile techniques registered by the Chinese government, fewer than 200 have active practitioners under the age of sixty. At Muben, every purchase is a direct act of cultural preservation.", zh: "在中国政府登记的1,557项非物质文化遗产纺织技艺中，不足200项拥有60岁以下的活跃传承人。在木本，每一次购买都是一次直接的文化保护行为。" },
    },
  },

  // ── Sustainability ──────────────────────────────────────────────────────────
  {
    id: "home-sustainability",
    type: "sustainability-section",
    theme: "warm",
    data: {
      label: { en: "Our Commitment", zh: "我们的承诺" },
      title: { en: "Made to Outlast Trends", zh: "超越潮流而造" },
      points: [
        { en: "Every material is natural — silk, cotton, plant-dyed thread harvested from the artisan's own land. Nothing synthetic enters the process.", zh: "每种材料均为天然——丝、棉、来自艺人自家土地的植物染线。无任何合成成分。" },
        { en: "Salvage and repurpose are built into the tradition. Offcuts and remnant threads are worked back into new textiles rather than discarded.", zh: "废料再利用是传统的一部分。边角料和余线重新织入新织物，而非丢弃。" },
        { en: "Each piece is made to last generations, not seasons. These techniques have been tested over centuries; they do not fade in ten washes.", zh: "每件作品为世代而造，而非为季节。这些技艺经历数百年检验，十次清洗后仍不褪色。" },
        { en: "15% of every sale funds apprenticeship wages so the next generation can afford to learn without financial penalty.", zh: "每笔销售的15%用于学徒工资，让下一代无需因经济压力而放弃学艺。" },
      ],
      image: IMGS.process,
    },
  },

  // ── Landscape pause ─────────────────────────────────────────────────────────
  {
    id: "home-landscape",
    type: "landscape-break",
    data: {
      image: IMGS.village,
      caption: { en: "Langde Upper Village · Guizhou Province · 26°N", zh: "朗德上寨 · 贵州省 · 北纬26°" },
    },
  },

  // ── Editorial journal ───────────────────────────────────────────────────────
  {
    id: "home-journal",
    type: "journal-feature",
    theme: "light",
    data: {
      label: { en: "Editorial", zh: "编辑内容" },
      title: { en: "The Journal", zh: "期刊" },
      articleSlugs: ["last-indigo-vat", "three-hundred-stitches", "grammar-of-the-loom"],
    },
  },

  // ── Press + testimonials ────────────────────────────────────────────────────
  {
    id: "home-press",
    type: "press-feature",
    theme: "warm",
    data: { label: { en: "As Seen In", zh: "媒体报道" } },
  },
  {
    id: "home-testimonials",
    type: "testimonials",
    theme: "light",
    data: { label: { en: "Those Who Collect", zh: "收藏者说" } },
  },

  // ── Newsletter ──────────────────────────────────────────────────────────────
  {
    id: "home-newsletter",
    type: "newsletter-signup",
    theme: "charcoal",
    data: {
      title: { en: "Join the Archive", zh: "加入档案馆" },
      body: { en: "New pieces are released without announcement. Subscribe to receive private access, artisan dispatches from the field, and invitations to cultural events.", zh: "新作品无预告发布。订阅以获得私密访问权、艺人田野报道及文化活动邀请。" },
      placeholder: { en: "Your email address", zh: "您的电子邮件" },
    },
  },
];

// ── Collection Page Config ────────────────────────────────────────────────────

export const collectionPageConfig: SectionConfig[] = [
  {
    id: "col-hero",
    type: "hero-banner",
    theme: "dark",
    layout: "centered",
    data: {
      tagline: { en: "2024 Archive", zh: "2024年藏品" },
      title: { en: "Mountain Archive", zh: "山地档案" },
      subtitle: { en: "19 unique works · Yunnan, Guizhou, Hunan · All handmade", zh: "19件独特作品 · 云南、贵州、湖南 · 全手工制作" },
      image: IMGS.texture,
    },
  },
  {
    id: "col-gallery",
    type: "collection-gallery",
    theme: "light",
    data: {
      title: { en: "All Works", zh: "全部作品" },
      filters: ["All", "Bags", "Scarves & Wraps", "Textiles", "Home"],
    },
  },
  {
    id: "col-sustainability",
    type: "sustainability-section",
    theme: "warm",
    data: {
      label: { en: "Our Commitment", zh: "我们的承诺" },
      title: { en: "Built to Last Centuries", zh: "为世纪而造" },
      points: [
        { en: "15% of every sale funds apprenticeship wages for next-generation artisans.", zh: "每笔销售的15%用于资助下一代艺人的学徒工资。" },
        { en: "All materials are natural, locally sourced, and biodegradable.", zh: "所有材料均为天然、本地采购且可生物降解。" },
        { en: "Zero synthetic dyes. Zero machines. Zero compromises.", zh: "零合成染料。零机器。零妥协。" },
        { en: "We document every technique so future generations can revive them.", zh: "我们记录每一种技艺，让未来的世代能够复兴它们。" },
      ],
      image: IMGS.process,
    },
  },
  {
    id: "col-newsletter",
    type: "newsletter-signup",
    theme: "dark",
    data: {
      title: { en: "Be First to Know", zh: "抢先获知" },
      body: { en: "New works are released privately. Join the archive for early access.", zh: "新作品私密发布。加入档案馆以获得提前访问权。" },
      placeholder: { en: "Your email", zh: "您的邮箱" },
    },
  },
];

// ── Artisan Page Config ───────────────────────────────────────────────────────

export function artisanPageConfig(slug: string): SectionConfig[] {
  return [
    {
      id: "art-hero",
      type: "hero-banner",
      theme: "charcoal",
      layout: "split-left",
      data: { artisanSlug: slug, tagline: { en: "Master Artisan", zh: "大师级艺人" } },
    },
    {
      id: "art-profile",
      type: "artisan-profile",
      theme: "light",
      layout: "portrait-left",
      data: { artisanSlug: slug, expanded: true },
    },
    {
      id: "art-works",
      type: "product-showcase",
      theme: "warm",
      layout: "grid-3",
      data: {
        label: { en: "Works by This Artisan", zh: "艺人作品" },
        title: { en: "The Archive", zh: "藏品档案" },
        subtitle: { en: "Each piece is unique. Once acquired, it leaves the archive.", zh: "每件作品独一无二。一旦被收藏，即从档案馆离开。" },
        artisanSlug: slug,
      },
    },
    {
      id: "art-process",
      type: "process-timeline",
      theme: "dark",
      data: { label: { en: "Her Process", zh: "她的工艺过程" }, title: { en: "How She Makes", zh: "如何制作" } },
    },
    {
      id: "art-newsletter",
      type: "newsletter-signup",
      theme: "charcoal",
      data: {
        title: { en: "Follow This Artisan", zh: "关注这位艺人" },
        body: { en: "Receive dispatch when new works by this artisan are available.", zh: "当这位艺人有新作品时，第一时间收到通知。" },
        placeholder: { en: "Your email", zh: "您的邮箱" },
      },
    },
  ];
}
