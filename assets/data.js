/* data.js — Single source of truth for Chen Ju's homepage (built 2026-12-29)
   Derived from Homepage_Redesign_Pack_20261228 (02_公开论文与学术履历标准数据源.md),
   with author-list corrections from the audited v4 ledger (see 03/authors cross-check). */

const PROFILE = {
  name: "Chen Ju",
  nameZh: "鞠陈",
  role: "Research Scientist & Technical Lead (Alibaba Star), Future Life Laboratory, Alibaba",
  location: "Hangzhou, China",
  emails: ["cju" + ".void" + "@" + "gmail" + "." + "com"],
  links: [
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=b2jNn10AAAAJ" },
    { label: "ORCID", url: "https://orcid.org/0000-0001-8472-7677", text: "0000-0001-8472-7677" },
    { label: "DBLP", url: "https://dblp.org/pid/221/1300.html", text: "dblp.org/pid/221/1300.html" }
  ],
  interests: [
    "Token Orchestration Toward Recursive Self-Improvement (Token RSI)",
    "Multimodal Foundation Models & Native Alignment",
    "Video Understanding & Generation",
    "Multimodal Agentic Systems"
  ],
  bio: [
    "I joined Alibaba through the <strong>Alibaba Star</strong> Flagship Talent Program as a Research Scientist and Technical Lead, leading a 10-person algorithm team focusing on multimodal foundation models and agentic systems across native audio-visual-language pre-training, unified understanding &amp; generation, and closed-loop self-evolution. From 2025 to 2026, I led the <a href=\"https://arxiv.org/abs/2602.13704\" target=\"_blank\" rel=\"noopener\">Pailitao-VL</a> work (Industry Thousand-GPU Flagship Technical Report, serving hundred-million-scale daily requests), which received the <strong>Alibaba Technical Breakthrough Award</strong> and earned me the <em>Outstanding Star</em> award. To date, I am fortunate to have 27+ papers accepted at top-tier conferences and journals (17+ CCF-A/ECCV), and I hope to have played a small part in advancing AGI.",
    "From 2024 to 2026, I completed a Joint Industry–Academia Postdoctoral Fellowship (rated <strong>“Excellent”</strong>) at the State Key Laboratory of CAD&amp;CG, Zhejiang University with Alibaba, advancing native architectures, token orchestration, and self-evolving paradigms deployed across hundred-million-scale industrial scenarios. I was also recognized as a <strong>Senior Engineer, Zhejiang Province</strong> and <strong>Hangzhou High-Level Talent</strong>.",
    "I received my Ph.D. from Shanghai Jiao Tong University in 2024. During my Ph.D., my first-author paper <a href=\"https://arxiv.org/abs/2112.04478\" target=\"_blank\" rel=\"noopener\">EVL</a> was recognized as an <a href=\"https://openalex.org/W4312480274\" target=\"_blank\" rel=\"noopener\"><strong>OpenAlex Top 0.4% High-Impact Paper</strong></a> and a <a href=\"https://resources.paperdigest.org/2023/09/most-influential-eccv-papers-2023-09/\" target=\"_blank\" rel=\"noopener\"><strong>Top-15 Most Influential ECCV 2022 Paper</strong></a>. I was selected for multiple 2024 Top Talent Programs by Technology Companies (Alibaba Star, Tencent Project UP, Baidu AIDU, etc.). Earlier, I collaborated with the WeChat team at Tencent on Chinese image–text–video–music foundation models (WeCLIP, WeMM, WeMU) and with the PanGu team at Huawei on industrial video understanding and open-vocabulary perception. I received my B.Eng. from the University of Electronic Science and Technology of China in 2018 with the honor of Sichuan Outstanding Graduate."
  ],
};

/* Key metrics for the four-tile contact/metrics row. Google Scholar: Dec 2026 snapshot. */
const GS_METRICS = { citations: "1,940+", hIndex: "19", i10: "21" };
const FLAGSHIP = { name: "EVL", n: "760+", tag: "FWCI 29.0 · OpenAlex Top 0.4%" };
/* One-line positioning statement shown under the role line. */
const TAGLINE = "Building self-evolving multimodal foundation models via Token RSI — from tokens to agents, across data → experience → world.";

/* News — merged under "Latest Highlights"; only milestones NOT already covered by the featured cards. */
const NEWS = [
  { year: "2027", html: "<b>1 paper accepted at a top-tier conference</b> — ICLR." },
  { year: "2026", html: "<b>7 papers accepted at top-tier conferences/journals</b> — CVPR · ACM TOIS · WWW ×2 · IEEE ICIP ×2 · IEEE ICME." },
  { year: "2025", html: "<b>5 papers accepted at top-tier conferences/journals</b> — ICCV · CVPR · IJCV · IEEE ICASSP ×2." },
  { year: "2024", html: "<b>6 papers accepted at top-tier conferences/journals</b> — ECCV ×2 (incl. Turbo, Oral) · CVPR · IJCV · WACV · WWW." },
  { year: "2023", html: "<b>3 papers accepted at top-tier conferences/journals</b> — NeurIPS · CVPR · IEEE TMM." },
  { year: "2022", html: "<b>2 papers accepted at top-tier conferences/journals</b> — ECCV · ACM MM." }
];

/* Latest Highlights — featured recent works shown with teaser figures (top of page, order = display order).
   Images live in assets/img/hl/<id>.jpg (extracted from the papers' arXiv figures). */
const FEATURED = ["pailitao", "triad", "primitok", "spsr", "folder", "exploremore"];

/* Four technical areas (order matters: Area 1 -> Area 4). */
/* Five research interests — 5 boxes at the top of the Research section.
   Token RSI is the wide (full-width) top box; the other four sit in a 2x2 grid below. */
