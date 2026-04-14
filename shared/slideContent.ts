// Bilingual slide content for all 4 Decision Points
// Each slide contains an array of "steps" for progressive click-to-reveal
// Teacher clicks to reveal each step; when all steps shown, next click advances slide

export type StepType = "heading" | "subheading" | "paragraph" | "option-card" | "proscons-row" | "reveal-item" | "badge" | "divider";

export interface Step {
  type: StepType;
  text?: { en: string; zh: string };
  option?: {
    id: "A" | "B" | "C";
    label: { en: string; zh: string };
    description: { en: string; zh: string };
    faction: { en: string; zh: string };
    trap: { en: string; zh: string };
  };
  proscons?: {
    option: "A" | "B" | "C";
    label: { en: string; zh: string };
    pro: { en: string; zh: string };
    con: { en: string; zh: string };
    tension: { en: string; zh: string };
  };
  reveal?: {
    company: string;
    what: { en: string; zh: string };
    insight: { en: string; zh: string };
  };
}

export interface Slide {
  id: number;
  decisionPoint: number;
  type: "intro" | "context" | "options" | "proscons" | "reveal";
  steps: Step[];
}

// INTRO SLIDES (Decision Point 0)
const introSlides: Slide[] = [
  {
    id: 1,
    decisionPoint: 0,
    type: "intro",
    steps: [
      { type: "badge", text: { en: "ESG-Linked Executive Compensation", zh: "ESG高管薪酬激励" } },
      { type: "heading", text: { en: "Aegis Global Materials", zh: "盾牌全球材料集团" } },
      { type: "paragraph", text: { en: "A multinational industrial conglomerate with 45,000 employees across mining, logistics, and energy. Market cap: $15 billion.", zh: "跨国工业集团，45,000名员工，业务涵盖采矿、物流和能源。市值150亿美元。" } },
    ],
  },
  {
    id: 2,
    decisionPoint: 0,
    type: "intro",
    steps: [
      { type: "subheading", text: { en: "The Merger & The Challenge", zh: "并购与挑战" } },
      { type: "paragraph", text: { en: "AGM recently acquired a major competitor. The integration is messy: overlapping operations, cultural clashes, and worker safety concerns.", zh: "AGM最近收购了一家主要竞争对手。整合困难重重：业务重叠、文化冲突、工人安全问题。" } },
      { type: "paragraph", text: { en: "The CEO's contract expires in 4 months. Activist investors are watching. The Board must decide: how much should ESG matter in executive pay?", zh: "CEO合同4个月后到期。激进投资者在观察。董事会必须决定：ESG在高管薪酬中应该占多大比重？" } },
    ],
  },
];

