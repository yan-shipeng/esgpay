export interface SlideContent {
  id: number;
  type: "intro" | "context" | "options" | "options-detail" | "reveal";
  title: { en: string; zh: string };
  content: { en: string; zh: string };
  /** Only for options / options-detail slides */
  options?: Array<{
    id: string;
    label: { en: string; zh: string };
    description: { en: string; zh: string };
    pros?: { en: string; zh: string };
    cons?: { en: string; zh: string };
  }>;
}

export const slides: SlideContent[] = [
  // ── Slide 1: Company Introduction ──
  {
    id: 1,
    type: "intro",
    title: {
      en: "Aegis Global Materials",
      zh: "安盾全球材料集团",
    },
    content: {
      en: `Aegis Global Materials (AGM) is a multinational industrial conglomerate operating across mining, logistics, and energy management. Founded in the 1990s, the company has grown through aggressive acquisitions to become a major player with operations spanning Asia, Africa, and Europe.\n\nWith a workforce of 45,000 employees and a market capitalization of approximately $15 billion, AGM sits at the intersection of heavy industry and global supply chains.`,
      zh: `安盾全球材料集团（AGM）是一家跨国工业综合企业，业务涵盖矿业、物流和能源管理。公司成立于1990年代，通过积极的并购战略发展成为横跨亚洲、非洲和欧洲的行业巨头。\n\n公司拥有45,000名员工，市值约150亿美元，处于重工业与全球供应链的交汇点。`,
    },
  },
  // ── Slide 2: The Merger & Strategic Shift ──
  {
    id: 2,
    type: "intro",
    title: {
      en: "The Merger & Strategic Shift",
      zh: "合并与战略转型",
    },
    content: {
      en: `AGM recently completed a transformative merger with a major competitor, doubling its operational footprint. The merger brought new leadership, new geographic markets, and a fundamentally different corporate culture.\n\nThe new CEO has declared a strategic pivot: from aggressive growth-at-all-costs to a focus on long-term sustainable value creation. A Chief Sustainability Officer has been appointed for the first time, and a new Environmental & Social Oversight Committee has been established at the Board level.\n\nHowever, the two legacy companies had very different approaches to executive compensation — one relied on detailed financial scorecards, while the other emphasized short-term operational metrics with minimal ESG consideration.`,
      zh: `AGM最近完成了一项变革性的合并，与一家主要竞争对手合并，使其运营规模翻倍。此次合并带来了新的领导层、新的地理市场，以及截然不同的企业文化。\n\n新任CEO宣布了战略转型：从激进的不惜一切代价增长模式，转向注重长期可持续价值创造。公司首次任命了首席可持续发展官，并在董事会层面设立了新的环境与社会监督委员会。\n\n然而，合并前的两家公司在高管薪酬方面采取了截然不同的方式——一家依赖详细的财务记分卡，而另一家则侧重短期运营指标，几乎不考虑ESG因素。`,
    },
  },
  // ── Slide 3: The Pressure ──
  {
    id: 3,
    type: "intro",
    title: {
      en: "Mounting Pressures",
      zh: "日益增长的压力",
    },
    content: {
      en: `AGM faces intense pressure from multiple directions:\n\n• Institutional investors have publicly demanded that executive pay be linked to measurable ESG outcomes. In a recent shareholder vote, 85% voted against the existing compensation plan.\n\n• Climate activists have targeted AGM's high carbon footprint from its logistics fleet and extraction operations.\n\n• Regulators across multiple jurisdictions are introducing mandatory climate-related disclosure requirements (TCFD, ISSB, EU CSRD).\n\n• A recent global economic shock has severely impacted revenues, creating tension between short-term financial survival and long-term sustainability investments.\n\nThe Board's Compensation Committee must now redesign the executive scorecard. You are on this committee.`,
      zh: `AGM面临来自多方的巨大压力：\n\n• 机构投资者公开要求将高管薪酬与可衡量的ESG成果挂钩。在最近的股东投票中，85%的股东投票反对现有薪酬方案。\n\n• 气候活动人士将矛头指向AGM物流车队和采矿作业带来的高碳排放。\n\n• 多个司法管辖区的监管机构正在引入强制性气候相关披露要求（TCFD、ISSB、EU CSRD）。\n\n• 近期全球经济冲击严重影响了公司收入，在短期财务生存与长期可持续发展投资之间造成了紧张关系。\n\n董事会薪酬委员会现在必须重新设计高管记分卡。你是这个委员会的成员。`,
    },
  },
  // ── Slide 4: Context / Dilemma ──
  {
    id: 4,
    type: "context",
    title: {
      en: "The Core Dilemma",
      zh: "核心困境",
    },
    content: {
      en: `The Board must decide how much weight to assign to ESG (Environmental, Social, and Governance) metrics in the overall executive compensation package.\n\nHistorically, AGM relied almost entirely on financial metrics — Return on Invested Capital, Earnings Per Share, and Free Cash Flow. These are objective, well-understood, and directly tied to shareholder wealth.\n\nBut critics argue that purely financial metrics create dangerous short-termism: executives optimize quarterly earnings while ignoring climate risk, community relations, and workplace safety — risks that can destroy billions in long-term value.\n\nThe question is not whether ESG matters, but how much weight it should carry in determining what executives actually get paid.`,
      zh: `董事会必须决定在高管薪酬总体方案中，ESG（环境、社会和治理）指标应占多大权重。\n\n长期以来，AGM几乎完全依赖财务指标——投资资本回报率、每股收益和自由现金流。这些指标客观、易于理解，且与股东财富直接挂钩。\n\n但批评者认为，纯粹的财务指标会造成危险的短期主义：高管优化季度收益，却忽视气候风险、社区关系和工作场所安全——这些风险可能摧毁数十亿的长期价值。\n\n问题不在于ESG是否重要，而在于它在决定高管实际薪酬时应占多大权重。`,
    },
  },
  // ── Slide 5: Options Only (Voting Slide) ──
  {
    id: 5,
    type: "options",
    title: {
      en: "What Would You Decide?",
      zh: "你会如何决策？",
    },
    content: {
      en: "As a member of the Compensation Committee, which approach would you recommend for integrating ESG metrics into executive pay?",
      zh: "作为薪酬委员会成员，你会建议采用哪种方式将ESG指标纳入高管薪酬？",
    },
    options: [
      {
        id: "A",
        label: {
          en: "Option A: Conservative Approach",
          zh: "选项A：保守方案",
        },
        description: {
          en: "Maintain 100% financial focus for short-term incentives (STIP). Introduce only a small 10% ESG modifier in the long-term incentive plan (LTIP).",
          zh: "短期激励计划（STIP）保持100%财务指标。仅在长期激励计划（LTIP）中引入10%的ESG调节因子。",
        },
        pros: {
          en: "Aligns with traditional shareholder value maximization; easy to measure; avoids the complexity and subjectivity of ESG metrics.",
          zh: "符合传统股东价值最大化理念；易于衡量；避免ESG指标的复杂性和主观性。",
        },
        cons: {
          en: "Fails to address growing investor activism; risks 'greenwashing' accusations; does not adequately incentivize executives to manage long-term climate or social risks.",
          zh: "无法回应日益增长的投资者激进主义；有「漂绿」嫌疑；不能充分激励高管管理长期气候或社会风险。",
        },
      },
      {
        id: "B",
        label: {
          en: "Option B: Balanced Approach",
          zh: "选项B：平衡方案",
        },
        description: {
          en: "Allocate 20% of STIP and 25% of LTIP to ESG metrics, leaving the remainder to traditional financial indicators.",
          zh: "将STIP的20%和LTIP的25%分配给ESG指标，其余部分保留传统财务指标。",
        },
        pros: {
          en: "Provides a meaningful signal of commitment to sustainability without abandoning financial discipline; allows executives to focus on a balanced set of priorities.",
          zh: "在不放弃财务纪律的前提下，发出对可持续发展承诺的有力信号；让高管能够关注一组平衡的优先事项。",
        },
        cons: {
          en: "Adds complexity to the compensation contract; requires robust, auditable ESG data which may be difficult to gather across a multinational footprint.",
          zh: "增加薪酬合同的复杂性；需要可靠、可审计的ESG数据，而这在跨国运营中可能难以收集。",
        },
      },
      {
        id: "C",
        label: {
          en: "Option C: Aggressive Approach",
          zh: "选项C：激进方案",
        },
        description: {
          en: "Implement a 50/50 split between financial and non-financial metrics across both short-term and long-term incentive plans.",
          zh: "在短期和长期激励计划中均实施财务指标与非财务指标50/50的分配。",
        },
        pros: {
          en: "Powerfully aligns executive behavior with a radical transformation toward sustainability; strongly appeals to ESG-focused investors.",
          zh: "有力地将高管行为与可持续发展的根本转型对齐；对ESG导向的投资者极具吸引力。",
        },
        cons: {
          en: "Highly controversial among traditional investors; risks severe executive pushback if financial performance suffers due to external shocks while ESG targets are met.",
          zh: "在传统投资者中极具争议；如果因外部冲击导致财务表现不佳而ESG目标达成，可能引发高管强烈反弹。",
        },
      },
    ],
  },
  // ── Slide 6: Options with Pros/Cons ──
  {
    id: 6,
    type: "options-detail",
    title: {
      en: "Options Analysis: Pros & Cons",
      zh: "选项分析：利弊对比",
    },
    content: {
      en: "Let's examine the trade-offs of each approach in detail.",
      zh: "让我们详细审视每种方案的利弊权衡。",
    },
    options: [
      {
        id: "A",
        label: {
          en: "Option A: Conservative (10% ESG in LTIP only)",
          zh: "选项A：保守方案（仅LTIP中10% ESG）",
        },
        description: {
          en: "Maintain 100% financial focus for STIP. Introduce only a small 10% ESG modifier in LTIP.",
          zh: "STIP保持100%财务指标。仅在LTIP中引入10%的ESG调节因子。",
        },
        pros: {
          en: "Aligns with traditional shareholder value maximization; easy to measure; avoids the complexity and subjectivity of ESG metrics.",
          zh: "符合传统股东价值最大化理念；易于衡量；避免ESG指标的复杂性和主观性。",
        },
        cons: {
          en: "Fails to address growing investor activism; risks 'greenwashing' accusations; does not adequately incentivize executives to manage long-term climate or social risks.",
          zh: "无法回应日益增长的投资者激进主义；有「漂绿」嫌疑；不能充分激励高管管理长期气候或社会风险。",
        },
      },
      {
        id: "B",
        label: {
          en: "Option B: Balanced (20% STIP + 25% LTIP to ESG)",
          zh: "选项B：平衡方案（STIP 20% + LTIP 25%给ESG）",
        },
        description: {
          en: "Allocate 20% of STIP and 25% of LTIP to ESG metrics, leaving the remainder to traditional financial indicators.",
          zh: "将STIP的20%和LTIP的25%分配给ESG指标，其余部分保留传统财务指标。",
        },
        pros: {
          en: "Provides a meaningful signal of commitment to sustainability without abandoning financial discipline; allows executives to focus on a balanced set of priorities.",
          zh: "在不放弃财务纪律的前提下，发出对可持续发展承诺的有力信号；让高管能够关注一组平衡的优先事项。",
        },
        cons: {
          en: "Adds complexity to the compensation contract; requires robust, auditable ESG data which may be difficult to gather across a multinational footprint.",
          zh: "增加薪酬合同的复杂性；需要可靠、可审计的ESG数据，而这在跨国运营中可能难以收集。",
        },
      },
      {
        id: "C",
        label: {
          en: "Option C: Aggressive (50/50 Financial vs. Non-Financial)",
          zh: "选项C：激进方案（财务与非财务50/50）",
        },
        description: {
          en: "Implement a 50/50 split between financial and non-financial metrics across both STIP and LTIP.",
          zh: "在短期和长期激励计划中均实施财务指标与非财务指标50/50的分配。",
        },
        pros: {
          en: "Powerfully aligns executive behavior with a radical transformation toward sustainability; strongly appeals to ESG-focused investors.",
          zh: "有力地将高管行为与可持续发展的根本转型对齐；对ESG导向的投资者极具吸引力。",
        },
        cons: {
          en: "Highly controversial among traditional investors; risks severe executive pushback if financial performance suffers due to external shocks while ESG targets are met.",
          zh: "在传统投资者中极具争议；如果因外部冲击导致财务表现不佳而ESG目标达成，可能引发高管强烈反弹。",
        },
      },
    ],
  },
  // ── Slide 7: Reveal ──
  {
    id: 7,
    type: "reveal",
    title: {
      en: "What Actually Happened",
      zh: "现实中发生了什么",
    },
    content: {
      en: `The fictional Aegis Global Materials was inspired by three real companies that faced this exact dilemma:\n\n**Barrick Gold Corporation** — the world's largest gold mining company — adopted the aggressive approach (Option C). After a controversial merger with Randgold Resources in 2019, Barrick implemented a balanced scorecard with a 50/50 split between financial and non-financial metrics. The non-financial half included safety, environmental stewardship, community relations, human rights, and governance. This came after shareholders voted 85% against the previous compensation plan in 2013, forcing a complete redesign.\n\n**Schneider Electric** — a global leader in energy management — adopted the balanced approach (Option B). They allocated 20% of short-term incentives to an internally designed "Schneider Sustainability Impact" index (tracking 21 specific programs), and 25% of long-term incentives to four external ESG ratings. This hybrid model balanced internal controllability with external legitimacy.\n\n**Bamboo Bridge Logistics** — a Singapore-based SME in the logistics sector — debated whether to adopt ESG-linked pay at all. As a smaller company, they faced significant challenges: limited ESG data infrastructure, cultural resistance from senior management, and the cost of implementing robust measurement systems. Their experience highlights that the conservative approach (Option A) is often the realistic starting point for smaller firms.\n\nThe trend is clear: the percentage of firms using ESG metrics in executive compensation grew from just 1% in 2011 to 38% in 2021. There is no single "right" answer — the optimal approach depends on company size, industry, stakeholder pressure, and data maturity.`,
      zh: `虚构的安盾全球材料集团的灵感来自三家面临同样困境的真实公司：\n\n**巴里克黄金公司（Barrick Gold Corporation）**——全球最大的黄金矿业公司——采用了激进方案（选项C）。在2019年与兰德黄金资源公司（Randgold Resources）完成争议性合并后，巴里克实施了财务与非财务指标50/50分配的平衡记分卡。非财务部分包括安全、环境管理、社区关系、人权和治理。此前，2013年股东以85%的反对票否决了原有薪酬方案，迫使公司进行全面重新设计。\n\n**施耐德电气（Schneider Electric）**——全球能源管理领导者——采用了平衡方案（选项B）。他们将短期激励的20%分配给内部设计的"施耐德可持续发展影响力"指数（追踪21个具体项目），将长期激励的25%分配给四个外部ESG评级。这种混合模式平衡了内部可控性与外部合法性。\n\n**竹桥物流（Bamboo Bridge Logistics）**——新加坡的一家中小型物流企业——曾讨论是否要采用ESG挂钩薪酬。作为一家较小的公司，他们面临重大挑战：ESG数据基础设施有限、高层管理人员的文化抵制，以及实施稳健衡量体系的成本。他们的经验表明，保守方案（选项A）通常是较小企业的现实起点。\n\n趋势是明确的：在高管薪酬中使用ESG指标的公司比例从2011年的仅1%增长到2021年的38%。没有单一的"正确"答案——最优方案取决于公司规模、行业、利益相关者压力和数据成熟度。`,
    },
  },
];