const RESEARCH_INTERESTS = [
  { title: "Token Orchestration Toward Recursive Self-Improvement (Token RSI)", wide: true,
    desc: "Unlike compact text, image, video, and audio signals are high-dimensional yet semantically sparse. I orchestrate tokens across their full lifecycle — Data (Tokenize · Govern) → Modeling (Pre-Train · Post-Train) → Condensation (Compress · Latent CoT) → Deployment (Scale Deploy · Evaluate) → Data Backflow — and progressively scale closed-loop self-evolution across three horizons: Data → Experience → World." },
  { title: "Multimodal Foundation Models",
    desc: "Pre-Training, Continual-Training, Post-Training, Reasoning, RL, MoE and Interleaved Learning; Data Compression, Distillation and Synthesis." },
  { title: "Audio-Visual-Language Alignment",
    desc: "Contrastive Learning, Unsupervised, Self-Supervised, Weak-Supervised and Semi-Supervised Learning, Multimodal Representation Learning." },
  { title: "Video Understanding & Generation",
    desc: "Clip Retrieval, Captioning and Summarization; Long-Video Detection and Classification; Visual Editing, Conversation-Driven Composition." },
  { title: "Multimodal Applications & Agentic Systems",
    desc: "Open-Vocabulary Perception, Retrieval and Reranking; Multi-Turn Agentic Systems, OPD, RLHF, RLVF, Long-Horizon Credit Assignment." }
];

/* Five topics for the "By Topic" view — same order as the Research Interests above. */
const AREAS = [
  { id: "area4", title: "Token Orchestration Towards Recursive Self-Improvement",
    desc: RESEARCH_INTERESTS[0].desc },
  { id: "area1", title: "Multimodal Foundation Models",
    desc: RESEARCH_INTERESTS[1].desc },
  { id: "area2", title: "Audio-Visual-Language Alignment",
    desc: RESEARCH_INTERESTS[2].desc },
  { id: "area3", title: "Video Understanding & Generation",
    desc: RESEARCH_INTERESTS[3].desc },
  { id: "area5", title: "Multimodal Applications & Agentic Systems",
    desc: RESEARCH_INTERESTS[4].desc }
];

/* Token RSI — third Publications view: a four-stage loop (Data → Modeling → Condensation → Deployment)
   closed by a backflow (MM-DataLoop). Items reference PAPERS ids; role = Chen Ju's authorship role. */
const TOKEN_RSI = {
  lead: '<strong>Token Orchestration Toward Recursive Self-Improvement (Token RSI).</strong> Unlike compact text, real-world multimodal signals (image, video, audio) are massive yet semantically sparse, making token-level representation and efficiency the central bottleneck of scaling. I orchestrate the full token lifecycle — <strong>Data</strong> (Tokenize · Govern) → <strong>Modeling</strong> (Pre-Train · Post-Train) → <strong>Condensation</strong> (Compress · Latent CoT) → <strong>Deployment</strong> (Scale Deploy · Evaluate) — and close the loop via automated <strong>Backflow</strong> from billion-scale feedback and multi-turn diagnostics, advancing multimodal foundation models from static fitting toward continuous self-evolution across three closed-loop horizons: <strong>Data → Experience → World</strong>.',
  stages: [
    { name: "Data", sub: "Tokenize · Govern", items: [
      { tag: "Elastic Tokenization", id: "primitok", role: "corresponding" },
      { tag: "Fine-Grained Governance", id: "squeeze", role: "co-corresponding" }
    ] },
    { name: "Modeling", sub: "Pre-Train · Post-Train", items: [
      { tag: "Pre-Training Alignment", id: "holism", role: "co-first & co-corresponding" },
      { tag: "Post-Training Adaptation", id: "evl", role: "1st author" }
    ] },
    { name: "Condensation", sub: "Compress · Latent CoT", items: [
      { tag: "Perceptual Compression", id: "turbo", role: "co-first" },
      { tag: "Latent Reasoning", id: "spsr", role: "3rd author" }
    ] },
    { name: "Deployment", sub: "Scale Deploy · Evaluate", items: [
      { tag: "Industrial Deployment", id: "pailitao", role: "corresponding" },
      { tag: "Multi-Turn Evaluation", id: "triad", role: "co-corresponding" }
    ] }
  ],
  backflow: { tag: "High-Quality Token Data", id: "mmdataloop", role: "corresponding" }
};

/* Google Scholar citations (2026-12-27 snapshot) — used to order papers inside each By-Topic group (impact, not year). */
const GS_CITES = {
  evl: 761, bottomup: 266, aavs: 99, "divide-conquer": 79, ssltie: 64, wearanyway: 54, "distill-vlp": 53,
  attrseg: 50, "avs-ufe": 48, autr: 46, folder: 43, prototypes: 37, ams: 36, "lowshot-tal": 30, turbo: 26,
  "www24-ctr": 23, holism: 22, freesegdiff: 11, "contrast-unity": 7, pailitao: 6, "uda-proto": 6,
  exploremore: 4, "category-immr": 4, spsr: 3, squeeze: 3, "tois-disentangle": 2, "human-animation": 2,
  triad: 1, rovar: 1, bargain: 1, primitok: 0, mmdataloop: 0, fishflow: 0, "reviving-scene": 0,
  multibranch: 0, "social-intel": 0
};

/* 36 papers = 6 + 7 + 12 + 11.  Markers: * equal contribution (co-first), † corresponding.
   Badge: { t: text, hot: true }  -> dark-red accent only for Oral / big-citation highlights. */