// DECISION POINT 1: The Balance of Financial vs. Non-Financial Metrics
const dp1Slides: Slide[] = [
  {
    id: 3,
    decisionPoint: 1,
    type: "context",
    steps: [
      { type: "heading", text: { en: "Decision Point 1: ESG Weight in Compensation", zh: "决策点1：薪酬中的ESG权重" } },
      { type: "paragraph", text: { en: "The Board faces a three-way stakeholder conflict over how much weight to give ESG metrics in the CEO's bonus package.", zh: "董事会面临三方利益相关者的冲突，涉及在CEO奖金中给予ESG指标多大权重。" } },
      { type: "paragraph", text: { en: "Proxy advisory firms threaten to recommend 'vote against' the Board. Activist hedge funds threaten to remove the CEO. Traditional shareholders demand financial focus.", zh: "代理顾问公司威胁建议投票反对董事会。激进对冲基金威胁撤换CEO。传统股东要求关注财务。" } },
      { type: "paragraph", text: { en: "Each option has a hidden trap. Each will anger someone. The choice is genuinely uncomfortable.", zh: "每个选项都有隐藏的陷阱。每个选项都会激怒某些人。这个选择真的很困难。" } },
    ],
  },
  {
    id: 4,
    decisionPoint: 1,
    type: "options",
    steps: [
      { type: "heading", text: { en: "What should the Board do?", zh: "董事会应该怎么做？" } },
      {
        type: "option-card",
        option: {
          id: "A",
          label: { en: "Option A: Conservative (10% ESG)", zh: "选项A：保守（10% ESG）" },
          description: { en: "Keep ESG as a minor component. CEO must hit financial targets first.", zh: "将ESG作为次要成分。CEO必须首先达到财务目标。" },
          faction: { en: "Backed by: Traditional shareholders, activist hedge funds (who want CEO removed if he fails financially)", zh: "支持者：传统股东、激进对冲基金（希望CEO财务失败时被撤换）" },
          trap: { en: "Hidden trap: If a worker dies on the job this year, the CEO still earns a full bonus. Reputational disaster.", zh: "隐藏陷阱：如果今年有工人在工作中死亡，CEO仍然获得全额奖金。声誉灾难。" },
        },
      },
      {
        type: "option-card",
        option: {
          id: "B",
          label: { en: "Option B: Aggressive (50/50 Split)", zh: "选项B：激进（50/50分割）" },
          description: { en: "ESG and financial targets carry equal weight. CEO must balance both.", zh: "ESG和财务目标权重相等。CEO必须平衡两者。" },
          faction: { en: "Backed by: Proxy advisory firms, ESG-focused institutional investors, sustainability advocates", zh: "支持者：代理顾问公司、关注ESG的机构投资者、可持续发展倡导者" },
          trap: { en: "Hidden trap: The CEO may be forced to resign if ESG targets slip. But the CEO is rumored to be retiring anyway — he's gaming the system.", zh: "隐藏陷阱：如果ESG目标下滑，CEO可能被迫辞职。但CEO据传本来就打算退休——他在玩系统。" },
        },
      },
      {
        type: "option-card",
        option: {
          id: "C",
          label: { en: "Option C: Balanced with Discretion (20-25% ESG + Board Override)", zh: "选项C：平衡且有裁量权（20-25% ESG +董事会覆盖）" },
          description: { en: "ESG is meaningful but not dominant. Board retains discretion to override metrics in extraordinary circumstances.", zh: "ESG有意义但不占主导。董事会保留在特殊情况下覆盖指标的裁量权。" },
          faction: { en: "Backed by: Board majority, institutional investors seeking stability, pragmatists", zh: "支持者：董事会多数派、寻求稳定的机构投资者、实用主义者" },
          trap: { en: "Hidden trap: The Board's discretion to override is a loophole. ESG becomes meaningless if the Board can always waive it.", zh: "隐藏陷阱：董事会的覆盖裁量权是个漏洞。如果董事会总能豁免，ESG就变得毫无意义。" },
        },
      },
    ],
  },
  {
    id: 5,
    decisionPoint: 1,
    type: "proscons",
    steps: [
      { type: "heading", text: { en: "Pros and Cons", zh: "优势和劣势" } },
      {
        type: "proscons-row",
        proscons: {
          option: "A",
          label: { en: "Option A: Conservative (10%)", zh: "选项A：保守（10%）" },
          pro: { en: "Aligns with shareholder value maximization. CEO focused on bottom line. Clear, simple metrics.", zh: "符合股东价值最大化。CEO专注底线。指标清晰、简单。" },
          con: { en: "ESG ignored. Worker safety treated as cost, not value. Proxy firms vote against Board. Reputational risk if crisis occurs.", zh: "ESG被忽视。工人安全被视为成本，而非价值。代理公司投票反对董事会。如果发生危机，声誉风险。" },
          tension: { en: "Shareholder returns vs. human safety. Profit vs. purpose.", zh: "股东回报 vs. 人身安全。利润 vs. 目的。" },
        },
      },
      {
        type: "proscons-row",
        proscons: {
          option: "B",
          label: { en: "Option B: Aggressive (50/50)", zh: "选项B：激进（50/50）" },
          pro: { en: "Strong ESG signal. Proxy firms approve. Attracts ESG-focused capital. CEO incentivized to improve safety, emissions, governance.", zh: "强烈的ESG信号。代理公司批准。吸引关注ESG的资本。CEO有动力改善安全、排放、治理。" },
          con: { en: "CEO may resign if ESG targets slip (even temporarily). Destabilizes leadership during merger. But CEO is rumored to be retiring anyway — he may use this as an exit.", zh: "如果ESG目标下滑（即使暂时），CEO可能辞职。在并购期间不稳定领导。但CEO据传本来就打算退休——他可能以此作为退出。" },
          tension: { en: "ESG commitment vs. leadership continuity. Idealism vs. pragmatism.",zh: "ESG承诺 vs. 领导连续性。理想主义 vs. 实用主义。" },
        },
      },
      {
        type: "proscons-row",
        proscons: {
          option: "C",
          label: { en: "Option C: Balanced with Discretion (20-25% + Override)", zh: "选项C：平衡且有裁量权（20-25% +覆盖）" },
          pro: { en: "Signals ESG commitment without being extreme. Board flexibility for genuine crises. Appeases both camps. Stable leadership.", zh: "表示ESG承诺但不过分。董事会在真正危机时有灵活性。安抚两方。稳定领导。" },
          con: { en: "Discretion becomes a loophole. ESG metrics lose teeth if Board always waives them. Proxy firms see it as half-hearted. Activists see it as a cop-out.", zh: "裁量权变成漏洞。如果董事会总是豁免，ESG指标失效。代理公司认为这是半心半意。激进人士认为这是逃避。" },
          tension: { en: "Commitment vs. flexibility. Principle vs. practicality.", zh: "承诺 vs. 灵活性。原则 vs. 实用性。" },
        },
      },
    ],
  },
  {
    id: 6,
    decisionPoint: 1,
    type: "reveal",
    steps: [
      { type: "heading", text: { en: "What Really Happened", zh: "实际发生的情况" } },
      {
        type: "reveal-item",
        reveal: {
          company: "Bamboo Logistics (real case)",
          what: { en: "Chose Option C: 20% ESG weighting with Board discretion to adjust for 'extraordinary circumstances'.", zh: "选择选项C：20% ESG权重，董事会可因'非常规情况'进行调整。" },
          insight: { en: "The Board's discretion was used exactly once: to override ESG penalties when a major client demanded it. ESG became symbolic, not real.", zh: "董事会的裁量权只用过一次：当大客户要求时覆盖ESG处罚。ESG变成了象征性的，而非真实的。" },
        },
      },
      {
        type: "reveal-item",
        reveal: {
          company: "Barrick Gold (real case)",
          what: { en: "Chose Option A initially (financial focus), then shifted to Option B after a fatal accident at a merged mine.", zh: "最初选择选项A（财务重点），在并购矿山发生致命事故后转向选项B。" },
          insight: { en: "The fatality forced a reckoning. The company realized that ignoring safety in compensation was indefensible. ESG became non-negotiable.", zh: "致命事故迫使公司反思。公司意识到在薪酬中忽视安全是不可辩护的。ESG变成了不可协商的。" },
        },
      },
      {
        type: "reveal-item",
        reveal: {
          company: "Schneider Electric (real case)",
          what: { en: "Chose Option B: 50/50 ESG-financial split, with no Board override clause. Strict accountability.", zh: "选择选项B：50/50 ESG-财务分割，无董事会覆盖条款。严格问责。" },
          insight: { en: "The strict approach signaled genuine commitment. Investors responded. ESG metrics actually drove behavior change. But it required CEO buy-in and Board courage.", zh: "严格的方法表明真正的承诺。投资者做出了回应。ESG指标实际上推动了行为改变。但这需要CEO的支持和董事会的勇气。" },
        },
      },
    ],
  },
];