const PAPERS = [
  /* ================= Area 1 (6) ================= */
  {
    id: "spsr", area: "area4", year: 2027, selected: true, img: "assets/img/hl/spsr.jpg",
    title: "Structural Process Supervision for Latent Chain-of-Thought Reasoning",
    authors: ["Yiqi Li", "Xu Chen", "Chen Ju", "Jiangchao Yao", "Zhaoyang Li", "Jinsong Lan", "Xiaoyong Zhu", "Yu Wang"],
    venue: "ICLR 2027",
    links: { paper: "https://arxiv.org/abs/2609.09928" },
    summary: "Compresses verbose explicit language CoT into structured continuous latent reasoning trajectories via process supervision."
  },
  {
    id: "primitok", area: "area4", year: 2026, selected: true, img: "assets/img/hl/primitok.jpg",
    title: "PrimiTok: Learning to Diversify and Allocate Primitives for Visual Tokenization",
    authors: ["Yizhu Chen", "Chen Ju†", "Donghao Zhou", "Ziyu Guo", "Shuai Xiao", "Jinsong Lan", "Xiaoyong Zhu", "Ying Chen", "Haodong Li"],
    venue: "Preprint, 2026",
    links: { paper: "https://arxiv.org/abs/2611.29311" },
    summary: "Diversifies reusable visual primitives with complexity-adaptive allocation, reconciling visual understanding and pixel reconstruction."
  },
  {
    id: "mmdataloop", area: "area4", year: 2026, selected: true,
    title: "MM-DataLoop: Closing the Data-Side Loop for Recursive Self-Improvement in MLLM Post-Training",
    authors: ["Likang Peng", "Chen Ju†", "Xu Chen", "Xiangyang Wu", "Jinsong Lan", "Haihong Tang", "Ying Chen"],
    venue: "Preprint, 2026",
    links: { paper: "https://arxiv.org/abs/2611.29254" },
    summary: "Establishes an automated data-side recursive self-improvement loop for MLLM post-training."
  },
  {
    id: "squeeze", area: "area4", year: 2026, selected: false,
    title: "Squeeze Out Tokens from Sample for Finer-Grained Data Governance",
    authors: ["Weixiong Lin", "Chen Ju†", "Shuai Xiao", "Haicheng Wang", "Yuheng Jiao"],
    venue: "IEEE ICIP 2026",
    links: { paper: "https://doi.org/10.1109/ICIP61757.2026.11630240", arxiv: "https://arxiv.org/abs/2503.14559" },
    summary: "Shifts multimodal data governance from coarse sample filtering down to intra-sample token-level extraction."
  },
  {
    id: "folder", area: "area4", year: 2025, selected: true, img: "assets/img/hl/folder.jpg",
    title: "FOLDER: Accelerating Multi-Modal Large Language Models with Enhanced Performance",
    authors: ["Haicheng Wang", "Zhemeng Yu", "Gabriele Spadaro", "Chen Ju", "Victor Quétu", "Shuai Xiao", "Enzo Tartaglione"],
    venue: "ICCV 2025",
    badges: [],
    links: { paper: "https://doi.org/10.1109/ICCV51701.2025.02192", arxiv: "https://arxiv.org/abs/2501.02430" },
    summary: "Plug-and-play deep visual token folding that removes up to 70% of visual tokens while maintaining MLLM accuracy."
  },
  {
    id: "turbo", area: "area4", year: 2024, selected: true,
    title: "Turbo: Informativity-Driven Acceleration Plug-In for Vision-Language Large Models",
    authors: ["Chen Ju*", "Haicheng Wang", "Haozhe Cheng", "Xu Chen", "Zhonghua Zhai", "Weilin Huang", "Jinsong Lan", "Shuai Xiao", "Bo Zheng"],
    venue: "ECCV 2024, Oral",
    badges: [],
    links: { paper: "https://doi.org/10.1007/978-3-031-72952-2_25", arxiv: "https://arxiv.org/abs/2407.11717", project: "/turbo/" },
    summary: "Training-free visual token compression via informativity (mutual redundancy + semantic value), accelerating MLLM understanding and generation."
  },

  /* ================= Area 2 (7) ================= */
  {
    id: "pailitao", area: "area1", year: 2026, selected: true, img: "assets/img/hl/pailitao.jpg",
    title: "Pailitao-VL: Unified Embedding and Reranker for Real-Time Multi-Modal Industrial Search",
    authors: ["Lei Chen", "Chen Ju†", "Xu Chen", "Zhicheng Wang", "Yuheng Jiao", "Hongfeng Zhan", "Zhaoyang Li", "Shihao Xu", "Zhixiang Zhao", "Tong Jia", "Lin Li", "Yuan Gao", "Jun Song", "Jinsong Lan", "Xiaoyong Zhu", "Bo Zheng"],
    venue: "Industry Flagship Technical Report, 2026",
    links: { paper: "https://arxiv.org/abs/2602.13704" },
    summary: "Reformulates billion-scale multimodal search into prototype-anchored absolute ID recognition with compare-and-calibrate listwise generative reranking."
  },
  {
    id: "triad", area: "area1", year: 2026, selected: true, img: "assets/img/hl/triad.jpg",
    title: "TRIAD: Multimodal Retrieval across Abstraction, Constraints, and State",
    authors: ["Xiangyang Wu", "Chen Ju†", "Xu Chen", "Likang Peng", "Jinsong Lan", "Haihong Tang", "Yang Hu"],
    venue: "Preprint, 2026",
    badges: [{ t: "Hugging Face Benchmark & Leaderboard", green: true }],
    links: { paper: "https://arxiv.org/abs/2611.12364" },
    summary: "Open-world agentic multimodal retrieval benchmark systematically evaluating abstraction, fine-grained constraints, and multi-turn state revision."
  },
  {
    id: "holism", area: "area1", year: 2025, selected: true,
    title: "Advancing Myopia to Holism: Fully Contrastive Language-Image Pre-training",
    authors: ["Haicheng Wang", "Chen Ju*†", "Weixiong Lin", "Shuai Xiao", "Mengting Chen", "Yixuan Huang", "Chang Liu", "Mingshuai Yao", "Jinsong Lan", "Ying Chen", "Qingwen Liu", "Yanfeng Wang"],
    venue: "CVPR 2025",
    badges: [],
    links: { paper: "https://doi.org/10.1109/CVPR52734.2025.02773", arxiv: "https://arxiv.org/abs/2412.00440", project: "/Holism/" },
    summary: "Holistic multi-view contrastive pre-training resolving local alignment myopia and enabling task-adaptive branch reading from a single checkpoint."
  },
  {
    id: "exploremore", area: "area1", year: 2025, selected: true, img: "assets/img/hl/exploremore.jpg",
    title: "Explore More, Learn Better: Parallel MLLM Embeddings under Mutual Information Minimization",
    authors: ["Zhicheng Wang", "Chen Ju†", "Xu Chen", "Shuai Xiao", "Jinsong Lan", "Xiaoyong Zhu", "Ying Chen", "Zhiguo Cao"],
    venue: "Preprint, 2025",
    badges: [],
    links: { paper: "https://arxiv.org/abs/2511.01588" },
    summary: "Parallel decoupling framework with mutual information minimization that mitigates single-vector collapse in MLLM embeddings (+8.9% on MMEB at 7B)."
  },
  {
    id: "prototypes", area: "area5", year: 2024, selected: false,
    title: "Multi-modal Prototypes for Open-World Semantic Segmentation",
    authors: ["Yuhuan Yang", "Chaofan Ma", "Chen Ju", "Fei Zhang", "Jiangchao Yao", "Ya Zhang", "Yanfeng Wang"],
    venue: "IJCV 2024",
    links: { paper: "https://doi.org/10.1007/s11263-024-02165-w", arxiv: "https://arxiv.org/abs/2307.02003" },
    summary: "Combines visual and textual multimodal prototypes for balanced seen and unseen open-world semantic segmentation."
  },
  {
    id: "attrseg", area: "area5", year: 2023, selected: false,
    title: "AttrSeg: Open-Vocabulary Semantic Segmentation via Attribute Decomposition-Aggregation",
    authors: ["Chaofan Ma", "Yuhuan Yang", "Chen Ju", "Fei Zhang", "Ya Zhang", "Yanfeng Wang"],
    venue: "NeurIPS 2023",
    badges: [{ t: "50+ Cites", cite: true }],
    links: { paper: "https://arxiv.org/abs/2309.00096" },
    summary: "Decouples ambiguous open-vocabulary class names into fine-grained visual attributes and introduces the Fantastic Beasts evaluation suite."
  },
  {
    id: "category-immr", area: "area5", year: 2024, selected: false,
    title: "Category-Oriented Representation Learning for Image to Multi-Modal Retrieval",
    authors: ["Zida Cheng", "Chen Ju", "Shuai Xiao", "Xu Chen", "Zhonghua Zhai", "Xiaoyi Zeng", "Weilin Huang", "Junchi Yan"],
    venue: "Preprint, 2024",
    links: { paper: "https://arxiv.org/abs/2305.03972" },
    summary: "Industrial representation learning framework formulating image-to-multimodal document retrieval."
  },

  /* ================= Area 3 (12) ================= */
  {
    id: "lowshot-tal", area: "area3", year: 2025, selected: false,
    title: "Multi-modal Prompting for Low-Shot Temporal Action Localization",
    authors: ["Chen Ju", "Zeqian Li", "Peisen Zhao", "Ya Zhang", "Xiaopeng Zhang", "Qi Tian", "Yanfeng Wang", "Weidi Xie"],
    venue: "IJCV 2025",
    badges: [],
    links: { paper: "https://arxiv.org/abs/2303.11732" },
    summary: "Unifies multimodal knowledge prompting with class-agnostic proposal generation for generalizable low-shot and open-vocabulary temporal localization."
  },
  {
    id: "rovar", area: "area3", year: 2026, selected: false,
    title: "R-OVAR: Robust Open-Vocabulary Action Recognition for Practicality",
    authors: ["Chen Ju", "Xu Chen", "Shuai Xiao"],
    venue: "IEEE ICIP 2026",
    links: { paper: "https://doi.org/10.1109/ICIP61757.2026.11629926" },
    summary: "Formulates noisy open-vocabulary action recognition and introduces iterative generative-discriminative robustness."
  },
  {
    id: "contrast-unity", area: "area2", year: 2025, selected: false,
    title: "Contrast-Unity for Partially-Supervised Temporal Sentence Grounding",
    authors: ["Haicheng Wang", "Chen Ju*†", "Weixiong Lin", "Chaofan Ma", "Shuai Xiao", "Ya Zhang", "Yanfeng Wang"],
    venue: "IEEE ICASSP 2025",
    links: { paper: "https://doi.org/10.1109/ICASSP49660.2025.10888314", arxiv: "https://arxiv.org/abs/2502.12917" },
    summary: "Two-stage implicit-to-explicit framework for partially-supervised temporal sentence grounding."
  },
  {
    id: "avs-ufe", area: "area2", year: 2024, selected: false,
    title: "Audio-Visual Segmentation via Unlabeled Frame Exploitation",
    authors: ["Jinxiang Liu", "Yikun Liu", "Fei Zhang", "Chen Ju", "Ya Zhang", "Yanfeng Wang"],
    venue: "CVPR 2024",
    badges: [],
    links: { paper: "https://doi.org/10.1109/CVPR52733.2024.02487", arxiv: "https://arxiv.org/abs/2403.11074" },
    summary: "Exploits both neighboring motion cues and distant semantic consistency across unlabeled video frames for audio-visual segmentation."
  },
  {
    id: "aavs", area: "area2", year: 2024, selected: false,
    title: "Annotation-free Audio-Visual Segmentation",
    authors: ["Jinxiang Liu", "Yu Wang", "Chen Ju", "Chaofan Ma", "Ya Zhang", "Weidi Xie"],
    venue: "WACV 2024",
    badges: [{ t: "75+ Cites", cite: true }],
    links: { paper: "https://doi.org/10.1109/WACV57701.2024.00551", arxiv: "https://arxiv.org/abs/2305.11019" },
    summary: "Automated annotation-free pipeline pairing audio-visual segmentation triplets with lightweight SAM adaptation (SAMA-AVS)."
  },
  {
    id: "distill-vlp", area: "area1", year: 2023, selected: false,
    title: "Distilling Vision-Language Pre-Training to Collaborate with Weakly-Supervised Temporal Action Localization",
    authors: ["Chen Ju*", "Kunhao Zheng", "Jinxiang Liu", "Peisen Zhao", "Ya Zhang", "Jianlong Chang", "Yanfeng Wang", "Qi Tian"],
    venue: "CVPR 2023",
    badges: [{ t: "50+ Cites", cite: true }],
    links: { paper: "https://doi.org/10.1109/CVPR52729.2023.01417", arxiv: "https://arxiv.org/abs/2212.09335" },
    summary: "Bridges complementary foreground/background biases between classification and VLP branches via mutual distillation."
  },
  {
    id: "ams", area: "area3", year: 2023, selected: false,
    title: "Adaptive Mutual Supervision for Weakly-Supervised Temporal Action Localization",
    authors: ["Chen Ju", "Peisen Zhao", "Siheng Chen", "Ya Zhang", "Xiaoyun Zhang", "Yanfeng Wang", "Qi Tian"],
    venue: "IEEE TMM 2023",
    badges: [],
    links: { paper: "https://doi.org/10.1109/TMM.2022.3213478", arxiv: "https://arxiv.org/abs/2104.02357" },
    summary: "Dual-branch adaptive mutual supervision addressing incomplete class activation sequences under video-level supervision."
  },
  {
    id: "autr", area: "area2", year: 2023, selected: false,
    title: "Audio-aware Query-enhanced Transformer for Audio-Visual Segmentation (AuTR)",
    authors: ["Jinxiang Liu", "Chen Ju", "Chaofan Ma", "Yanfeng Wang", "Yu Wang", "Ya Zhang"],
    venue: "Preprint, 2023",
    links: { paper: "https://arxiv.org/abs/2307.13236" },
    summary: "Audio-aware query-enhanced transformer architecture for pixel-level sounding object localization."
  },
  {
    id: "evl", area: "area3", year: 2022, selected: true,
    title: "Prompting Visual-Language Models for Efficient Video Understanding",
    authors: ["Chen Ju", "Tengda Han", "Kunhao Zheng", "Ya Zhang", "Weidi Xie"],
    venue: "ECCV 2022",
    badges: [{ t: "760+ Cites", hot: true }, { t: "OpenAlex Top 0.4% High-Impact Paper", hot: true }],
    links: { paper: "https://doi.org/10.1007/978-3-031-19833-5_7", arxiv: "https://arxiv.org/abs/2112.04478", code: "https://github.com/ju-chen/Efficient-Prompt" },
    summary: "Lightweight prompting + temporal modeling that adapts frozen image-language models to open-world video understanding across 10 benchmarks."
  },
  {
    id: "ssltie", area: "area2", year: 2022, selected: false,
    title: "Exploiting Transformation Invariance and Equivariance for Self-supervised Sound Localisation",
    authors: ["Jinxiang Liu", "Chen Ju", "Weidi Xie", "Ya Zhang"],
    venue: "ACM MM 2022",
    badges: [{ t: "50+ Cites", cite: true }],
    links: { paper: "https://doi.org/10.1145/3503161.3548317", arxiv: "https://arxiv.org/abs/2206.12772" },
    summary: "Establishes transformation invariance and geometric equivariance principles for self-supervised audio-visual representation learning."
  },
  {
    id: "divide-conquer", area: "area3", year: 2021, selected: false,
    title: "Divide and Conquer for Single-frame Temporal Action Localization",
    authors: ["Chen Ju", "Peisen Zhao", "Siheng Chen", "Ya Zhang", "Yanfeng Wang", "Qi Tian"],
    venue: "ICCV 2021",
    badges: [{ t: "75+ Cites", cite: true }],
    links: { paper: "https://doi.org/10.1109/ICCV48922.2021.01320" },
    summary: "Differentiable two-stage framework decoupling instance counting from boundary localization under single-frame point supervision."
  },
  {
    id: "bottomup", area: "area3", year: 2020, selected: false,
    title: "Bottom-Up Temporal Action Localization with Mutual Regularization",
    authors: ["Peisen Zhao", "Lingxi Xie", "Chen Ju", "Ya Zhang", "Yanfeng Wang", "Qi Tian"],
    venue: "ECCV 2020",
    badges: [{ t: "250+ Cites", hot: true }],
    links: { paper: "https://doi.org/10.1007/978-3-030-58598-3_32", arxiv: "https://arxiv.org/abs/2002.07358" },
    summary: "Introduces intra-phase and inter-phase mutual regularization for consistent bottom-up temporal action localization."
  },

  /* ================= Area 4 (11) ================= */
  {
    id: "tois-disentangle", area: "area5", year: 2026, selected: false,
    title: "Disentangling Representations from Search Behaviors for Recommendation via Counterfactual Learning",
    authors: ["Jiajun Cui", "Xu Chen", "Shuai Xiao", "Chen Ju", "Jinsong Lan", "Tingting Li", "Jianyong Wang", "Wei Zhang"],
    venue: "ACM TOIS 2026",
    links: { paper: "https://doi.org/10.1145/3808226", arxiv: "https://arxiv.org/abs/2411.18631" },
    summary: "Counterfactual representation disentanglement separates transferable user interests from query-specific intents in search-enhanced recommendation."
  },
  {
    id: "fishflow", area: "area5", year: 2026, selected: false,
    title: "FishFlow: A LLM-Empowered Dynamic Pricing Framework for Online Fleamarket Platform",
    authors: ["Kakam Chong", "Xu Yan", "Shuai Xiao", "Ming Chen", "Chen Ju", "Fei Huang", "Yuantao Gu", "Shuguang Han", "Jufeng Chen"],
    venue: "WWW 2026",
    links: { paper: "https://dl.acm.org/doi/10.1145/3774904.3792833" },
    summary: "An LLM-empowered dynamic pricing framework for an online fleamarket platform."
  },
  {
    id: "reviving-scene", area: "area3", year: 2026, selected: false,
    title: "Reviving the Scene Behind You: Camera-Controllable Background Animation for Human Motion Videos",
    authors: ["Mingshuai Yao", "Mengting Chen", "Qinye Zhou", "Xiaoyu Liu", "Yabo Zhang", "Ming Liu", "Shaohui Liu", "Shuai Xiao", "Chen Ju", "Jinsong Lan", "Xiaoming Li", "Wangmeng Zuo"],
    venue: "IEEE ICME 2026",
    links: { paper: "https://doi.org/10.1109/ICME66108.2026.11791803", arxiv: "https://arxiv.org/abs/2504.02004" },
    summary: "DynaScene generates camera-controllable animated backgrounds for human motion videos via explicit camera-pose control and multi-task outpainting."
  },
  {
    id: "human-animation", area: "area3", year: 2026, selected: false,
    title: "Improving Human Image Animation via Semantic Representation Alignment",
    authors: ["Chang Liu", "Mengting Chen", "Yixuan Huang", "Haoning Wu", "Chen Ju", "Shuai Xiao", "Jinsong Lan", "Yanfeng Wang"],
    venue: "CVPR 2026 Workshops",
    links: { paper: "https://arxiv.org/abs/2605.10523" },
    summary: "SemanticREPA uses semantic representations as supervision signals through representation alignment, improving human image animation with large motions."
  },
  {
    id: "multibranch", area: "area5", year: 2026, selected: false,
    title: "Multi-Branch Cooperation Networks for Enhanced Click-Through Rate Prediction in Large-Scale E-Commerce Search",
    authors: ["Xu Chen", "Zida Cheng", "Shuai Xiao", "Chen Ju", "Xiaoming Liu", "Jinsong Lan", "Xiaoyong Zhu", "Bo Zheng"],
    venue: "WWW 2026 Companion",
    links: { paper: "https://doi.org/10.1145/3774905.3795839" },
    summary: "MBCnet lets feature-group-crossing, low-rank-cross, and deep branches cooperate for enhanced CTR prediction in large-scale e-commerce search."
  },
  {
    id: "social-intel", area: "area1", year: 2026, selected: false,
    title: "Enhancing Social Intelligence in LLMs with Hierarchical Reasoning and Utterance-Level Goal Rewarding",
    authors: ["Xiaofeng Wang", "Kakam Chong", "Shuai Xiao", "DeXin Kong", "Qingyuan Tian", "Chen Ju", "Xu Yan", "Shuai Zhao", "Fei Huang", "Rui Wang", "Shuguang Han", "Jufeng Chen"],
    venue: "Preprint, 2026",
    links: { paper: "https://arxiv.org/abs/2608.05832" },
    summary: "Hierarchical strategy planning + utterance-level goal rewarding for social intelligence in LLMs, surpassing GPT-4o baselines on SOTOPIA."
  },
  {
    id: "bargain", area: "area5", year: 2025, selected: false,
    title: "Evaluating Multi-Turn Bargain Skills in LLM-Based Seller Agent",
    authors: ["Issue Yishu Wang", "Kakam Chong", "Xiaofeng Wang", "Xu Yan", "DeXin Kong", "Chen Ju", "Ming Chen", "Shuai Xiao", "Shuguang Han", "Junfeng Chen"],
    venue: "Preprint, 2025",
    links: { paper: "https://arxiv.org/abs/2509.06341" },
    summary: "A multi-turn benchmark (622 categories, 9,892 products, 3,014 tasks) evaluating LLM seller agents' bargaining with Theory-of-Mind intent tracking."
  },
  {
    id: "freesegdiff", area: "area5", year: 2025, selected: false,
    title: "FreeSegDiff: Annotation-free Saliency Segmentation with Diffusion Models",
    authors: ["Chaofan Ma", "Yuhuan Yang", "Chen Ju", "Yue Shi", "Ya Zhang", "Yanfeng Wang"],
    venue: "IEEE ICASSP 2025",
    links: { paper: "https://doi.org/10.1109/ICASSP49660.2025.10890464" },
    summary: "Synthesis-exploitation framework for annotation-free saliency segmentation with pretrained diffusion models and a training-free DiffusionCut."
  },
  {
    id: "wearanyway", area: "area3", year: 2024, selected: false,
    title: "Wear-Any-Way: Manipulable Virtual Try-on via Sparse Correspondence Alignment",
    authors: ["Mengting Chen", "Xi Chen", "Zhonghua Zhai", "Chen Ju", "Xuewen Hong", "Jinsong Lan", "Shuai Xiao"],
    venue: "ECCV 2024",
    badges: [{ t: "50+ Cites", cite: true }],
    links: { paper: "https://doi.org/10.1007/978-3-031-72630-9_8", arxiv: "https://arxiv.org/abs/2403.12965" },
    summary: "Manipulable virtual try-on via sparse correspondence alignment — point-based control for sleeves, jackets and hems, with single/multi-garment support."
  },
  {
    id: "www24-ctr", area: "area5", year: 2024, selected: false,
    title: "Enhancing Cross-Domain Click-Through Rate Prediction via Explicit Feature Augmentation",
    authors: ["Xu Chen", "Zida Cheng", "Jiangchao Yao", "Chen Ju", "Weilin Huang", "Jinsong Lan", "Xiaoyi Zeng", "Shuai Xiao"],
    venue: "WWW 2024 Companion",
    links: { paper: "https://doi.org/10.1145/3589335.3648341", arxiv: "https://arxiv.org/abs/2312.00078" },
    summary: "CDAnet performs explicit cross-domain feature augmentation for CTR prediction, transferring knowledge flexibly without a super source domain."
  },
  {
    id: "uda-proto", area: "area5", year: 2021, selected: false,
    title: "Unsupervised Domain Adaptation via Similarity-Based Prototypes for Cross-Modality Segmentation",
    authors: ["Ziyu Ye", "Chen Ju", "Chaofan Ma", "Xiaoyun Zhang"],
    venue: "MICCAI 2021 Workshop",
    links: { paper: "https://doi.org/10.1007/978-3-030-87722-4_13", arxiv: "https://arxiv.org/abs/2510.20596" },
    summary: "Similarity-based prototypes for unsupervised domain adaptation in cross-modality medical image segmentation."
  }
];

/* Honors — shown in the merged "Experience & Honors" section right below EXPERIENCE. */
const HONORS = [
  { year: "2027", html: "<b>Senior Engineer</b>, <b>Zhejiang Province</b>" },
  { year: "2026", html: "<b>Hangzhou High-Level Talent</b>" },
  { year: "2025", html: "<b>Alibaba Technical Breakthrough Award</b>",
    sub: '<a href="https://arxiv.org/abs/2602.13704" target="_blank" rel="noopener">Pailitao-VL</a>: Industry-Leading Multimodal Representation Paradigm &amp; Industry’s First Listwise System-One Decision Model (JEV)<br>Industry-Defining Technical Paradigm (Followed &amp; Cited by <a href="https://arxiv.org/abs/2608.02148" target="_blank" rel="noopener">ByteDance</a>, Tencent, and RedNote)' },
  { year: "2024", html: '<b><a href="https://openalex.org/W4312480274" target="_blank" rel="noopener">OpenAlex Top 0.4% High-Impact Paper</a></b> · <b><a href="https://resources.paperdigest.org/2023/09/most-influential-eccv-papers-2023-09/" target="_blank" rel="noopener">Top-15 Most Influential ECCV 2022 Paper</a></b>',
    sub: '<a href="https://arxiv.org/abs/2112.04478" target="_blank" rel="noopener">EVL</a> (Universal Multimodal Video Post-Training) · FWCI 29.0 (≈29× Field Avg.) · 760+ Citations Across 40 Countries &amp; 500+ Institutions<br>Cited by <em>Nature Methods / MI</em>, <em>Cell Patterns</em> &amp; <em>Google</em> · Pioneering Standard Paradigm for Video Post-Training &amp; Open-Set Understanding' },
  { year: "2024", html: "<b>Top Talent Programs by Technology Companies</b>",
    sub: "Alibaba Star, Tencent Project UP, Baidu AIDU, Kuaishou KStar, Ant Star, JD DMT" }
];