// DECISION POINT 2: Internal vs. External ESG Metrics
const dp2Slides: Slide[] = [
  {
    id: 7,
    decisionPoint: 2,
    type: "context",
    steps: [
      { type: "heading", text: { en: "Decision Point 2: ESG Measurement", zh: "决策点2：ESG测量" } },
      { type: "paragraph", text: { en: "Now that ESG is in the bonus, how do you measure it? Should AGM use its own internal sustainability index, rely on third-party ESG ratings, or a hybrid?", zh: "既然ESG在奖金中，你如何衡量它？AGM应该使用自己的内部可持续性指数、依赖第三方ESG评级，还是混合方法？" } },
      { type: "paragraph", text: { en: "Each approach has a hidden conflict of interest. Internal metrics can be gamed. External ratings are opaque and often lag reality.", zh: "每种方法都有隐藏的利益冲突。内部指标可以被操纵。外部评级不透明，通常滞后于现实。" } },
    ],
  },
  {
    id: 8,
    decisionPoint: 2,
    type: "options",
    steps: [
      { type: "heading", text: { en: "How should AGM measure ESG performance?", zh: "AGM应该如何衡量ESG表现？" } },
      {
        type: "option-card",
        option: {
          id: "A",
          label: { en: "Option A: Internal Index (Sustainability Scorecard)", zh: "选项A：内部指数（可持续性记分卡）" },
          description: { en: "AGM develops its own ESG scorecard with metrics chosen by management. Fast feedback, tailored to business.", zh: "AGM开发自己的ESG记分卡，指标由管理层选择。快速反馈，适应业务。" },
          faction: { en: "Backed by: CFO, operations team, management (they control the metrics)", zh: "支持者：CFO、运营团队、管理层（他们控制指标）" },
          trap: { en: "Hidden trap: Management can tweak the scorecard to ensure bonuses are paid. The metrics become self-serving.", zh: "隐藏陷阱：管理层可以调整记分卡以确保支付奖金。指标变成自我服务的。" },
        },
      },
      {
        type: "option-card",
        option: {
          id: "B",
          label: { en: "Option B: External ESG Ratings (MSCI, Sustainalytics, etc.)", zh: "选项B：外部ESG评级（MSCI、Sustainalytics等）" },
          description: { en: "Tie bonuses to third-party ESG ratings. Independent, credible, but slow and sometimes opaque.", zh: "将奖金与第三方ESG评级挂钩。独立、可信，但速度慢、有时不透明。" },
          faction: { en: "Backed by: Proxy advisors, institutional investors, ESG purists", zh: "支持者：代理顾问、机构投资者、ESG纯粹主义者" },
          trap: { en: "Hidden trap: Rating agencies are slow and sometimes get it wrong. AGM could improve operationally but not see bonus impact for 18 months. Demoralizes teams.", zh: "隐藏陷阱：评级机构速度慢，有时出错。AGM可能在运营上改进，但18个月内看不到奖金影响。打击团队士气。" },
        },
      },
      {
        type: "option-card",
        option: {
          id: "C",
          label: { en: "Option C: Hybrid (Internal + External Blend)", zh: "选项C：混合（内部+外部混合）" },
          description: { en: "60% internal scorecard (fast, actionable) + 40% external ratings (credible, independent). Best of both worlds?", zh: "60%内部记分卡（快速、可操作）+ 40%外部评级（可信、独立）。两全其美？" },
          faction: { en: "Backed by: Board pragmatists seeking balance, some institutional investors", zh: "支持者：寻求平衡的董事会实用主义者、一些机构投资者" },
          trap: { en: "Hidden trap: The hybrid approach creates two masters. If internal and external ratings diverge, which one wins? Conflict becomes inevitable.", zh: "隐藏陷阱：混合方法造成两个主人。如果内部和外部评级分歧，哪个获胜？冲突不可避免。" },
        },
      },
    ],
  },
  {
    id: 9,
    decisionPoint: 2,
    type: "proscons",
    steps: [
      { type: "heading", text: { en: "Pros and Cons", zh: "优势和劣势" } },
      {
        type: "proscons-row",
        proscons: {
          option: "A",
          label: { en: "Option A: Internal Index", zh: "选项A：内部指数" },
          pro: { en: "Fast feedback. Metrics aligned with business strategy. Management motivated to hit targets. Transparent to employees.", zh: "快速反馈。指标与业务战略一致。管理层有动力达到目标。对员工透明。" },
          con: { en: "Gaming risk: Management can adjust scorecard. Lacks external credibility. Investors skeptical. May not reflect true ESG performance.", zh: "操纵风险：管理层可以调整记分卡。缺乏外部可信度。投资者怀疑。可能不反映真实ESG表现。" },
          tension: { en: "Alignment vs. accountability. Speed vs. credibility.", zh: "一致性 vs. 问责。速度 vs. 可信度。" },
        },
      },
      {
        type: "proscons-row",
        proscons: {
          option: "B",
          label: { en: "Option B: External Ratings", zh: "选项B：外部评级" },
          pro: { en: "Independent, credible. Investors trust it. Removes gaming incentive. Aligns with market standards.", zh: "独立、可信。投资者信任。消除操纵动机。与市场标准一致。" },
          con: { en: "Slow feedback (18+ month lag). Opaque methodology. Rating agencies sometimes wrong. Teams demoralized by slow-moving targets.", zh: "反馈慢（18+个月滞后）。方法不透明。评级机构有时出错。团队因缓慢移动的目标而士气低落。" },
          tension: { en: "Credibility vs. agility. Independence vs. responsiveness.", zh: "可信度 vs. 敏捷性。独立性 vs. 响应性。" },
        },
      },
      {
        type: "proscons-row",
        proscons: {
          option: "C",
          label: { en: "Option C: Hybrid", zh: "选项C：混合" },
          pro: { en: "Combines speed and credibility. Employees see internal progress. Investors see external validation. Balanced approach.", zh: "结合速度和可信度。员工看到内部进展。投资者看到外部验证。平衡方法。" },
          con: { en: "Conflicting signals: internal and external ratings diverge. Which metric wins? Creates confusion, potential disputes over bonus calculations.", zh: "信号冲突：内部和外部评级分歧。哪个指标获胜？造成混淆，奖金计算可能产生纠纷。" },
          tension: { en: "Coherence vs. comprehensiveness. Simplicity vs. nuance.", zh: "一致性 vs. 全面性。简洁性 vs. 细微差别。" },
        },
      },
    ],
  },
  {
    id: 10,
    decisionPoint: 2,
    type: "reveal",
    steps: [
      { type: "heading", text: { en: "What Really Happened", zh: "实际发生的情况" } },
      {
        type: "reveal-item",
        reveal: {
          company: "Schneider Electric (real case)",
          what: { en: "Chose Option C: Hybrid. 50% internal Schneider Sustainability Index (SSI) + 50% external MSCI ESG rating.", zh: "选择选项C：混合。50%内部施耐德可持续性指数（SSI）+ 50%外部MSCI ESG评级。" },
          insight: { en: "The hybrid worked because Schneider had the sophistication to manage both. But it required constant calibration and transparency. Not a silver bullet.", zh: "混合方法有效，因为施耐德有能力管理两者。但这需要不断的校准和透明度。不是灵丹妙药。" },
        },
      },
    ],
  },
];