/* Education & experience — reverse chronological; honors tied to a degree/position are folded into that entry. */
const EXPERIENCE = [
  { yr: "2024–", title: "Research Scientist &amp; Technical Lead (Alibaba Star)", org: "Future Life Laboratory, Alibaba Group",
    note: "Alibaba Star (Flagship Talent Program, 2024) · Outstanding Star (2025)" },
  { yr: "2024–2026", title: "Joint Postdoctoral Fellow (Zhejiang University &amp; Alibaba Group)", org: "State Key Laboratory of CAD&amp;CG, Zhejiang University",
    note: "Advisors: <a href=\"https://cshen.github.io/\" target=\"_blank\" rel=\"noopener\">Prof. Chunhua Shen</a> &amp; <a href=\"https://is.nju.edu.cn/cy/main.htm\" target=\"_blank\" rel=\"noopener\">Prof. Ying Chen</a> · Postdoctoral Assessment: “Excellent” (2026)" },
  { yr: "2018–2024", title: "Ph.D. in Information and Communication Engineering", org: "Shanghai Jiao Tong University",
    note: "Advisors: <a href=\"https://cmic.sjtu.edu.cn/wangyanfeng/\" target=\"_blank\" rel=\"noopener\">Prof. Yanfeng Wang</a>, <a href=\"https://annzhanglion.github.io/\" target=\"_blank\" rel=\"noopener\">Prof. Ya Zhang</a>, and <a href=\"https://weidixie.github.io/\" target=\"_blank\" rel=\"noopener\">Prof. Weidi Xie</a> · CMIC Outstanding Scholarship (2020–2022)" },
  { yr: "2017", title: "Visiting Exchange Student", org: "KU Leuven (Belgium) &amp; University of Amsterdam (Netherlands)" },
  { yr: "2014–2018", title: "B.Eng. in Electronic Science and Technology", org: "University of Electronic Science and Technology of China",
    note: "Sichuan Outstanding Graduate (Top 1%) · National Undergraduate Scholarship (2015–2017)" }
];

/* Patents — 9 invention patents (5 granted at SJTU, 4 pending at Alibaba Group entities).
   Order: granted (by grant date) then pending (by publication date). */
const PATENTS = [
  { status: "Granted", no: "CN111652083B", app: "CN202010403823.4", date: "2023-04-18", pos: 2,
    title: "一种基于自适应采样的弱监督时序动作检测方法及系统", org: "Shanghai Jiao Tong University" },
  { status: "Granted", no: "CN115809352B", app: "CN202211581256.7", date: "2025-06-24", pos: 2,
    title: "局部监督长视频时序文本检索方法及系统", org: "Shanghai Jiao Tong University" },
  { status: "Granted", no: "CN113936174B", app: "CN202111190861.7", date: "2025-07-29", pos: 2,
    title: "一种单帧监督视频时序动作检测与分类方法及系统", org: "Shanghai Jiao Tong University" },
  { status: "Granted", no: "CN116935399B", app: "CN202310913202.4", date: "2026-04-28", pos: 4,
    title: "基于属性分解-聚合的开放词汇语义分割方法及系统", org: "Shanghai Jiao Tong University" },
  { status: "Granted", no: "CN115272941B", app: "CN202211056034.3", date: "2025-09-02", pos: 2,
    title: "弱监督视频时序动作检测与分类方法及系统", org: "Shanghai Jiao Tong University",
    note: "Transferred in 2026 (valued at ¥1.25M + equity)" },
  { status: "Pending", no: "CN118365833A", app: "CN202410530557.X", date: "2024-07-19", pos: 4,
    title: "虚拟对象的生成方法、计算机终端、存储介质及产品", org: "淘宝（中国）软件有限公司" },
  { status: "Pending", no: "CN119337932A", app: "CN202411370683.X", date: "2025-01-21", pos: 1,
    title: "模型加速和数据处理方法、设备、存储介质及程序产品", org: "浙江天猫技术有限公司" },
  { status: "Pending", no: "CN119988905A", app: "CN202510067425.2", date: "2025-05-13", pos: 2,
    title: "数据处理方法、计算设备以及电子设备", org: "阿里巴巴(上海)有限公司" },
  { status: "Pending", no: "CN120164218A", app: "CN202510222281.3", date: "2025-06-17", pos: 2,
    title: "图像处理方法、商品推荐方法和图像处理模型的训练方法", org: "阿里巴巴华东有限公司" }
];