// DECISION POINT 3: Handling Uncontrollable Shocks (Crisis Dilemma)
const dp3Slides: Slide[] = [
  {
    id: 11,
    decisionPoint: 3,
    type: "context",
    steps: [
      { type: "heading", text: { en: "Decision Point 3: The Crisis Dilemma", zh: "决策点3：危机困境" } },
      { type: "paragraph", text: { en: "A global crisis hits: supply chains collapse, commodity prices crash, operations shut down. Financial targets become impossible.", zh: "全球危机来临：供应链崩溃、商品价格暴跌、运营关闭。财务目标变得不可能。" } },
      { type: "paragraph", text: { en: "But ESG targets are on track: safety is good, emissions are down. The CEO has done everything right on ESG, but the market is beyond anyone's control.", zh: "但ESG目标进展顺利：安全良好、排放下降。CEO在ESG上做得一切正确，但市场超出任何人的控制。" } },
      { type: "paragraph", text: { en: "Does the Board stick to the contract? Override it? Revise targets? Each choice sends a signal.", zh: "董事会是否坚持合同？覆盖它？修订目标？每个选择都发出信号。" } },
    ],
  },
  {
    id: 12,
    decisionPoint: 3,
    type: "options",
    steps: [
      { type: "heading", text: { en: "How should the Board respond to the crisis?", zh: "董事会应该如何应对危机？" } },
      {
        type: "option-card",
        option: {
          id: "A",
          label: { en: "Option A: Enforce the Contract Strictly", zh: "选项A：严格执行合同" },
          description: { en: "Stick to the original targets. CEO gets zero bonus because financial targets missed, even though ESG was excellent.", zh: "坚持原始目标。CEO因财务目标未达而获得零奖金，尽管ESG表现优异。" },
          faction: { en: "Backed by: Hardline shareholders, proxy advisors (contract is contract)", zh: "支持者：强硬股东、代理顾问（合同就是合同）" },
          trap: { en: "Hidden trap: Demoralizes CEO and team. They did everything right on ESG but get punished anyway. CEO may resign. Successor may abandon ESG focus.", zh: "隐藏陷阱：打击CEO和团队士气。他们在ESG上做得一切正确，但仍然受到惩罚。CEO可能辞职。继任者可能放弃ESG重点。" },
        },
      },
      {
        type: "option-card",
        option: {
          id: "B",
          label: { en: "Option B: Waive Financial Targets, Keep ESG", zh: "选项B：放弃财务目标，保留ESG" },
          description: { en: "Board exercises discretion: financial targets waived due to crisis, but CEO must still hit ESG targets to earn bonus.", zh: "董事会行使裁量权：由于危机放弃财务目标，但CEO必须仍然达到ESG目标才能获得奖金。" },
          faction: { en: "Backed by: ESG advocates, pragmatists who want to retain CEO", zh: "支持者：ESG倡导者、想保留CEO的实用主义者" },
          trap: { en: "Hidden trap: Looks like the Board is playing favorites. Shareholders may sue, claiming the Board is rewarding failure. Sets precedent that targets can always be waived.", zh: "隐藏陷阱：看起来董事会在偏袒。股东可能起诉，声称董事会在奖励失败。设定了目标总是可以被豁免的先例。" },
        },
      },
      {
        type: "option-card",
        option: {
          id: "C",
          label: { en: "Option C: Revise Targets Downward (Both Financial & ESG)", zh: "选项C：向下修订目标（财务和ESG）" },
          description: { en: "Board retroactively lowers both financial and ESG targets to reflect extraordinary circumstances. CEO can still earn bonus if revised targets hit.", zh: "董事会追溯性地降低财务和ESG目标以反映特殊情况。如果达到修订目标，CEO仍可获得奖金。" },
          faction: { en: "Backed by: Board majority seeking middle ground, some institutional investors", zh: "支持者：寻求中间立场的董事会多数派、一些机构投资者" },
          trap: { en: "Hidden trap: Looks like moving the goalposts. If targets are always revised when convenient, they become meaningless. Investors lose confidence in the metric system.", zh: "隐藏陷阱：看起来在移动球门柱。如果目标在方便时总是修订，它们就变得毫无意义。投资者对指标系统失去信心。" },
        },
      },
    ],
  },
  {
    id: 13,
    decisionPoint: 3,
    type: "proscons",
    steps: [
      { type: "heading", text: { en: "Pros and Cons", zh: "优势和劣势" } },
      {
        type: "proscons-row",
        proscons: {
          option: "A",
          label: { en: "Option A: Enforce Strictly", zh: "选项A：严格执行" },
          pro: { en: "Maintains contract integrity. Shows shareholders the Board takes metrics seriously. No favoritism. Clear precedent.", zh: "维持合同完整性。向股东表明董事会认真对待指标。无偏袒。清晰先例。" },
          con: { en: "Punishes CEO for external factors beyond control. Demoralizes team. CEO may resign. Successor may abandon ESG. Looks harsh and unfair.", zh: "因外部因素惩罚CEO超出控制范围。打击团队士气。CEO可能辞职。继任者可能放弃ESG。看起来严厉不公平。" },
          tension: { en: "Principle vs. pragmatism. Contract vs. fairness.", zh: "原则 vs. 实用性。合同 vs. 公平。" },
        },
      },
      {
        type: "proscons-row",
        proscons: {
          option: "B",
          label: { en: "Option B: Waive Financial, Keep ESG", zh: "选项B：放弃财务，保留ESG" },
          pro: { en: "Retains CEO and team. Recognizes external crisis. Rewards ESG commitment. Pragmatic and humane.", zh: "保留CEO和团队。认识到外部危机。奖励ESG承诺。实用和人道。" },
          con: { en: "Looks like favoritism. Shareholders may sue. Sets bad precedent that targets are waivable. Undermines metric credibility.", zh: "看起来像偏袒。股东可能起诉。设定了目标可豁免的坏先例。削弱指标可信度。" },
          tension: { en: "Fairness vs. flexibility. Principle vs. people.",zh: "公平 vs. 灵活。原则 vs. 人。" },
        },
      },
      {
        type: "proscons-row",
        proscons: {
          option: "C",
          label: { en: "Option C: Revise Targets", zh: "选项C：修订目标" },
          pro: { en: "Acknowledges extraordinary circumstances. Maintains some accountability. Retains CEO. Looks fair and balanced.", zh: "承认特殊情况。保持一定问责。保留CEO。看起来公平平衡。" },
          con: { en: "Moving goalposts. If targets always revised when convenient, they become meaningless. Investors lose confidence in the system.", zh: "移动球门柱。如果目标在方便时总是修订，它们变得毫无意义。投资者对系统失去信心。" },
          tension: { en: "Accountability vs. flexibility. Principle vs. pragmatism.", zh: "问责 vs. 灵活。原则 vs. 实用。" },
        },
      },
    ],
  },
  {
    id: 14,
    decisionPoint: 3,
    type: "reveal",
    steps: [
      { type: "heading", text: { en: "What Really Happened", zh: "实际发生的情况" } },
      {
        type: "reveal-item",
        reveal: {
          company: "Schneider Electric (COVID-19 crisis, 2020)",
          what: { en: "Chose Option B: Waived financial targets, kept ESG targets. CEO earned partial bonus based on ESG performance alone.", zh: "选择选项B：放弃财务目标，保留ESG目标。CEO仅基于ESG表现获得部分奖金。" },
          insight: { en: "The decision sent a powerful signal: ESG is not just window dressing; it's real. Even in crisis, the company prioritized it. Employees and investors responded positively.", zh: "这个决定发出了强有力的信号：ESG不仅仅是装饰；它是真实的。即使在危机中，公司也优先考虑它。员工和投资者做出了积极回应。" },
        },
      },
    ],
  },
];