const SERVICE = [
  { k: "Conference Reviewer", v: "NeurIPS, ICML, ICLR, CVPR, ICCV, ECCV, AAAI, IJCAI, ACM MM (Several Recognized as Top Reviewers)" },
  { k: "Journal Reviewer", v: "IEEE TPAMI, IEEE TIP, IJCV, IEEE TMM, IEEE TCSVT" },
  { k: "Mentoring", v: "Project Leader / Corresponding Author Advising Nearly 10 Graduate Students to Publish at CVPR, ICCV, ECCV, and ICLR, with Multiple Mentees Selected for Flagship AI Talent Programs (Tencent Project UP, Ant Star, etc.)." },
  { k: "Collaborations", v: "Deep Research Collaborations with Leading Academic &amp; Industrial Labs Across University of Oxford, Télécom Paris, CUHK, NUS, Tsinghua, PKU, ZJU, SJTU, and Major Industrial AI Labs." },
  { k: "Open Source", v: "Official Code &amp; Models Released with Our Papers — " +
      '<a href="https://github.com/ju-chen/Efficient-Prompt" target="_blank" rel="noopener">Efficient-Prompt</a>, ' +
      '<a href="https://github.com/anakin-skywalker-Joseph/Folder" target="_blank" rel="noopener">Folder</a>, ' +
      '<a href="https://github.com/anakin-skywalker-Joseph/Holistic-CLIP" target="_blank" rel="noopener">Holistic-CLIP</a>, ' +
      '<a href="https://github.com/jinxiang-liu/SSL-TIE" target="_blank" rel="noopener">SSL-TIE</a>, ' +
      '<a href="https://github.com/jinxiang-liu/anno-free-AVS" target="_blank" rel="noopener">Anno-Free-AVS</a>, ' +
      '<a href="https://github.com/jinxiang-liu/UFE-AVS" target="_blank" rel="noopener">UFE-AVS</a>, ' +
      '<a href="https://github.com/PeisenZhao/Bottom-Up-TAL-with-MR" target="_blank" rel="noopener">Bottom-Up-TAL</a>, and ' +
      '<a href="https://github.com/Xu3XiWang/PDF-VLM2Vec" target="_blank" rel="noopener">PDF-VLM2Vec</a> ' +
      '(<a href="https://huggingface.co/BurgerCheng/PDF-VLM2Vec-Qwen2VL-2B" target="_blank" rel="noopener">HF 2B</a> / ' +
      '<a href="https://huggingface.co/BurgerCheng/PDF-VLM2Vec-Qwen2VL-7B" target="_blank" rel="noopener">7B</a>), ' +
      'Adapted for 7+ Backbones (LLaVA, VILA, Video-LLaVA, Qwen2-VL, etc.) &amp; OpenCLIP / VLMEvalKit (30+ Community Listings); ' +
      'Benchmarks: <a href="https://huggingface.co/datasets/chaofanma/Fantastic-Beasts" target="_blank" rel="noopener">Fantastic Beasts Dataset</a> and ' +
      '<a href="https://github.com/simonmonmonn/TRIAD" target="_blank" rel="noopener">TRIAD</a> ' +
      '(<a href="https://huggingface.co/datasets/sisisisis/TRIAD-data" target="_blank" rel="noopener">HF Dataset</a> · ' +
      '<a href="https://huggingface.co/spaces/sisisisis/TRIAD-Leaderboard" target="_blank" rel="noopener">HF Leaderboard</a>).' }
];