// DECISION POINT 4: Safety & Fatalities
const dp4Slides: Slide[] = [
  {
    id: 15,
    decisionPoint: 4,
    type: "context",
    steps: [
      { type: "heading", text: { en: "Decision Point 4: Safety & Fatalities", zh: "决策点4：安全与死亡事故" } },
      { type: "paragraph", text: { en: "A worker dies in a mining accident at one of AGM's merged operations. Tragic, but not the result of recklessness—it was a rare, unforeseeable event.", zh: "AGM一个并购运营中的矿工在采矿事故中死亡。悲剧，但不是鲁莽的结果——这是一个罕见、无法预见的事件。" } },
      { type: "paragraph", text: { en: "The CEO had invested heavily in safety improvements. But the metric is binary: someone died. Now the Board must decide: does one fatality zero out the safety bonus?", zh: "CEO在安全改进上投入了大量资金。但指标是二元的：有人死了。现在董事会必须决定：一次死亡事故是否会将安全奖金归零？" } },
    ],
  },
  {
    id: 16,
    decisionPoint: 4,
    type: "options",
    steps: [
      { type: "heading", text: { en: "How should the Board handle the fatality?", zh: "董事会应该如何处理死亡事故？" } },
      {
        type: "option-card",
        option: {
          id: "A",
          label: { en: "Option A: Safety as One Metric (15% weight)", zh: "选项A：安全作为一项指标（15%权重）" },
          description: { en: "Fatality reduces the 15% safety score. CEO can still earn the other 85% of ESG bonus and full financial bonus.", zh: "死亡事故降低15%安全评分。CEO仍可获得ESG奖金的其他85%和全额财务奖金。" },
          faction: { en: "Backed by: CEO, some board members (proportional accountability)", zh: "支持者：CEO、一些董事（比例问责）" },
          trap: { en: "Hidden trap: Looks like the company values a life at 15% of the bonus. Workers see it as: if you die, management still gets paid. Massive morale and PR disaster.", zh: "隐藏陷阱：看起来公司将一条生命估值为奖金的15%。工人看到：如果你死了，管理层仍然获得报酬。巨大的士气和公关灾难。" },
        },
      },
      {
        type: "option-card",
        option: {
          id: "B",
          label: { en: "Option B: Knock-Out Clause (Fatality = Zero Bonus)", zh: "选项B：一票否决条款（死亡=零奖金）" },
          description: { en: "Any workplace fatality automatically zeroes the responsible executive's entire short-term bonus (financial + ESG).", zh: "任何工作场所死亡事故自动将相关高管的全部短期奖金（财务+ESG）归零。" },
          faction: { en: "Backed by: Union leaders, worker advocates, ESG purists, proxy advisors", zh: "支持者：工会领导、工人倡导者、ESG纯粹主义者、代理顾问" },
          trap: { en: "Hidden trap: Creates perverse incentive to cover up accidents or delay reporting. If a fatality is inevitable, management may hide it to protect bonus. Dangerous.", zh: "隐藏陷阱：创造了隐瞒事故或延迟报告的反向激励。如果死亡事故不可避免，管理层可能隐瞒以保护奖金。危险。" },
        },
      },
      {
        type: "option-card",
        option: {
          id: "C",
          label: { en: "Option C: Remove Safety from Pay", zh: "选项C：将安全从薪酬中移除" },
          description: { en: "Remove safety metrics from compensation entirely. Treat safety as a compliance issue, not a bonus driver. CEO still accountable via other means.", zh: "将安全指标从薪酬中完全移除。将安全视为合规问题，而非奖金驱动因素。CEO通过其他方式仍然负责。" },
          faction: { en: "Backed by: Some board pragmatists (safety is non-negotiable; don't tie it to pay)", zh: "支持者：一些董事会实用主义者（安全不可协商；不要将其与薪酬挂钩）" },
          trap: { en: "Hidden trap: If safety is not in the bonus, it loses priority. Management focuses on what's measured and paid. Safety becomes an afterthought.", zh: "隐藏陷阱：如果安全不在奖金中，它失去优先级。管理层关注衡量和支付的内容。安全变成事后想法。" },
        },
      },
    ],
  },
  {
    id: 17,
    decisionPoint: 4,
    type: "proscons",
    steps: [
      { type: "heading", text: { en: "Pros and Cons", zh: "优势和劣势" } },
      {
        type: "proscons-row",
        proscons: {
          option: "A",
          label: { en: "Option A: Safety as One Metric", zh: "选项A：安全作为一项指标" },
          pro: { en: "Proportional accountability. Recognizes CEO's safety investments. Doesn't overreact to one incident. Balanced approach.", zh: "比例问责。认可CEO的安全投资。不对一个事件过度反应。平衡方法。" },
          con: { en: "Looks like management values a life at 15%. PR disaster. Workers demoralized. Looks like company prioritizes profit over people.", zh: "看起来管理层将一条生命估值为15%。公关灾难。工人士气低落。看起来公司优先考虑利润而非人。" },
          tension: { en: "Accountability vs. proportionality. Principle vs. pragmatism.", zh: "问责 vs. 比例。原则 vs. 实用。" },
        },
      },
      {
        type: "proscons-row",
        proscons: {
          option: "B",
          label: { en: "Option B: Knock-Out Clause", zh: "选项B：一票否决条款" },
          pro: { en: "Strong signal that safety is paramount. Workers see management is serious. No ambiguity. Prevents any appearance of profit over people.", zh: "强烈信号表明安全至上。工人看到管理层是认真的。没有歧义。防止任何利润优于人的外观。" },
          con: { en: "Creates incentive to cover up accidents. If fatality is inevitable, management may hide it. Dangerous. Also harsh on CEO for unavoidable incidents.", zh: "创造隐瞒事故的激励。如果死亡事故不可避免，管理层可能隐瞒。危险。对CEO来说也很严厉，因为不可避免的事件。" },
          tension: { en: "Accountability vs. incentive structure. Principle vs. perverse outcomes.", zh: "问责 vs. 激励结构。原则 vs. 反向结果。" },
        },
      },
      {
        type: "proscons-row",
        proscons: {
          option: "C",
          label: { en: "Option C: Remove Safety from Pay", zh: "选项C：将安全从薪酬中移除" },
          pro: { en: "Safety is non-negotiable and should not be tied to compensation. Avoids perverse incentives. Avoids PR disaster.", zh: "安全不可协商，不应与薪酬挂钩。避免反向激励。避免公关灾难。" },
          con: { en: "If safety is not in the bonus, it loses priority. Management focuses on what's measured. Safety becomes an afterthought. Fatality rates may rise.", zh: "如果安全不在奖金中，它失去优先级。管理层关注衡量的内容。安全变成事后想法。死亡率可能上升。" },
          tension: { en: "Principle vs. incentive alignment. Idealism vs. behavior change.", zh: "原则 vs. 激励一致。理想主义 vs. 行为改变。" },
        },
      },
    ],
  },
  {
    id: 18,
    decisionPoint: 4,
    type: "reveal",
    steps: [
      { type: "heading", text: { en: "What Really Happened", zh: "实际发生的情况" } },
      {
        type: "reveal-item",
        reveal: {
          company: "Barrick Gold / Randgold (post-merger)",
          what: { en: "Chose Option B: Knock-out clause. Any fatality zeroes the responsible executive's bonus.", zh: "选择选项B：一票否决条款。任何死亡事故将相关高管的奖金归零。" },
          insight: { en: "The decision was triggered by a fatal accident at a merged mine. The company realized that proportional accountability was indefensible. Safety had to be absolute.", zh: "这个决定是由并购矿山的致命事故触发的。公司意识到比例问责是不可辩护的。安全必须是绝对的。" },
        },
      },
    ],
  },
];

// Combine all slides
export const slides: Slide[] = [
  ...introSlides,
  ...dp1Slides,
  ...dp2Slides,
  ...dp3Slides,
  ...dp4Slides,
];

// Voting options per decision point (for student voting)
export const dpOptions: Record<number, Array<{ id: "A" | "B" | "C"; label: { en: string; zh: string }; description: { en: string; zh: string } }>> = {
  1: [
    { id: "A", label: { en: "Option A: Conservative (10%)", zh: "选项A：保守（10%）" }, description: { en: "Keep ESG as a minor component", zh: "将ESG作为次要成分" } },
    { id: "B", label: { en: "Option B: Aggressive (50/50)", zh: "选项B：激进（50/50）" }, description: { en: "ESG and financial targets carry equal weight", zh: "ESG和财务目标权重相等" } },
    { id: "C", label: { en: "Option C: Balanced with Discretion", zh: "选项C：平衡且有裁量权" }, description: { en: "20-25% ESG with Board override capability", zh: "20-25% ESG加董事会覆盖能力" } },
  ],
  2: [
    { id: "A", label: { en: "Option A: Internal Index", zh: "选项A：内部指数" }, description: { en: "AGM's own sustainability scorecard", zh: "AGM自己的可持续性记分卡" } },
    { id: "B", label: { en: "Option B: External Ratings", zh: "选项B：外部评级" }, description: { en: "Third-party ESG ratings (MSCI, etc.)", zh: "第三方ESG评级（MSCI等）" } },
    { id: "C", label: { en: "Option C: Hybrid", zh: "选项C：混合" }, description: { en: "60% internal + 40% external", zh: "60%内部+40%外部" } },
  ],
  3: [
    { id: "A", label: { en: "Option A: Enforce Strictly", zh: "选项A：严格执行" }, description: { en: "Stick to original targets; CEO gets zero bonus", zh: "坚持原始目标；CEO获得零奖金" } },
    { id: "B", label: { en: "Option B: Waive Financial", zh: "选项B：放弃财务" }, description: { en: "Waive financial targets; keep ESG targets", zh: "放弃财务目标；保留ESG目标" } },
    { id: "C", label: { en: "Option C: Revise Targets", zh: "选项C：修订目标" }, description: { en: "Lower both targets to reflect crisis", zh: "降低两个目标以反映危机" } },
  ],
  4: [
    { id: "A", label: { en: "Option A: Safety as One Metric", zh: "选项A：安全作为一项指标" }, description: { en: "Fatality reduces 15% safety score", zh: "死亡事故降低15%安全评分" } },
    { id: "B", label: { en: "Option B: Knock-Out Clause", zh: "选项B：一票否决条款" }, description: { en: "Any fatality zeroes entire bonus", zh: "任何死亡事故将奖金归零" } },
    { id: "C", label: { en: "Option C: Remove Safety from Pay", zh: "选项C：将安全从薪酬中移除" }, description: { en: "Safety is compliance, not a bonus driver", zh: "安全是合规，不是奖金驱动因素" } },
  ],
};

// Voting slide IDs per DP
export const dpVotingSlideIds: Record<number, number> = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
};

// Map slide ID to DP
export const slideToDP: Record<number, number> = Object.fromEntries(
  slides.map((s) => [s.id, s.decisionPoint])
);
