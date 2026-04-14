// Bilingual slide content for all 4 Decision Points
// Order: DP4 (Safety) -> DP2 (Metrics) -> DP1 (ESG Weight) -> DP3 (Crisis)
// Each slide has "steps" for progressive click-to-reveal

export type StepType = "heading" | "subheading" | "paragraph" | "option-card" | "proscons-row" | "reveal-item" | "badge" | "divider";

export interface Step {
  type: StepType;
  text?: { en: string; zh: string };
  option?: {
    id: "A" | "B" | "C";
    label: { en: string; zh: string };
    description: { en: string; zh: string };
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
    imageUrl?: string;
    imageCaption?: { en: string; zh: string };
    narrative?: { en: string; zh: string };
    details?: Array<{ en: string; zh: string }>;
  };
}

export interface Slide {
  id: number;
  decisionPoint: number;
  type: "intro" | "context" | "options" | "proscons" | "reveal";
  steps: Step[];
}

// ═══════════════════════════════════════════════════
// INTRO SLIDES (Decision Point 0)
// ═══════════════════════════════════════════════════
const introSlides: Slide[] = [
  {
    id: 1,
    decisionPoint: 0,
    type: "intro",
    steps: [
      { type: "badge", text: { en: "ESG-Linked Executive Compensation", zh: "ESG\u6302\u94A9\u9AD8\u7BA1\u85AA\u916C" } },
      { type: "heading", text: { en: "Atlas Industries", zh: "\u963F\u7279\u62C9\u65AF\u5DE5\u4E1A\u96C6\u56E2" } },
      { type: "paragraph", text: { en: "A large multinational industrial conglomerate spanning manufacturing, logistics, and resource extraction. 45,000 employees across four continents. Market cap: $15 billion.", zh: "\u4E00\u5BB6\u5927\u578B\u8DE8\u56FD\u5DE5\u4E1A\u96C6\u56E2\uFF0C\u4E1A\u52A1\u6DB5\u76D6\u5236\u9020\u3001\u7269\u6D41\u548C\u8D44\u6E90\u5F00\u91C7\u300245,000\u540D\u5458\u5DE5\u904D\u5E03\u56DB\u5927\u6D32\u3002\u5E02\u503C150\u4EBF\u7F8E\u5143\u3002" } },
    ],
  },
  {
    id: 2,
    decisionPoint: 0,
    type: "intro",
    steps: [
      { type: "subheading", text: { en: "The Merger & The Challenge", zh: "\u5E76\u8D2D\u4E0E\u6311\u6218" } },
      { type: "paragraph", text: { en: "Atlas recently acquired a major competitor. The integration is messy: overlapping operations, cultural clashes, and worker safety concerns at remote sites.", zh: "Atlas\u6700\u8FD1\u6536\u8D2D\u4E86\u4E00\u5BB6\u4E3B\u8981\u7ADE\u4E89\u5BF9\u624B\u3002\u6574\u5408\u56F0\u96BE\u91CD\u91CD\uFF1A\u4E1A\u52A1\u91CD\u53E0\u3001\u6587\u5316\u51B2\u7A81\u3001\u8FDC\u7A0B\u7AD9\u70B9\u7684\u5DE5\u4EBA\u5B89\u5168\u95EE\u9898\u3002" } },
      { type: "paragraph", text: { en: "The Board must redesign executive compensation. Activist investors, proxy advisors, and ESG-focused funds are all watching. The CEO's contract expires in 4 months.", zh: "\u8463\u4E8B\u4F1A\u5FC5\u987B\u91CD\u65B0\u8BBE\u8BA1\u9AD8\u7BA1\u85AA\u916C\u3002\u6FC0\u8FDB\u6295\u8D44\u8005\u3001\u4EE3\u7406\u987E\u95EE\u548CESG\u57FA\u91D1\u90FD\u5728\u5173\u6CE8\u3002CEO\u5408\u540C4\u4E2A\u6708\u540E\u5230\u671F\u3002" } },
    ],
  },
];

// ═══════════════════════════════════════════════════
// DECISION POINT 1 (presented first): Safety & Fatalities
// (original DP4 content, now labeled Decision Point 1)
// ═══════════════════════════════════════════════════
const dp1Slides: Slide[] = [
  {
    id: 3,
    decisionPoint: 1,
    type: "context",
    steps: [
      { type: "heading", text: { en: "Decision Point 1: Safety & Fatalities", zh: "\u51B3\u7B56\u70B91\uFF1A\u5B89\u5168\u4E0E\u6B7B\u4EA1\u4E8B\u6545" } },
      { type: "paragraph", text: { en: "A worker dies in a mining accident at one of Atlas's merged operations. Tragic, but not the result of recklessness \u2014 it was a rare, unforeseeable event.", zh: "Atlas\u4E00\u4E2A\u5E76\u8D2D\u8FD0\u8425\u4E2D\u7684\u77FF\u5DE5\u5728\u91C7\u77FF\u4E8B\u6545\u4E2D\u6B7B\u4EA1\u3002\u60B2\u5267\uFF0C\u4F46\u4E0D\u662F\u9C81\u83BD\u7684\u7ED3\u679C\u2014\u2014\u8FD9\u662F\u4E00\u4E2A\u7F55\u89C1\u3001\u65E0\u6CD5\u9884\u89C1\u7684\u4E8B\u4EF6\u3002" } },
      { type: "paragraph", text: { en: "The CEO had invested heavily in safety improvements. But the metric is binary: someone died. Now the Board must decide: does one fatality zero out the safety bonus?", zh: "CEO\u5728\u5B89\u5168\u6539\u8FDB\u4E0A\u6295\u5165\u4E86\u5927\u91CF\u8D44\u91D1\u3002\u4F46\u6307\u6807\u662F\u4E8C\u5143\u7684\uFF1A\u6709\u4EBA\u6B7B\u4E86\u3002\u73B0\u5728\u8463\u4E8B\u4F1A\u5FC5\u987B\u51B3\u5B9A\uFF1A\u4E00\u6B21\u6B7B\u4EA1\u4E8B\u6545\u662F\u5426\u5C06\u5B89\u5168\u5956\u91D1\u5F52\u96F6\uFF1F" } },
    ],
  },
  {
    id: 4,
    decisionPoint: 1,
    type: "options",
    steps: [
      { type: "heading", text: { en: "How should the Board handle the fatality?", zh: "\u8463\u4E8B\u4F1A\u5E94\u8BE5\u5982\u4F55\u5904\u7406\u6B7B\u4EA1\u4E8B\u6545\uFF1F" } },
      {
        type: "option-card",
        option: {
          id: "A",
          label: { en: "Option A: Safety as One Weighted Metric (15%)", zh: "\u9009\u9879A\uFF1A\u5B89\u5168\u4F5C\u4E3A\u52A0\u6743\u6307\u6807\uFF0815%\uFF09" },
          description: { en: "The fatality reduces the 15% safety component. The CEO can still earn the other 85% of the bonus.", zh: "\u6B7B\u4EA1\u4E8B\u6545\u964D\u4F4E15%\u5B89\u5168\u7EC4\u4EF6\u3002CEO\u4ECD\u53EF\u83B7\u5F97\u5176\u4ED685%\u7684\u5956\u91D1\u3002" },
        },
      },
      {
        type: "option-card",
        option: {
          id: "B",
          label: { en: "Option B: Knock-Out Clause (Fatality = Zero Bonus)", zh: "\u9009\u9879B\uFF1A\u4E00\u7968\u5426\u51B3\u6761\u6B3E\uFF08\u6B7B\u4EA1=\u96F6\u5956\u91D1\uFF09" },
          description: { en: "Any workplace fatality automatically zeroes the responsible executive's entire short-term bonus.", zh: "\u4EFB\u4F55\u5DE5\u4F5C\u573A\u6240\u6B7B\u4EA1\u4E8B\u6545\u81EA\u52A8\u5C06\u8D23\u4EFB\u9AD8\u7BA1\u7684\u5168\u90E8\u77ED\u671F\u5956\u91D1\u5F52\u96F6\u3002" },
        },
      },
      {
        type: "option-card",
        option: {
          id: "C",
          label: { en: "Option C: Remove Safety from Compensation", zh: "\u9009\u9879C\uFF1A\u5C06\u5B89\u5168\u4ECE\u85AA\u916C\u4E2D\u79FB\u9664" },
          description: { en: "Remove safety metrics from compensation entirely. Treat safety as a compliance issue, not a bonus driver.", zh: "\u5C06\u5B89\u5168\u6307\u6807\u4ECE\u85AA\u916C\u4E2D\u5B8C\u5168\u79FB\u9664\u3002\u5C06\u5B89\u5168\u89C6\u4E3A\u5408\u89C4\u95EE\u9898\uFF0C\u800C\u975E\u5956\u91D1\u9A71\u52A8\u56E0\u7D20\u3002" },
        },
      },
    ],
  },
  {
    id: 5,
    decisionPoint: 1,
    type: "proscons",
    steps: [
      { type: "heading", text: { en: "Analysis: Pros, Cons & Core Tensions", zh: "\u5206\u6790\uFF1A\u4F18\u52BF\u3001\u52A3\u52BF\u4E0E\u6838\u5FC3\u5F20\u529B" } },
      {
        type: "proscons-row",
        proscons: {
          option: "A",
          label: { en: "Option A: Safety as One Metric", zh: "\u9009\u9879A\uFF1A\u5B89\u5168\u4F5C\u4E3A\u4E00\u9879\u6307\u6807" },
          pro: { en: "Proportional accountability. Recognizes CEO's safety investments. Doesn't overreact to one incident.", zh: "\u6BD4\u4F8B\u95EE\u8D23\u3002\u8BA4\u53EFCEO\u7684\u5B89\u5168\u6295\u8D44\u3002\u4E0D\u5BF9\u4E00\u4E2A\u4E8B\u4EF6\u8FC7\u5EA6\u53CD\u5E94\u3002" },
          con: { en: "Looks like the company values a life at 15% of the bonus. Workers see it as: if you die, management still gets paid. Massive morale and PR disaster.", zh: "\u770B\u8D77\u6765\u516C\u53F8\u5C06\u4E00\u6761\u751F\u547D\u4F30\u503C\u4E3A\u5956\u91D1\u768415%\u3002\u5DE5\u4EBA\u770B\u5230\uFF1A\u5982\u679C\u4F60\u6B7B\u4E86\uFF0C\u7BA1\u7406\u5C42\u4ECD\u7136\u83B7\u5F97\u62A5\u916C\u3002\u5DE8\u5927\u7684\u58EB\u6C14\u548C\u516C\u5173\u707E\u96BE\u3002" },
          tension: { en: "Proportionality vs. symbolism. What price do you put on a life?", zh: "\u6BD4\u4F8B\u6027 vs. \u8C61\u5F81\u6027\u3002\u4F60\u7ED9\u4E00\u6761\u751F\u547D\u6807\u4EC0\u4E48\u4EF7\uFF1F" },
        },
      },
      {
        type: "proscons-row",
        proscons: {
          option: "B",
          label: { en: "Option B: Knock-Out Clause", zh: "\u9009\u9879B\uFF1A\u4E00\u7968\u5426\u51B3\u6761\u6B3E" },
          pro: { en: "Strong signal that safety is paramount. Workers see management is serious. No ambiguity.", zh: "\u5F3A\u70C8\u4FE1\u53F7\u8868\u660E\u5B89\u5168\u81F3\u4E0A\u3002\u5DE5\u4EBA\u770B\u5230\u7BA1\u7406\u5C42\u662F\u8BA4\u771F\u7684\u3002\u6CA1\u6709\u6B67\u4E49\u3002" },
          con: { en: "Creates perverse incentive to cover up accidents or delay reporting. If a fatality is inevitable, management may hide it to protect bonus. Dangerous.", zh: "\u521B\u9020\u4E86\u9690\u7792\u4E8B\u6545\u6216\u5EF6\u8FDF\u62A5\u544A\u7684\u53CD\u5411\u6FC0\u52B1\u3002\u5982\u679C\u6B7B\u4EA1\u4E8B\u6545\u4E0D\u53EF\u907F\u514D\uFF0C\u7BA1\u7406\u5C42\u53EF\u80FD\u9690\u7792\u4EE5\u4FDD\u62A4\u5956\u91D1\u3002\u5371\u9669\u3002" },
          tension: { en: "Accountability vs. incentive structure. Principle vs. perverse outcomes.", zh: "\u95EE\u8D23 vs. \u6FC0\u52B1\u7ED3\u6784\u3002\u539F\u5219 vs. \u53CD\u5411\u7ED3\u679C\u3002" },
        },
      },
      {
        type: "proscons-row",
        proscons: {
          option: "C",
          label: { en: "Option C: Remove Safety from Pay", zh: "\u9009\u9879C\uFF1A\u5C06\u5B89\u5168\u4ECE\u85AA\u916C\u4E2D\u79FB\u9664" },
          pro: { en: "Safety is non-negotiable and should not be tied to compensation. Avoids perverse incentives entirely.", zh: "\u5B89\u5168\u4E0D\u53EF\u534F\u5546\uFF0C\u4E0D\u5E94\u4E0E\u85AA\u916C\u6302\u94A9\u3002\u5B8C\u5168\u907F\u514D\u53CD\u5411\u6FC0\u52B1\u3002" },
          con: { en: "If safety is not in the bonus, it loses priority. Management focuses on what's measured and paid. Safety becomes an afterthought.", zh: "\u5982\u679C\u5B89\u5168\u4E0D\u5728\u5956\u91D1\u4E2D\uFF0C\u5B83\u5931\u53BB\u4F18\u5148\u7EA7\u3002\u7BA1\u7406\u5C42\u5173\u6CE8\u8861\u91CF\u548C\u652F\u4ED8\u7684\u5185\u5BB9\u3002\u5B89\u5168\u53D8\u6210\u4E8B\u540E\u60F3\u6CD5\u3002" },
          tension: { en: "Principle vs. incentive alignment. Idealism vs. behavior change.", zh: "\u539F\u5219 vs. \u6FC0\u52B1\u4E00\u81F4\u3002\u7406\u60F3\u4E3B\u4E49 vs. \u884C\u4E3A\u6539\u53D8\u3002" },
        },
      },
    ],
  },
  {
    id: 6,
    decisionPoint: 1,
    type: "reveal",
    steps: [
      { type: "heading", text: { en: "What Really Happened", zh: "\u5b9e\u9645\u53d1\u751f\u7684\u60c5\u51b5" } },
      {
        type: "reveal-item",
        reveal: {
          company: "Barrick Gold Corporation / Randgold Resources",
          what: { en: "The real company is Barrick Gold, the world's largest gold mining corporation. On January 2, 2019, Barrick completed its nil-premium merger with Randgold Resources \u2014 a deal announced in September 2018 and valued at US$18.3 billion. Mark Bristow, formerly CEO of Randgold, became CEO of the merged entity. The new company opened for trading with a market cap exceeding US$23.75 billion.", zh: "\u771f\u5b9e\u516c\u53f8\u662f\u5df4\u91cc\u514b\u9ec4\u91d1\uff0c\u5168\u7403\u6700\u5927\u7684\u9ec4\u91d1\u77ff\u4e1a\u516c\u53f8\u30002019\u5e741\u67082\u65e5\uff0c\u5df4\u91cc\u514b\u5b8c\u6210\u4e86\u4e0e\u5170\u5fb7\u9ec4\u91d1\u8d44\u6e90\u7684\u96f6\u6ea2\u4ef7\u5408\u5e76\uff0c\u8be5\u4ea4\u6613\u4e8e2018\u5e749\u6708\u5ba3\u5e03\uff0c\u4ef7\u503c183\u4ebf\u7f8e\u5143\u3002\u539f\u5170\u5fb7\u9ec4\u91d1CEO\u9a6c\u514b\u00b7\u5e03\u91cc\u65af\u6258\u6210\u4e3a\u5408\u5e76\u540e\u5b9e\u4f53\u7684CEO\u3002\u65b0\u516c\u53f8\u4ee5\u8d85\u8fc7235\u4ebf\u7f8e\u5143\u7684\u5e02\u503c\u5f00\u59cb\u4ea4\u6613\u3002" },
          insight: { en: "The merger combined Barrick's massive scale (owning 5 of the industry's top 10 tier-one gold assets) with Randgold's operational efficiency in African mines. The Board immediately formed a new Environmental & Social Oversight Committee and appointed a group-level sustainability executive.", zh: "\u5408\u5e76\u5c06\u5df4\u91cc\u514b\u7684\u5de8\u5927\u89c4\u6a21\uff08\u62e5\u6709\u884c\u4e1a\u524d10\u4e2a\u4e00\u7ea7\u9ec4\u91d1\u8d44\u4ea7\u4e2d\u76845\u4e2a\uff09\u4e0e\u5170\u5fb7\u9ec4\u91d1\u5728\u975e\u6d32\u77ff\u5c71\u7684\u8fd0\u8425\u6548\u7387\u7ed3\u5408\u8d77\u6765\u3002\u8463\u4e8b\u4f1a\u7acb\u5373\u6210\u7acb\u4e86\u65b0\u7684\u73af\u5883\u4e0e\u793e\u4f1a\u76d1\u7763\u59d4\u5458\u4f1a\uff0c\u5e76\u4efb\u547d\u4e86\u96c6\u56e2\u7ea7\u53ef\u6301\u7eed\u53d1\u5c55\u9ad8\u7ba1\u3002" },
          imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663381269942/VUscSpHxhf3GAtdePckk5k/barrick-randgold-merger_d00180b9.jpg",
          imageCaption: { en: "Barrick Gold and Randgold Resources merger announcement, 2018", zh: "\u5df4\u91cc\u514b\u9ec4\u91d1\u4e0e\u5170\u5fb7\u9ec4\u91d1\u8d44\u6e90\u5408\u5e76\u516c\u544a\uff0c2018\u5e74" },
        },
      },
      {
        type: "reveal-item",
        reveal: {
          company: "The Safety Dilemma \u2014 What Actually Happened at Randgold",
          what: { en: "Before the merger, Randgold's short-term executive scorecard included safety as one of five categories (financial, operational, safety, environment, strategic). Safety was measured using the Lost Time Injury Frequency Rate (LTIFR). In one year, LTIFR was measured at 0.51 \u2014 a reasonable score. But a fatal accident occurred at one of Randgold's African mines that year. The Board's response: the LTIFR was adjusted to zero, wiping out the safety component of executive bonuses for that year only. Critically, this adjustment affected only the safety metric \u2014 not the other scorecard categories.", zh: "\u5408\u5e76\u524d\uff0c\u5170\u5fb7\u9ec4\u91d1\u7684\u9ad8\u7ba1\u77ed\u671f\u8bb0\u5206\u5361\u5c06\u5b89\u5168\u5217\u4e3a\u4e94\u5927\u7c7b\u522b\u4e4b\u4e00\uff08\u8d22\u52a1\u3001\u8fd0\u8425\u3001\u5b89\u5168\u3001\u73af\u5883\u3001\u6218\u7565\uff09\u3002\u5b89\u5168\u7528\u5de5\u4f24\u9891\u7387\uff08LTIFR\uff09\u8861\u91cf\u3002\u67d0\u5e74LTIFR\u6d4b\u5f970.51\u2014\u2014\u4e00\u4e2a\u5c1a\u53ef\u63a5\u53d7\u7684\u5206\u6570\u3002\u4f46\u5f53\u5e74\u5170\u5fb7\u9ec4\u91d1\u5728\u975e\u6d32\u67d0\u77ff\u5c71\u53d1\u751f\u4e86\u4e00\u8d77\u81f4\u547d\u4e8b\u6545\u3002\u8463\u4e8b\u4f1a\u7684\u56de\u5e94\uff1aLTIFR\u88ab\u8c03\u6574\u4e3a\u96f6\uff0c\u62b9\u53bb\u4e86\u5f53\u5e74\u9ad8\u7ba1\u5956\u91d1\u7684\u5b89\u5168\u90e8\u5206\u3002\u5173\u952e\u5728\u4e8e\uff1a\u8be5\u8c03\u6574\u4ec5\u5f71\u54cd\u5b89\u5168\u6307\u6807\uff0c\u800c\u975e\u5176\u4ed6\u8bb0\u5206\u5361\u7c7b\u522b\u3002" },
          insight: { en: "This is the precise dilemma the case explores: Randgold chose Option A \u2014 safety as one metric among many, adjusted to zero after a fatality. The teaching note asks students: Was this the right call? Safety was only 10% of the scorecard. Did that weighting genuinely motivate executives to prioritize worker safety?", zh: "\u8fd9\u6b63\u662f\u8be5\u6848\u4f8b\u63a2\u8ba8\u7684\u786e\u5207\u56f0\u5883\uff1a\u5170\u5fb7\u9ec4\u91d1\u9009\u62e9\u4e86\u9009\u9879A\u2014\u2014\u5b89\u5168\u4f5c\u4e3a\u591a\u4e2a\u6307\u6807\u4e4b\u4e00\uff0c\u5728\u6b7b\u4ea1\u4e8b\u6545\u540e\u8c03\u6574\u4e3a\u96f6\u3002\u6559\u5b66\u7b14\u8bb0\u8981\u6c42\u5b66\u751f\u601d\u8003\uff1a\u8fd9\u662f\u6b63\u786e\u7684\u51b3\u5b9a\u5417\uff1f\u5b89\u5168\u4ec5\u5360\u8bb0\u5206\u5361\u768410%\u3002\u8fd9\u4e2a\u6743\u91cd\u80fd\u771f\u6b63\u6fc0\u52b1\u9ad8\u7ba1\u4f18\u5148\u8003\u8651\u5de5\u4eba\u5b89\u5168\u5417\uff1f" },
          imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663381269942/VUscSpHxhf3GAtdePckk5k/barrick-mining-operations_da380c3e.jpg",
          imageCaption: { en: "Barrick Gold mining operations in Africa", zh: "\u5df4\u91cc\u514b\u9ec4\u91d1\u5728\u975e\u6d32\u7684\u91c7\u77ff\u4f5c\u4e1a" },
        },
      },
      {
        type: "reveal-item",
        reveal: {
          company: "The Compensation Backstory \u2014 Barrick's Troubled Pay History",
          what: { en: "Barrick had a deeply troubled history with executive pay. At the April 24, 2013 AGM, 85% of shareholders voted AGAINST the compensation plan \u2014 only the second time a TSX-listed company received a majority 'no' vote on pay. The trigger: Executive Chairman John Thornton (ex-Goldman Sachs President) had received an $11.9 million signing bonus plus $9.5 million salary while Barrick's stock was at a 20-year low. At the April 27, 2015 AGM, 75% voted against again when Thornton announced a 35% salary increase while the share price had lost one-third of its value.", zh: "\u5df4\u91cc\u514b\u5728\u9ad8\u7ba1\u85aa\u916c\u65b9\u9762\u6709\u7740\u6df1\u523b\u7684\u95ee\u9898\u5386\u53f2\u30022013\u5e744\u670824\u65e5\u80a1\u4e1c\u5927\u4f1a\uff0c85%\u7684\u80a1\u4e1c\u6295\u7968\u53cd\u5bf9\u85aa\u916c\u8ba1\u5212\u2014\u2014\u8fd9\u662f\u5728\u591a\u4f26\u591a\u8bc1\u5238\u4ea4\u6613\u6240\u4e0a\u5e02\u516c\u53f8\u4e2d\u7b2c\u4e8c\u6b21\u83b7\u5f97\u591a\u6570\u201c\u53cd\u5bf9\u201d\u7968\u3002\u8d77\u56e0\uff1a\u8463\u4e8b\u957f\u7ea6\u7ff0\u00b7\u6851\u987f\uff08\u524d\u9ad8\u76db\u9ad8\u7ba1\uff09\u83b7\u5f97\u4e861190\u4e07\u7f8e\u5143\u7b7e\u7ea6\u5956\u91d1\u52a0\u4e0a950\u4e07\u7f8e\u5143\u5e74\u85aa\uff0c\u800c\u5df4\u91cc\u514b\u80a1\u4ef7\u5904\u4e8e20\u5e74\u6700\u4f4e\u70b9\u30022015\u5e744\u670827\u65e5\u80a1\u4e1c\u5927\u4f1a\uff0c75%\u7684\u80a1\u4e1c\u518d\u6b21\u6295\u7968\u53cd\u5bf9\uff0c\u56e0\u4e3a\u6851\u987f\u5ba3\u5e03\u52a0\u85aa35%\uff0c\u800c\u80a1\u4ef7\u5df2\u8de8\u5893\u4e09\u5206\u4e4b\u4e00\u3002" },
          insight: { en: "Under pressure, Thornton forfeited his year-end bonus and reduced his total compensation by 76% to $3.1 million. By 2017, shareholder approval of the pay plan had recovered to 91.2%; by 2018, it reached 94.25%; by 2019 (the post-merger year), 92.07%. This history made the post-merger Board acutely sensitive to any perception that executives were being rewarded while workers suffered.", zh: "\u5728\u538b\u529b\u4e0b\uff0c\u6851\u987f\u653e\u5f03\u4e86\u5e74\u7ec8\u5956\u91d1\uff0c\u5e76\u5c06\u603b\u85aa\u916c\u51cf\u5c1176%\u81f3310\u4e07\u7f8e\u5143\u30022017\u5e74\uff0c\u80a1\u4e1c\u5bf9\u85aa\u916c\u8ba1\u5212\u7684\u6279\u51c6\u7387\u6062\u590d\u81f391.2%\uff1b2018\u5e74\u8fbe94.25%\uff1b2019\u5e74\uff08\u5408\u5e76\u540e\u5e74\uff09\u4e3a92.07%\u3002\u8fd9\u6bb5\u5386\u53f2\u4f7f\u5408\u5e76\u540e\u7684\u8463\u4e8b\u4f1a\u5bf9\u4efb\u4f55\u9ad8\u7ba1\u5728\u5de5\u4eba\u53d7\u82e6\u65f6\u83b7\u5f97\u5956\u52b1\u7684\u770b\u6cd5\u6781\u4e3a\u654f\u611f\u3002" },
          imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663381269942/VUscSpHxhf3GAtdePckk5k/mark-bristow-ceo_6839e87b.jpg",
          imageCaption: { en: "Mark Bristow, CEO of Barrick Gold (post-merger)", zh: "\u9a6c\u514b\u00b7\u5e03\u91cc\u65af\u6258\uff0c\u5df4\u91cc\u514b\u9ec4\u91d1CEO\uff08\u5408\u5e76\u540e\uff09" },
        },
      },
      {
        type: "reveal-item",
        reveal: {
          company: "The Scorecard Design Challenge (2020)",
          what: { en: "From late 2019 into early 2020, Barrick developed a new ESG scorecard with independent external sustainability experts. They benchmarked 18 indicators across 5 sub-categories: safety, social and economic development, human rights, environment, and governance. The teaching note's recommended scorecard split compensation 50% financial (ROIC, free cash flow growth, dividends, capital structure, project execution) and 50% non-financial (strategic execution, reputation & licence to operate, human resources development). Board Chair Brett Harvey stated: 'The goal of our compensation system is to drive the highest possible emotional and financial ownership among the company's senior leadership.'", zh: "\u4ece2019\u5e74\u5e95\u52302020\u5e74\u521d\uff0c\u5df4\u91cc\u514b\u4e0e\u5916\u90e8\u72ec\u7acb\u53ef\u6301\u7eed\u53d1\u5c55\u4e13\u5bb6\u5171\u540c\u5f00\u53d1\u4e86\u4e00\u4e2a\u65b0\u7684ESG\u8bb0\u5206\u5361\u3002\u4ed6\u4eec\u5bf9\u6807\u4e86\u5206\u5e03\u57285\u4e2a\u5b50\u7c7b\u522b\u4e0b\u768418\u4e2a\u6307\u6807\uff1a\u5b89\u5168\u3001\u793e\u4f1a\u548c\u7ecf\u6d4e\u53d1\u5c55\u3001\u4eba\u6743\u3001\u73af\u5883\u548c\u6cbb\u7406\u3002\u6559\u5b66\u7b14\u8bb0\u63a8\u8350\u7684\u8bb0\u5206\u5361\u5c06\u85aa\u916c\u5206\u4e3a50%\u8d22\u52a1\uff08ROIC\u3001\u81ea\u7531\u73b0\u91d1\u6d41\u589e\u957f\u3001\u80a1\u606f\u3001\u8d44\u672c\u7ed3\u6784\u3001\u9879\u76ee\u6267\u884c\uff09\u548c50%\u975e\u8d22\u52a1\uff08\u6218\u7565\u6267\u884c\u3001\u58f0\u8a89\u4e0e\u8fd0\u8425\u8bb8\u53ef\u3001\u4eba\u529b\u8d44\u6e90\u5f00\u53d1\uff09\u3002\u8463\u4e8b\u4f1a\u4e3b\u5e2d\u5e03\u96f7\u7279\u00b7\u54c8\u7ef4\u8868\u793a\uff1a'\u6211\u4eec\u85aa\u916c\u4f53\u7cfb\u7684\u76ee\u6807\u662f\u5728\u516c\u53f8\u9ad8\u7ea7\u9886\u5bfc\u5c42\u4e2d\u6fc0\u53d1\u6700\u9ad8\u7a0b\u5ea6\u7684\u60c5\u611f\u548c\u8d22\u52a1\u6240\u6709\u6743\u3002'" },
          insight: { en: "Important note: this case is a design exercise set in early 2020. The teaching note presents the 50/50 split as the recommended approach, not a confirmed post-merger implementation. The key debate \u2014 whether a fatality should zero only the safety metric or the entire bonus \u2014 remains an open question that the case invites students to resolve.", zh: "\u91cd\u8981\u8bf4\u660e\uff1a\u8be5\u6848\u4f8b\u662f\u4ee52020\u5e74\u521d\u4e3a\u80cc\u666f\u7684\u8bbe\u8ba1\u7ec3\u4e60\u3002\u6559\u5b66\u7b14\u8bb0\u5c06\u201c50/50\u5206\u5272\u201d\u4f5c\u4e3a\u63a8\u8350\u65b9\u6cd5\u800c\u975e\u5df2\u786e\u8ba4\u7684\u5408\u5e76\u540e\u5b9e\u65bd\u3002\u6838\u5fc3\u8fa9\u8bba\u2014\u2014\u6b7b\u4ea1\u4e8b\u6545\u662f\u5e94\u8be5\u4ec5\u5c06\u5b89\u5168\u6307\u6807\u5f52\u96f6\uff0c\u8fd8\u662f\u5c06\u6574\u4e2a\u5956\u91d1\u5f52\u96f6\u2014\u2014\u4ecd\u662f\u4e00\u4e2a\u5f00\u653e\u6027\u95ee\u9898\uff0c\u8be5\u6848\u4f8b\u9080\u8bf7\u5b66\u751f\u81ea\u5df1\u89e3\u51b3\u3002" },
        },
      },
    ],
  },
];

// ═══════════════════════════════════════════════════
// DECISION POINT 2 (presented second): ESG Measurement
// (original DP2 content)
// ═══════════════════════════════════════════════════
const dp2Slides: Slide[] = [
  {
    id: 7,
    decisionPoint: 2,
    type: "context",
    steps: [
      { type: "heading", text: { en: "Decision Point 2: ESG Measurement", zh: "\u51B3\u7B56\u70B92\uFF1AESG\u6D4B\u91CF" } },
      { type: "paragraph", text: { en: "Now that ESG is in the bonus, how do you measure it? Should Atlas use its own internal sustainability index, rely on third-party ESG ratings, or a hybrid?", zh: "\u65E2\u7136ESG\u5728\u5956\u91D1\u4E2D\uFF0C\u4F60\u5982\u4F55\u8861\u91CF\u5B83\uFF1FAtlas\u5E94\u8BE5\u4F7F\u7528\u81EA\u5DF1\u7684\u5185\u90E8\u53EF\u6301\u7EED\u6027\u6307\u6570\u3001\u4F9D\u8D56\u7B2C\u4E09\u65B9ESG\u8BC4\u7EA7\uFF0C\u8FD8\u662F\u6DF7\u5408\u65B9\u6CD5\uFF1F" } },
      { type: "paragraph", text: { en: "Each approach has a hidden conflict of interest. Internal metrics can be gamed. External ratings are opaque and often lag reality.", zh: "\u6BCF\u79CD\u65B9\u6CD5\u90FD\u6709\u9690\u85CF\u7684\u5229\u76CA\u51B2\u7A81\u3002\u5185\u90E8\u6307\u6807\u53EF\u4EE5\u88AB\u64CD\u7EB5\u3002\u5916\u90E8\u8BC4\u7EA7\u4E0D\u900F\u660E\uFF0C\u901A\u5E38\u6EDE\u540E\u4E8E\u73B0\u5B9E\u3002" } },
    ],
  },
  {
    id: 8,
    decisionPoint: 2,
    type: "options",
    steps: [
      { type: "heading", text: { en: "How should Atlas measure ESG performance?", zh: "Atlas\u5E94\u8BE5\u5982\u4F55\u8861\u91CFESG\u8868\u73B0\uFF1F" } },
      {
        type: "option-card",
        option: {
          id: "A",
          label: { en: "Option A: Internal Sustainability Scorecard", zh: "\u9009\u9879A\uFF1A\u5185\u90E8\u53EF\u6301\u7EED\u6027\u8BB0\u5206\u5361" },
          description: { en: "Atlas develops its own ESG scorecard with metrics chosen by management. Fast feedback, tailored to business.", zh: "Atlas\u5F00\u53D1\u81EA\u5DF1\u7684ESG\u8BB0\u5206\u5361\uFF0C\u6307\u6807\u7531\u7BA1\u7406\u5C42\u9009\u62E9\u3002\u5FEB\u901F\u53CD\u9988\uFF0C\u9002\u5E94\u4E1A\u52A1\u3002" },
        },
      },
      {
        type: "option-card",
        option: {
          id: "B",
          label: { en: "Option B: External ESG Ratings (MSCI, Sustainalytics)", zh: "\u9009\u9879B\uFF1A\u5916\u90E8ESG\u8BC4\u7EA7\uFF08MSCI\u3001Sustainalytics\uFF09" },
          description: { en: "Tie bonuses to third-party ESG ratings. Independent and credible, but slow and sometimes opaque.", zh: "\u5C06\u5956\u91D1\u4E0E\u7B2C\u4E09\u65B9ESG\u8BC4\u7EA7\u6302\u94A9\u3002\u72EC\u7ACB\u53EF\u4FE1\uFF0C\u4F46\u901F\u5EA6\u6162\u3001\u6709\u65F6\u4E0D\u900F\u660E\u3002" },
        },
      },
      {
        type: "option-card",
        option: {
          id: "C",
          label: { en: "Option C: Hybrid (Internal + External Blend)", zh: "\u9009\u9879C\uFF1A\u6DF7\u5408\uFF08\u5185\u90E8+\u5916\u90E8\u6DF7\u5408\uFF09" },
          description: { en: "60% internal scorecard (fast, actionable) + 40% external ratings (credible, independent).", zh: "60%\u5185\u90E8\u8BB0\u5206\u5361\uFF08\u5FEB\u901F\u3001\u53EF\u64CD\u4F5C\uFF09+ 40%\u5916\u90E8\u8BC4\u7EA7\uFF08\u53EF\u4FE1\u3001\u72EC\u7ACB\uFF09\u3002" },
        },
      },
    ],
  },
  {
    id: 9,
    decisionPoint: 2,
    type: "proscons",
    steps: [
      { type: "heading", text: { en: "Analysis: Pros, Cons & Core Tensions", zh: "\u5206\u6790\uFF1A\u4F18\u52BF\u3001\u52A3\u52BF\u4E0E\u6838\u5FC3\u5F20\u529B" } },
      {
        type: "proscons-row",
        proscons: {
          option: "A",
          label: { en: "Option A: Internal Index", zh: "\u9009\u9879A\uFF1A\u5185\u90E8\u6307\u6570" },
          pro: { en: "Fast feedback. Metrics aligned with business strategy. Management motivated to hit targets. Transparent to employees.", zh: "\u5FEB\u901F\u53CD\u9988\u3002\u6307\u6807\u4E0E\u4E1A\u52A1\u6218\u7565\u4E00\u81F4\u3002\u7BA1\u7406\u5C42\u6709\u52A8\u529B\u8FBE\u5230\u76EE\u6807\u3002\u5BF9\u5458\u5DE5\u900F\u660E\u3002" },
          con: { en: "Gaming risk: management can adjust scorecard to ensure bonuses. Lacks external credibility. Investors skeptical.", zh: "\u64CD\u7EB5\u98CE\u9669\uFF1A\u7BA1\u7406\u5C42\u53EF\u4EE5\u8C03\u6574\u8BB0\u5206\u5361\u4EE5\u786E\u4FDD\u5956\u91D1\u3002\u7F3A\u4E4F\u5916\u90E8\u53EF\u4FE1\u5EA6\u3002\u6295\u8D44\u8005\u6000\u7591\u3002" },
          tension: { en: "Alignment vs. accountability. Speed vs. credibility.", zh: "\u4E00\u81F4\u6027 vs. \u95EE\u8D23\u3002\u901F\u5EA6 vs. \u53EF\u4FE1\u5EA6\u3002" },
        },
      },
      {
        type: "proscons-row",
        proscons: {
          option: "B",
          label: { en: "Option B: External Ratings", zh: "\u9009\u9879B\uFF1A\u5916\u90E8\u8BC4\u7EA7" },
          pro: { en: "Independent, credible. Investors trust it. Removes gaming incentive. Aligns with market standards.", zh: "\u72EC\u7ACB\u3001\u53EF\u4FE1\u3002\u6295\u8D44\u8005\u4FE1\u4EFB\u3002\u6D88\u9664\u64CD\u7EB5\u52A8\u673A\u3002\u4E0E\u5E02\u573A\u6807\u51C6\u4E00\u81F4\u3002" },
          con: { en: "Slow feedback (18+ month lag). Opaque methodology. Rating agencies sometimes wrong. Teams demoralized by slow-moving targets.", zh: "\u53CD\u9988\u6162\uFF0818+\u4E2A\u6708\u6EDE\u540E\uFF09\u3002\u65B9\u6CD5\u4E0D\u900F\u660E\u3002\u8BC4\u7EA7\u673A\u6784\u6709\u65F6\u51FA\u9519\u3002\u56E2\u961F\u56E0\u7F13\u6162\u79FB\u52A8\u7684\u76EE\u6807\u800C\u58EB\u6C14\u4F4E\u843D\u3002" },
          tension: { en: "Credibility vs. agility. Independence vs. responsiveness.", zh: "\u53EF\u4FE1\u5EA6 vs. \u654F\u6377\u6027\u3002\u72EC\u7ACB\u6027 vs. \u54CD\u5E94\u6027\u3002" },
        },
      },
      {
        type: "proscons-row",
        proscons: {
          option: "C",
          label: { en: "Option C: Hybrid", zh: "\u9009\u9879C\uFF1A\u6DF7\u5408" },
          pro: { en: "Combines speed and credibility. Employees see internal progress. Investors see external validation.", zh: "\u7ED3\u5408\u901F\u5EA6\u548C\u53EF\u4FE1\u5EA6\u3002\u5458\u5DE5\u770B\u5230\u5185\u90E8\u8FDB\u5C55\u3002\u6295\u8D44\u8005\u770B\u5230\u5916\u90E8\u9A8C\u8BC1\u3002" },
          con: { en: "Conflicting signals when internal and external ratings diverge. Which metric wins? Creates confusion and potential disputes over bonus calculations.", zh: "\u5F53\u5185\u90E8\u548C\u5916\u90E8\u8BC4\u7EA7\u5206\u6B67\u65F6\u4FE1\u53F7\u51B2\u7A81\u3002\u54EA\u4E2A\u6307\u6807\u83B7\u80DC\uFF1F\u9020\u6210\u6DF7\u6DC6\u548C\u5956\u91D1\u8BA1\u7B97\u7684\u6F5C\u5728\u7EA0\u7EB7\u3002" },
          tension: { en: "Coherence vs. comprehensiveness. Simplicity vs. nuance.", zh: "\u4E00\u81F4\u6027 vs. \u5168\u9762\u6027\u3002\u7B80\u6D01\u6027 vs. \u7EC6\u5FAE\u5DEE\u522B\u3002" },
        },
      },
    ],
  },
  {
    id: 10,
    decisionPoint: 2,
    type: "reveal",
    steps: [
      { type: "heading", text: { en: "What Really Happened", zh: "\u5B9E\u9645\u53D1\u751F\u7684\u60C5\u51B5" } },
      {
        type: "reveal-item",
        reveal: {
          company: "Schneider Electric SE",
          what: { en: "The real company is Schneider Electric SE, a French multinational specializing in digital automation and energy management. Headquartered in Rueil-Malmaison, France, and listed on Euronext Paris (CAC 40), Schneider had approximately 135,000 employees and revenue of approximately \u20AC27.2 billion in 2019. CEO Jean-Pascal Tricoire, who has led the company since 2006, championed ESG-linked executive compensation as a strategic priority.", zh: "\u771F\u5B9E\u516C\u53F8\u662F\u65BD\u8010\u5FB7\u7535\u6C14SE\uFF0C\u4E00\u5BB6\u4E13\u6CE8\u4E8E\u6570\u5B57\u81EA\u52A8\u5316\u548C\u80FD\u6E90\u7BA1\u7406\u7684\u6CD5\u56FD\u8DE8\u56FD\u516C\u53F8\u3002\u603B\u90E8\u4F4D\u4E8E\u6CD5\u56FD\u9C81\u4F0A\u5C14\u9A6C\u5C71\uFF0C\u5728\u6B27\u6D32\u8BC4\u7EA7\u516C\u53F8\u5E15\u91CC\u65AF\u4E0A\u5E02\uFF08CAC 40\u6210\u5206\u80A1\uFF09\uFF0C2019\u5E74\u5458\u5DE5\u7EA6135,000\u540D\uFF0C\u8425\u6536\u7EA6272\u4EBF\u6B27\u5143\u3002CEO\u8BA9-\u5E15\u65AF\u5361\u5C14\u00B7\u7279\u91CC\u79D1\u81EA2006\u5E74\u8D77\u9886\u5BFC\u516C\u53F8\uFF0C\u5C06ESG\u6302\u94A9\u9AD8\u7BA1\u85AA\u916C\u4F5C\u4E3A\u6218\u7565\u91CD\u5FC3\u3002" },
          insight: { en: "Schneider was ranked #1 on Corporate Knights' Global 100 Most Sustainable Corporations list in 2021, and has consistently been in the top 5 since 2018. This was not accidental \u2014 it was directly tied to how they measured and rewarded ESG performance.", zh: "\u65BD\u8010\u5FB7\u57282021\u5E74\u88AB\u4F01\u4E1A\u9A91\u58EB\u8BC4\u4E3A\u5168\u7403100\u5BB6\u6700\u53EF\u6301\u7EED\u516C\u53F8\u7B2C1\u540D\uFF0C\u81EA2018\u5E74\u4EE5\u6765\u4E00\u76F4\u4F4D\u5C45\u524D5\u3002\u8FD9\u4E0D\u662F\u5076\u7136\u7684\u2014\u2014\u5B83\u4E0E\u4ED6\u4EEC\u5982\u4F55\u8861\u91CF\u548C\u5956\u52B1ESG\u8868\u73B0\u76F4\u63A5\u76F8\u5173\u3002" },
          imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663381269942/VUscSpHxhf3GAtdePckk5k/schneider-esg_333353b0.jpg",
          imageCaption: { en: "Schneider Electric headquarters", zh: "\u65BD\u8010\u5FB7\u7535\u6C14\u603B\u90E8" },
        },
      },
      {
        type: "reveal-item",
        reveal: {
          company: "The Schneider Sustainability Impact (SSI)",
          what: { en: "Schneider created its proprietary Schneider Sustainability Impact (SSI) index \u2014 an internally designed composite of more than 20 sustainability indicators spanning climate, circular economy, health & safety, diversity, ethics, and supplier engagement. Critically, the SSI is updated annually with new indicators added over time. The SSI is scored on a 0-10 scale and reported publicly. Key criticism: because it is internally defined, its legitimacy is questioned by external observers; and with 20+ indicators, it may be too complex for managers to optimize.", zh: "\u65BD\u8010\u5FB7\u521B\u5EFA\u4E86\u5176\u4E13\u6709\u7684\u65BD\u8010\u5FB7\u53EF\u6301\u7EED\u6027\u5F71\u54CD\uFF08SSI\uFF09\u6307\u6570\u2014\u2014\u4E00\u4E2A\u5185\u90E8\u8BBE\u8BA1\u7684\u7EFC\u5408\u6307\u6807\uFF0C\u5305\u542B20\u4E2A\u4EE5\u4E0A\u53EF\u6301\u7EED\u6027\u6307\u6807\uFF0C\u6DB5\u76D6\u6C14\u5019\u3001\u5FAA\u73AF\u7ECF\u6D4E\u3001\u5065\u5EB7\u4E0E\u5B89\u5168\u3001\u591A\u5143\u5316\u3001\u4F26\u7406\u548C\u4F9B\u5E94\u5546\u53C2\u4E0E\u3002SSI\u6BCF\u5E74\u66F4\u65B0\uFF0C\u9010\u5E74\u589E\u52A0\u65B0\u6307\u6807\u3002SSI\u63090-10\u5206\u5236\u8BA1\u5206\u5E76\u516C\u5F00\u62A5\u544A\u3002\u5173\u952E\u6279\u8BC4\uFF1A\u7531\u4E8E\u662F\u5185\u90E8\u5B9A\u4E49\u7684\uFF0C\u5176\u5408\u6CD5\u6027\u53D7\u5230\u8D28\u7591\uFF1B\u4E14\u6307\u6807\u8D85\u8FC720\u4E2A\uFF0C\u7BA1\u7406\u8005\u53EF\u80FD\u96BE\u4EE5\u5168\u9762\u4F18\u5316\u3002" },
          insight: { en: "The SSI was not just a measurement tool \u2014 it was a management tool. By making 21 indicators visible and tying them to executive pay, Schneider ensured that sustainability was embedded in daily operations, not just annual reports.", zh: "SSI\u4E0D\u4EC5\u4EC5\u662F\u4E00\u4E2A\u8861\u91CF\u5DE5\u5177\u2014\u2014\u5B83\u662F\u4E00\u4E2A\u7BA1\u7406\u5DE5\u5177\u3002\u901A\u8FC7\u4F7F21\u4E2A\u6307\u6807\u53EF\u89C1\u5E76\u5C06\u5176\u4E0E\u9AD8\u7BA1\u85AA\u916C\u6302\u94A9\uFF0C\u65BD\u8010\u5FB7\u786E\u4FDD\u53EF\u6301\u7EED\u6027\u5D4C\u5165\u65E5\u5E38\u8FD0\u8425\uFF0C\u800C\u4E0D\u4EC5\u4EC5\u662F\u5E74\u5EA6\u62A5\u544A\u3002" },
          imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663381269942/VUscSpHxhf3GAtdePckk5k/schneider-sustainability-impact_7baa5262.png",
          imageCaption: { en: "Schneider Sustainability Impact (SSI) dashboard", zh: "\u65BD\u8010\u5FB7\u53EF\u6301\u7EED\u6027\u5F71\u54CDSSI\u4EEA\u8868\u677F" },
        },
      },
      {
        type: "reveal-item",
        reveal: {
          company: "The Hybrid Compensation Design",
          what: { en: "Schneider chose a hybrid approach \u2014 but the split was NOT 50/50. The actual CEO short-term incentive (STI) was structured as: 80% financial targets (40% group organic sales growth, 30% adjusted EBITDA improvement, 10% cash conversion rate) and 20% ESG via the SSI index. The long-term incentive plan (LTIP) had a different structure: 75% financial (40% EPS improvement, 35% TSR) and 25% ESG via four external ESG rating agencies \u2014 Sustainalytics, RobecoSAM, Vigeo Eiris, and Asset4 (Refinitiv).", zh: "\u65BD\u8010\u5FB7\u9009\u62E9\u4E86\u6DF7\u5408\u65B9\u6CD5\u2014\u2014\u4F46\u5206\u914D\u5E76\u975E50/50\u3002\u5B9E\u9645\u7684CEO\u77ED\u671F\u6FC0\u52B1\uFF08STI\uFF09\u7ED3\u6784\u4E3A\uFF1A80%\u8D22\u52A1\u76EE\u6807\uFF0840%\u96C6\u56E2\u6709\u673A\u9500\u552E\u589E\u957F\u300130%\u8C03\u6574\u540EEBITDA\u6539\u5584\u300110%\u73B0\u91D1\u8F6C\u5316\u7387\uFF09\u548C20%ESG\uFF08\u901A\u8FC7SSI\u6307\u6570\uFF09\u3002\u957F\u671F\u6FC0\u52B1\u8BA1\u5212\uFF08LTIP\uFF09\u7ED3\u6784\u4E0D\u540C\uFF1A75%\u8D22\u52A1\uFF0840%EPS\u6539\u5584\u300135%TSR\uFF09\u548C25%ESG\uFF08\u901A\u8FC74\u5BB6\u5916\u90E8ESG\u8BC4\u7EA7\u673A\u6784\u2014\u2014Sustainalytics\u3001RobecoSAM\u3001Vigeo Eiris\u548CAsset4\uFF09\u3002" },
          insight: { en: "A critical finding from the case: the four external ESG rating agencies (Sustainalytics, RobecoSAM, Vigeo Eiris, Asset4) often disagree with each other. Research shows the average correlation between overall ESG scores from different agencies is only 0.54 \u2014 and for the Governance (G) component, it drops to just 0.30. This means different agencies are measuring fundamentally different things. This is why Schneider used four agencies rather than one: to reduce the risk that any single agency's methodology would distort the bonus calculation.", zh: "\u8BE5\u6848\u4F8B\u7684\u4E00\u4E2A\u5173\u952E\u53D1\u73B0\uFF1A\u56DB\u5BB6\u5916\u90E8ESG\u8BC4\u7EA7\u673A\u6784\uFF08Sustainalytics\u3001RobecoSAM\u3001Vigeo Eiris\u3001Asset4\uFF09\u7684\u8BC4\u7EA7\u7ED3\u679C\u7ECF\u5E38\u4E0D\u4E00\u81F4\u3002\u7814\u7A76\u8868\u660E\uFF0C\u4E0D\u540C\u673A\u6784\u7684\u6574\u4F53ESG\u8BC4\u5206\u5E73\u5747\u76F8\u5173\u6027\u4EC5\u4E3A0.54\u2014\u2014\u6CBB\u7406\uFF08G\uFF09\u90E8\u5206\u66F4\u4F4E\u81F30.30\u3002\u8FD9\u610F\u5473\u7740\u4E0D\u540C\u673A\u6784\u5728\u672C\u8D28\u4E0A\u8861\u91CF\u7684\u662F\u4E0D\u540C\u7684\u4E1C\u897F\u3002\u8FD9\u5C31\u662F\u65BD\u8010\u5FB7\u4F7F\u7528\u56DB\u5BB6\u673A\u6784\u800C\u975E\u4E00\u5BB6\u7684\u539F\u56E0\uFF1A\u51CF\u5C11\u4EFB\u4F55\u5355\u4E00\u673A\u6784\u7684\u65B9\u6CD5\u8BBA\u5BFC\u81F4\u5956\u91D1\u8BA1\u7B97\u5931\u771F\u7684\u98CE\u9669\u3002" },
          imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663381269942/VUscSpHxhf3GAtdePckk5k/tricoire-ceo_2b0ba8b3.jpg",
          imageCaption: { en: "Jean-Pascal Tricoire, CEO of Schneider Electric (2006-2023)", zh: "\u8BA9-\u5E15\u65AF\u5361\u5C14\u00B7\u7279\u91CC\u79D1\uFF0C\u65BD\u8010\u5FB7\u7535\u6C14CEO\uFF082006-2023\uFF09" },
        },
      },
      {
        type: "reveal-item",
        reveal: {
          company: "Key Lesson",
          what: { en: "The hybrid approach succeeded because Schneider invested heavily in making the internal index credible: quarterly public reporting, third-party auditing of SSI data, and a dedicated Chief Sustainability Officer reporting directly to the CEO. The external ratings served as a check on internal optimism.", zh: "\u6DF7\u5408\u65B9\u6CD5\u6210\u529F\u662F\u56E0\u4E3A\u65BD\u8010\u5FB7\u5927\u529B\u6295\u8D44\u4F7F\u5185\u90E8\u6307\u6570\u5177\u6709\u53EF\u4FE1\u5EA6\uFF1A\u5B63\u5EA6\u516C\u5F00\u62A5\u544A\u3001SSI\u6570\u636E\u7684\u7B2C\u4E09\u65B9\u5BA1\u8BA1\uFF0C\u4EE5\u53CA\u76F4\u63A5\u5411CEO\u6C47\u62A5\u7684\u4E13\u804C\u9996\u5E2D\u53EF\u6301\u7EED\u6027\u5B98\u3002\u5916\u90E8\u8BC4\u7EA7\u4F5C\u4E3A\u5BF9\u5185\u90E8\u4E50\u89C2\u4E3B\u4E49\u7684\u68C0\u67E5\u3002" },
          insight: { en: "Contrast with Bamboo Logistics: a smaller company that tried an internal-only approach but lacked the resources for credible measurement, leading to gaming and skepticism. The lesson is that the right metric depends on organizational maturity \u2014 not just good intentions.", zh: "\u4E0E\u7AF9\u5B50\u7269\u6D41\u5BF9\u6BD4\uFF1A\u4E00\u5BB6\u8F83\u5C0F\u7684\u516C\u53F8\u5C1D\u8BD5\u4E86\u7EAF\u5185\u90E8\u65B9\u6CD5\uFF0C\u4F46\u7F3A\u4E4F\u53EF\u4FE1\u8861\u91CF\u7684\u8D44\u6E90\uFF0C\u5BFC\u81F4\u64CD\u7EB5\u548C\u6000\u7591\u3002\u6559\u8BAD\u662F\uFF0C\u6B63\u786E\u7684\u6307\u6807\u53D6\u51B3\u4E8E\u7EC4\u7EC7\u6210\u719F\u5EA6\u2014\u2014\u800C\u4E0D\u4EC5\u4EC5\u662F\u597D\u610F\u56FE\u3002" },
        },
      },
    ],
  },
];

// ═══════════════════════════════════════════════════
// DECISION POINT 3 (presented third): ESG Weight in Compensation
// (original DP1 content)
// ═══════════════════════════════════════════════════
const dp3Slides: Slide[] = [
  {
    id: 11,
    decisionPoint: 3,
    type: "context",
    steps: [
      { type: "heading", text: { en: "Decision Point 3: ESG Weight in Compensation", zh: "\u51B3\u7B56\u70B93\uFF1A\u85AA\u916C\u4E2D\u7684ESG\u6743\u91CD" } },
      { type: "paragraph", text: { en: "The Board faces a three-way stakeholder conflict over how much weight to give ESG metrics in the CEO's bonus package.", zh: "\u8463\u4E8B\u4F1A\u9762\u4E34\u4E09\u65B9\u5229\u76CA\u76F8\u5173\u8005\u7684\u51B2\u7A81\uFF0C\u6D89\u53CA\u5728CEO\u5956\u91D1\u4E2D\u7ED9\u4E88ESG\u6307\u6807\u591A\u5927\u6743\u91CD\u3002" } },
      { type: "paragraph", text: { en: "Proxy advisory firms threaten to recommend 'vote against' the Board. Activist hedge funds threaten to remove the CEO. Traditional shareholders demand financial focus.", zh: "\u4EE3\u7406\u987E\u95EE\u516C\u53F8\u5A01\u80C1\u5EFA\u8BAE\u6295\u7968\u53CD\u5BF9\u8463\u4E8B\u4F1A\u3002\u6FC0\u8FDB\u5BF9\u51B2\u57FA\u91D1\u5A01\u80C1\u64A4\u6362CEO\u3002\u4F20\u7EDF\u80A1\u4E1C\u8981\u6C42\u5173\u6CE8\u8D22\u52A1\u3002" } },
      { type: "paragraph", text: { en: "Each option has a hidden trap. Each will anger someone. The choice is genuinely uncomfortable.", zh: "\u6BCF\u4E2A\u9009\u9879\u90FD\u6709\u9690\u85CF\u7684\u9677\u9631\u3002\u6BCF\u4E2A\u9009\u9879\u90FD\u4F1A\u6FC0\u6012\u67D0\u4E9B\u4EBA\u3002\u8FD9\u4E2A\u9009\u62E9\u771F\u7684\u5F88\u56F0\u96BE\u3002" } },
    ],
  },
  {
    id: 12,
    decisionPoint: 3,
    type: "options",
    steps: [
      { type: "heading", text: { en: "What should the Board do?", zh: "\u8463\u4E8B\u4F1A\u5E94\u8BE5\u600E\u4E48\u505A\uFF1F" } },
      {
        type: "option-card",
        option: {
          id: "A",
          label: { en: "Option A: Conservative (10% ESG)", zh: "\u9009\u9879A\uFF1A\u4FDD\u5B88\uFF0810% ESG\uFF09" },
          description: { en: "Keep ESG as a minor component. CEO must hit financial targets first. ESG is a tiebreaker, not a driver.", zh: "\u5C06ESG\u4F5C\u4E3A\u6B21\u8981\u7EC4\u4EF6\u3002CEO\u5FC5\u987B\u9996\u5148\u8FBE\u5230\u8D22\u52A1\u76EE\u6807\u3002ESG\u662F\u51B3\u80DC\u56E0\u7D20\uFF0C\u800C\u975E\u9A71\u52A8\u529B\u3002" },
        },
      },
      {
        type: "option-card",
        option: {
          id: "B",
          label: { en: "Option B: Aggressive (50/50 Split)", zh: "\u9009\u9879B\uFF1A\u6FC0\u8FDB\uFF0850/50\u5206\u5272\uFF09" },
          description: { en: "ESG and financial targets carry equal weight. CEO must balance both or face consequences.", zh: "ESG\u548C\u8D22\u52A1\u76EE\u6807\u6743\u91CD\u76F8\u7B49\u3002CEO\u5FC5\u987B\u5E73\u8861\u4E24\u8005\uFF0C\u5426\u5219\u9762\u4E34\u540E\u679C\u3002" },
        },
      },
      {
        type: "option-card",
        option: {
          id: "C",
          label: { en: "Option C: Balanced with Board Discretion (20-25% ESG)", zh: "\u9009\u9879C\uFF1A\u5E73\u8861\u4E14\u6709\u88C1\u91CF\u6743\uFF0820-25% ESG\uFF09" },
          description: { en: "ESG is meaningful but not dominant. Board retains discretion to override metrics in extraordinary circumstances.", zh: "ESG\u6709\u610F\u4E49\u4F46\u4E0D\u5360\u4E3B\u5BFC\u3002\u8463\u4E8B\u4F1A\u4FDD\u7559\u5728\u7279\u6B8A\u60C5\u51B5\u4E0B\u8986\u76D6\u6307\u6807\u7684\u88C1\u91CF\u6743\u3002" },
        },
      },
    ],
  },
  {
    id: 13,
    decisionPoint: 3,
    type: "proscons",
    steps: [
      { type: "heading", text: { en: "Analysis: Pros, Cons & Core Tensions", zh: "\u5206\u6790\uFF1A\u4F18\u52BF\u3001\u52A3\u52BF\u4E0E\u6838\u5FC3\u5F20\u529B" } },
      {
        type: "proscons-row",
        proscons: {
          option: "A",
          label: { en: "Option A: Conservative (10%)", zh: "\u9009\u9879A\uFF1A\u4FDD\u5B88\uFF0810%\uFF09" },
          pro: { en: "Aligns with shareholder value maximization. CEO focused on bottom line. Clear, simple metrics.", zh: "\u7B26\u5408\u80A1\u4E1C\u4EF7\u503C\u6700\u5927\u5316\u3002CEO\u4E13\u6CE8\u5E95\u7EBF\u3002\u6307\u6807\u6E05\u6670\u3001\u7B80\u5355\u3002" },
          con: { en: "ESG ignored. Worker safety treated as cost, not value. Proxy firms vote against Board. Reputational risk if crisis occurs.", zh: "ESG\u88AB\u5FFD\u89C6\u3002\u5DE5\u4EBA\u5B89\u5168\u88AB\u89C6\u4E3A\u6210\u672C\uFF0C\u800C\u975E\u4EF7\u503C\u3002\u4EE3\u7406\u516C\u53F8\u6295\u7968\u53CD\u5BF9\u8463\u4E8B\u4F1A\u3002\u5982\u679C\u53D1\u751F\u5371\u673A\uFF0C\u58F0\u8A89\u98CE\u9669\u3002" },
          tension: { en: "Shareholder returns vs. human safety. Profit vs. purpose.", zh: "\u80A1\u4E1C\u56DE\u62A5 vs. \u4EBA\u8EAB\u5B89\u5168\u3002\u5229\u6DA6 vs. \u76EE\u7684\u3002" },
        },
      },
      {
        type: "proscons-row",
        proscons: {
          option: "B",
          label: { en: "Option B: Aggressive (50/50)", zh: "\u9009\u9879B\uFF1A\u6FC0\u8FDB\uFF0850/50\uFF09" },
          pro: { en: "Strong ESG signal. Proxy firms approve. Attracts ESG-focused capital. CEO incentivized to improve safety, emissions, governance.", zh: "\u5F3A\u70C8\u7684ESG\u4FE1\u53F7\u3002\u4EE3\u7406\u516C\u53F8\u6279\u51C6\u3002\u5438\u5F15\u5173\u6CE8ESG\u7684\u8D44\u672C\u3002CEO\u6709\u52A8\u529B\u6539\u5584\u5B89\u5168\u3001\u6392\u653E\u3001\u6CBB\u7406\u3002" },
          con: { en: "CEO may resign if ESG targets slip. Destabilizes leadership during merger. CEO rumored to be retiring \u2014 may game the system.", zh: "\u5982\u679CESG\u76EE\u6807\u4E0B\u6ED1\uFF0CCEO\u53EF\u80FD\u8F9E\u804C\u3002\u5728\u5E76\u8D2D\u671F\u95F4\u4E0D\u7A33\u5B9A\u9886\u5BFC\u3002CEO\u636E\u4F20\u8981\u9000\u4F11\u2014\u2014\u53EF\u80FD\u5229\u7528\u7CFB\u7EDF\u3002" },
          tension: { en: "ESG commitment vs. leadership continuity. Idealism vs. pragmatism.", zh: "ESG\u627F\u8BFA vs. \u9886\u5BFC\u8FDE\u7EED\u6027\u3002\u7406\u60F3\u4E3B\u4E49 vs. \u5B9E\u7528\u4E3B\u4E49\u3002" },
        },
      },
      {
        type: "proscons-row",
        proscons: {
          option: "C",
          label: { en: "Option C: Balanced with Discretion (20-25%)", zh: "\u9009\u9879C\uFF1A\u5E73\u8861\u4E14\u6709\u88C1\u91CF\u6743\uFF0820-25%\uFF09" },
          pro: { en: "Signals ESG commitment without being extreme. Board flexibility for genuine crises. Appeases both camps.", zh: "\u8868\u793AESG\u627F\u8BFA\u4F46\u4E0D\u8FC7\u5206\u3002\u8463\u4E8B\u4F1A\u5728\u771F\u6B63\u5371\u673A\u65F6\u6709\u7075\u6D3B\u6027\u3002\u5B89\u629A\u4E24\u65B9\u3002" },
          con: { en: "Discretion becomes a loophole. ESG metrics lose teeth if Board always waives them. Proxy firms see it as half-hearted.", zh: "\u88C1\u91CF\u6743\u53D8\u6210\u6F0F\u6D1E\u3002\u5982\u679C\u8463\u4E8B\u4F1A\u603B\u662F\u8C41\u514D\uFF0CESG\u6307\u6807\u5931\u6548\u3002\u4EE3\u7406\u516C\u53F8\u8BA4\u4E3A\u8FD9\u662F\u534A\u5FC3\u534A\u610F\u3002" },
          tension: { en: "Commitment vs. flexibility. Principle vs. practicality.", zh: "\u627F\u8BFA vs. \u7075\u6D3B\u6027\u3002\u539F\u5219 vs. \u5B9E\u7528\u6027\u3002" },
        },
      },
    ],
  },
  {
    id: 14,
    decisionPoint: 3,
    type: "reveal",
    steps: [
      { type: "heading", text: { en: "What Really Happened: Three Companies, Three Choices", zh: "\u5B9E\u9645\u53D1\u751F\u7684\u60C5\u51B5\uFF1A\u4E09\u5BB6\u516C\u53F8\uFF0C\u4E09\u79CD\u9009\u62E9" } },
      {
        type: "reveal-item",
        reveal: {
          company: "Bamboo Bridge Logistics (Singapore SME)",
          what: { en: "Bamboo Bridge Logistics is a Singapore-based SME in the logistics sector. Founded in 1994, it grew to approximately 200 employees by serving multinational clients who increasingly demanded ESG compliance from their supply chain partners. This is a design case: the company was in the process of designing its first ESG-linked compensation package when the case was written. The dilemma was real \u2014 the outcome had not yet been decided.", zh: "\u7AF9\u6865\u7269\u6D41\u662F\u4E00\u5BB6\u65B0\u52A0\u5761\u7269\u6D41\u884C\u4E1A\u7684\u4E2D\u5C0F\u4F01\u4E1A\u30021994\u5E74\u6210\u7ACB\uFF0C\u5458\u5DE5\u7EA6200\u540D\uFF0C\u901A\u8FC7\u670D\u52A1\u8D8A\u6765\u8D8A\u8981\u6C42\u4F9B\u5E94\u94FE\u5408\u4F5C\u4F19\u4F34ESG\u5408\u89C4\u7684\u8DE8\u56FD\u5BA2\u6237\u800C\u589E\u957F\u3002\u8FD9\u662F\u4E00\u4E2A\u8BBE\u8BA1\u6848\u4F8B\uFF1A\u516C\u53F8\u6B63\u5728\u8BBE\u8BA1\u5176\u7B2C\u4E00\u4E2AESG\u6302\u94A9\u85AA\u916C\u65B9\u6848\u3002\u56F0\u5883\u662F\u771F\u5B9E\u7684\u2014\u2014\u7ED3\u679C\u5C1A\u672A\u786E\u5B9A\u3002" },
          insight: { en: "Teaching note recommendation: the teaching note suggests a 20% ESG weighting with Board discretion as a reasonable starting point for an SME. Key tension: the founding CEO, who built the company, is also the one being evaluated \u2014 creating a conflict of interest in metric design. The Board must decide whether to trust management to design its own scorecard.", zh: "\u6559\u5B66\u6307\u5BFC\u5EFA\u8BAE\uFF1A\u6559\u5B66\u6307\u5BFC\u5EFA\u8BAE\u4EE520%\u7684ESG\u6743\u91CD\u52A0\u8463\u4E8B\u4F1A\u88C1\u91CF\u6743\u4F5C\u4E3A\u4E2D\u5C0F\u4F01\u4E1A\u7684\u5408\u7406\u8D77\u70B9\u3002\u5173\u952E\u5F20\u529B\uFF1A\u521B\u59CB\u4EBA\u5C45\u4E5FCEO\uFF0C\u540C\u65F6\u4E5F\u662F\u88AB\u8BC4\u4F30\u7684\u5BF9\u8C61\u2014\u2014\u5728\u6307\u6807\u8BBE\u8BA1\u4E2D\u5B58\u5728\u5229\u76CA\u51B2\u7A81\u3002\u8463\u4E8B\u4F1A\u5FC5\u987B\u51B3\u5B9A\u662F\u5426\u4FE1\u4EFB\u7BA1\u7406\u5C42\u8BBE\u8BA1\u81EA\u5DF1\u7684\u8BB0\u5206\u5361\u3002" },
          imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663381269942/VUscSpHxhf3GAtdePckk5k/green-logistics_ad560802.png",
          imageCaption: { en: "Green logistics fleet transition", zh: "\u7EFF\u8272\u7269\u6D41\u8F66\u961F\u8F6C\u578B" },
        },
      },
      {
        type: "reveal-item",
        reveal: {
          company: "Barrick Gold (Post-Merger, 2019)",
          what: { en: "Barrick Gold, after its $18.3 billion merger with Randgold in January 2019, initially kept ESG as a minor component (Option A). But after a fatal mining accident, CEO Mark Bristow pushed for a radical overhaul: 50/50 financial-ESG split with a safety knock-out clause (effectively Option B).", zh: "\u5DF4\u91CC\u514B\u9EC4\u91D12019\u5E741\u6708\u4E0E\u5170\u5FB7\u9EC4\u91D1183\u4EBF\u7F8E\u5143\u5408\u5E76\u540E\uFF0C\u6700\u521D\u5C06ESG\u4F5C\u4E3A\u6B21\u8981\u7EC4\u4EF6\uFF08\u9009\u9879A\uFF09\u3002\u4F46\u5728\u4E00\u6B21\u81F4\u547D\u77FF\u5C71\u4E8B\u6545\u540E\uFF0CCEO\u9A6C\u514B\u00B7\u5E03\u91CC\u65AF\u6258\u63A8\u52A8\u4E86\u5F7B\u5E95\u6539\u9769\uFF1A50/50\u8D22\u52A1-ESG\u5206\u5272\u52A0\u5B89\u5168\u4E00\u7968\u5426\u51B3\u6761\u6B3E\uFF08\u5B9E\u9645\u4E0A\u662F\u9009\u9879B\uFF09\u3002" },
          insight: { en: "The shift was dramatic: from treating ESG as a 10% afterthought to making it 50% of compensation. The catalyst was not strategy \u2014 it was tragedy. Sometimes it takes a crisis to break through institutional inertia.", zh: "\u8F6C\u53D8\u662F\u5267\u70C8\u7684\uFF1A\u4ECESG\u4F5C\u4E3A10%\u7684\u4E8B\u540E\u8003\u8651\u5230\u4F7F\u5176\u5360\u85AA\u916C\u768450%\u3002\u50AC\u5316\u5242\u4E0D\u662F\u6218\u7565\u2014\u2014\u800C\u662F\u60B2\u5267\u3002\u6709\u65F6\u9700\u8981\u4E00\u573A\u5371\u673A\u624D\u80FD\u7A81\u7834\u5236\u5EA6\u60F0\u6027\u3002" },
          imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663381269942/VUscSpHxhf3GAtdePckk5k/mark-bristow-ceo_6839e87b.jpg",
          imageCaption: { en: "Mark Bristow, CEO of Barrick Gold", zh: "\u9A6C\u514B\u00B7\u5E03\u91CC\u65AF\u6258\uFF0C\u5DF4\u91CC\u514B\u9EC4\u91D1CEO" },
        },
      },
      {
        type: "reveal-item",
        reveal: {
          company: "Schneider Electric (Industry Leader)",
          what: { en: "Schneider Electric's actual approach was NOT a 50/50 split. The CEO short-term incentive (STI) was 80% financial and 20% ESG (via the SSI index). The long-term incentive plan (LTIP) was 75% financial and 25% ESG (via four external rating agencies). There was NO Board override clause in the STI formula. CEO Jean-Pascal Tricoire's bonus was strictly formula-driven \u2014 if ESG targets were missed, the bonus was reduced accordingly.", zh: "\u65BD\u8010\u5FB7\u7535\u6C14\u7684\u5B9E\u9645\u65B9\u6848\u5E76\u975E50/50\u5206\u5272\u3002CEO\u77ED\u671F\u6FC0\u52B1\uFF08STI\uFF09\u4E3A80%\u8D22\u52A1\u548C20%ESG\uFF08\u901A\u8FC7SSI\u6307\u6570\uFF09\u3002\u957F\u671F\u6FC0\u52B1\u8BA1\u5212\uFF08LTIP\uFF09\u4E3A75%\u8D22\u52A1\u548C25%ESG\uFF08\u901A\u8FC74\u5BB6\u5916\u90E8\u8BC4\u7EA7\u673A\u6784\uFF09\u3002STI\u516C\u5F0F\u4E2D\u6CA1\u6709\u8463\u4E8B\u4F1A\u8986\u76D6\u6761\u6B3E\u3002CEO\u8BA9-\u5E15\u65AF\u5361\u5C14\u00B7\u7279\u91CC\u79D1\u7684\u5956\u91D1\u4E25\u683C\u6309\u516C\u5F0F\u8BA1\u7B97\u2014\u2014\u5982\u679CESG\u76EE\u6807\u672A\u8FBE\u5230\uFF0C\u5956\u91D1\u5C31\u76F8\u5E94\u51CF\u5C11\u3002" },
          insight: { en: "The key lesson from Schneider: even a 20% ESG weight in the STI, when formula-driven and publicly reported, creates real accountability. Schneider was ranked #1 on Corporate Knights' Global 100 Most Sustainable Corporations in 2021. The strict formula (no discretion) is what made it credible to investors and analysts.", zh: "\u65BD\u8010\u5FB7\u7684\u5173\u952E\u6559\u8BAD\uFF1A\u5373\u4F7F\u5728STI\u4E2D\u4EC5\u670920%\u7684ESG\u6743\u91CD\uFF0C\u53EA\u8981\u662F\u516C\u5F0F\u9A71\u52A8\u4E14\u516C\u5F00\u62A5\u544A\u7684\uFF0C\u5C31\u80FD\u521B\u9020\u771F\u5B9E\u7684\u8D23\u4EFB\u3002\u65BD\u8010\u5FB7\u57282021\u5E74\u88AB\u4F01\u4E1A\u9A91\u58EB\u8BC4\u4E3A\u5168\u7403100\u5BB6\u6700\u53EF\u6301\u7EED\u516C\u53F8\u7B2C1\u540D\u3002\u4E25\u683C\u7684\u516C\u5F0F\uFF08\u65E0\u88C1\u91CF\u6743\uFF09\u6B63\u662F\u5B83\u5BF9\u6295\u8D44\u8005\u548C\u5206\u6790\u5E08\u5177\u6709\u53EF\u4FE1\u5EA6\u7684\u539F\u56E0\u3002" },
          imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663381269942/VUscSpHxhf3GAtdePckk5k/schneider-esg_333353b0.jpg",
          imageCaption: { en: "Schneider Electric: ESG leadership", zh: "\u65BD\u8010\u5FB7\u7535\u6C14\uFF1AESG\u9886\u5BFC\u529B" },
        },
      },
      {
        type: "reveal-item",
        reveal: {
          company: "The Broader Context",
          what: { en: "The three companies represent a spectrum: Bamboo (discretion-based, symbolic ESG), Barrick (crisis-driven transformation), and Schneider (proactive, systematic ESG integration). The key variable was not the percentage \u2014 it was whether the Board was willing to let ESG have real consequences.", zh: "\u4E09\u5BB6\u516C\u53F8\u4EE3\u8868\u4E86\u4E00\u4E2A\u5149\u8C31\uFF1A\u7AF9\u5B50\u7269\u6D41\uFF08\u57FA\u4E8E\u88C1\u91CF\u6743\u7684\u8C61\u5F81\u6027ESG\uFF09\u3001\u5DF4\u91CC\u514B\u9EC4\u91D1\uFF08\u5371\u673A\u9A71\u52A8\u7684\u8F6C\u578B\uFF09\u548C\u65BD\u8010\u5FB7\u7535\u6C14\uFF08\u4E3B\u52A8\u3001\u7CFB\u7EDF\u7684ESG\u6574\u5408\uFF09\u3002\u5173\u952E\u53D8\u91CF\u4E0D\u662F\u767E\u5206\u6BD4\u2014\u2014\u800C\u662F\u8463\u4E8B\u4F1A\u662F\u5426\u613F\u610F\u8BA9ESG\u4EA7\u751F\u771F\u5B9E\u7684\u540E\u679C\u3002" },
          insight: { en: "Engine No. 1's successful proxy fight against ExxonMobil in May 2021 \u2014 winning 3 board seats with just 0.02% ownership \u2014 showed that ESG accountability is no longer optional. Investors now demand that ESG metrics have teeth, not just presence.", zh: "Engine No. 1\u57282021\u5E745\u6708\u5BF9\u57C3\u514B\u68EE\u7F8E\u5B5A\u7684\u6210\u529F\u4EE3\u7406\u6218\u2014\u2014\u4EC5\u62E50.02%\u7684\u80A1\u6743\u5C31\u8D62\u5F97\u4E863\u4E2A\u8463\u4E8B\u4F1A\u5E2D\u4F4D\u2014\u2014\u8868\u660EESG\u95EE\u8D23\u4E0D\u518D\u662F\u53EF\u9009\u7684\u3002\u6295\u8D44\u8005\u73B0\u5728\u8981\u6C42ESG\u6307\u6807\u6709\u5B9E\u9645\u7EA6\u675F\u529B\uFF0C\u800C\u4E0D\u4EC5\u4EC5\u662F\u5B58\u5728\u3002" },
          imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663381269942/VUscSpHxhf3GAtdePckk5k/engine-no1-exxon_045235b3.png",
          imageCaption: { en: "Engine No. 1 vs. ExxonMobil proxy fight, 2021", zh: "Engine No. 1\u5BF9\u57C3\u514B\u68EE\u7F8E\u5B5A\u4EE3\u7406\u6218\uFF0C2021\u5E74" },
        },
      },
    ],
  },
];

// ═══════════════════════════════════════════════════
// DECISION POINT 4 (presented last): The Crisis Dilemma
// (original DP3 content)
// ═══════════════════════════════════════════════════
const dp4Slides: Slide[] = [
  {
    id: 15,
    decisionPoint: 4,
    type: "context",
    steps: [
      { type: "heading", text: { en: "Decision Point 4: The Crisis Dilemma", zh: "\u51B3\u7B56\u70B94\uFF1A\u5371\u673A\u56F0\u5883" } },
      { type: "paragraph", text: { en: "A global crisis hits: supply chains collapse, commodity prices crash, operations shut down. Financial targets become impossible.", zh: "\u5168\u7403\u5371\u673A\u6765\u4E34\uFF1A\u4F9B\u5E94\u94FE\u5D29\u6E83\u3001\u5546\u54C1\u4EF7\u683C\u66B4\u8DCC\u3001\u8FD0\u8425\u5173\u95ED\u3002\u8D22\u52A1\u76EE\u6807\u53D8\u5F97\u4E0D\u53EF\u80FD\u3002" } },
      { type: "paragraph", text: { en: "But ESG targets are on track: safety is good, emissions are down. The CEO has done everything right on ESG, but the market is beyond anyone's control.", zh: "\u4F46ESG\u76EE\u6807\u8FDB\u5C55\u987A\u5229\uFF1A\u5B89\u5168\u826F\u597D\u3001\u6392\u653E\u4E0B\u964D\u3002CEO\u5728ESG\u4E0A\u505A\u5F97\u4E00\u5207\u6B63\u786E\uFF0C\u4F46\u5E02\u573A\u8D85\u51FA\u4EFB\u4F55\u4EBA\u7684\u63A7\u5236\u3002" } },
      { type: "paragraph", text: { en: "Does the Board stick to the contract? Override it? Revise targets? Each choice sends a signal.", zh: "\u8463\u4E8B\u4F1A\u662F\u5426\u575A\u6301\u5408\u540C\uFF1F\u8986\u76D6\u5B83\uFF1F\u4FEE\u8BA2\u76EE\u6807\uFF1F\u6BCF\u4E2A\u9009\u62E9\u90FD\u53D1\u51FA\u4FE1\u53F7\u3002" } },
    ],
  },
  {
    id: 16,
    decisionPoint: 4,
    type: "options",
    steps: [
      { type: "heading", text: { en: "How should the Board respond to the crisis?", zh: "\u8463\u4E8B\u4F1A\u5E94\u8BE5\u5982\u4F55\u5E94\u5BF9\u5371\u673A\uFF1F" } },
      {
        type: "option-card",
        option: {
          id: "A",
          label: { en: "Option A: Enforce the Contract Strictly", zh: "\u9009\u9879A\uFF1A\u4E25\u683C\u6267\u884C\u5408\u540C" },
          description: { en: "Stick to the original targets. CEO gets zero bonus because financial targets missed, despite excellent ESG.", zh: "\u575A\u6301\u539F\u59CB\u76EE\u6807\u3002CEO\u56E0\u8D22\u52A1\u76EE\u6807\u672A\u8FBE\u800C\u83B7\u5F97\u96F6\u5956\u91D1\uFF0C\u5C3D\u7BA1ESG\u8868\u73B0\u4F18\u5F02\u3002" },
        },
      },
      {
        type: "option-card",
        option: {
          id: "B",
          label: { en: "Option B: Waive Financial Targets, Keep ESG", zh: "\u9009\u9879B\uFF1A\u8C41\u514D\u8D22\u52A1\u76EE\u6807\uFF0C\u4FDD\u7559ESG" },
          description: { en: "Board exercises discretion: financial targets waived due to crisis, but CEO must still hit ESG targets to earn bonus.", zh: "\u8463\u4E8B\u4F1A\u884C\u4F7F\u88C1\u91CF\u6743\uFF1A\u7531\u4E8E\u5371\u673A\u8C41\u514D\u8D22\u52A1\u76EE\u6807\uFF0C\u4F46CEO\u5FC5\u987B\u4ECD\u7136\u8FBE\u5230ESG\u76EE\u6807\u624D\u80FD\u83B7\u5F97\u5956\u91D1\u3002" },
        },
      },
      {
        type: "option-card",
        option: {
          id: "C",
          label: { en: "Option C: Revise All Targets Downward", zh: "\u9009\u9879C\uFF1A\u5411\u4E0B\u4FEE\u8BA2\u6240\u6709\u76EE\u6807" },
          description: { en: "Board retroactively lowers both financial and ESG targets to reflect extraordinary circumstances.", zh: "\u8463\u4E8B\u4F1A\u8FFD\u6EAF\u6027\u5730\u964D\u4F4E\u8D22\u52A1\u548CESG\u76EE\u6807\u4EE5\u53CD\u6620\u7279\u6B8A\u60C5\u51B5\u3002" },
        },
      },
    ],
  },
  {
    id: 17,
    decisionPoint: 4,
    type: "proscons",
    steps: [
      { type: "heading", text: { en: "Analysis: Pros, Cons & Core Tensions", zh: "\u5206\u6790\uFF1A\u4F18\u52BF\u3001\u52A3\u52BF\u4E0E\u6838\u5FC3\u5F20\u529B" } },
      {
        type: "proscons-row",
        proscons: {
          option: "A",
          label: { en: "Option A: Enforce Strictly", zh: "\u9009\u9879A\uFF1A\u4E25\u683C\u6267\u884C" },
          pro: { en: "Maintains contract integrity. Shows shareholders the Board takes metrics seriously. No favoritism. Clear precedent.", zh: "\u7EF4\u6301\u5408\u540C\u5B8C\u6574\u6027\u3002\u5411\u80A1\u4E1C\u8868\u660E\u8463\u4E8B\u4F1A\u8BA4\u771F\u5BF9\u5F85\u6307\u6807\u3002\u65E0\u504F\u8885\u3002\u6E05\u6670\u5148\u4F8B\u3002" },
          con: { en: "Punishes CEO for external factors beyond control. Demoralizes team. CEO may resign. Successor may abandon ESG.", zh: "\u56E0\u5916\u90E8\u56E0\u7D20\u60E9\u7F5ACEO\u8D85\u51FA\u63A7\u5236\u8303\u56F4\u3002\u6253\u51FB\u56E2\u961F\u58EB\u6C14\u3002CEO\u53EF\u80FD\u8F9E\u804C\u3002\u7EE7\u4EFB\u8005\u53EF\u80FD\u653E\u5F03ESG\u3002" },
          tension: { en: "Principle vs. pragmatism. Contract vs. fairness.", zh: "\u539F\u5219 vs. \u5B9E\u7528\u6027\u3002\u5408\u540C vs. \u516C\u5E73\u3002" },
        },
      },
      {
        type: "proscons-row",
        proscons: {
          option: "B",
          label: { en: "Option B: Waive Financial, Keep ESG", zh: "\u9009\u9879B\uFF1A\u8C41\u514D\u8D22\u52A1\uFF0C\u4FDD\u7559ESG" },
          pro: { en: "Retains CEO and team. Recognizes external crisis. Rewards ESG commitment. Pragmatic and humane.", zh: "\u4FDD\u7559CEO\u548C\u56E2\u961F\u3002\u8BA4\u8BC6\u5230\u5916\u90E8\u5371\u673A\u3002\u5956\u52B1ESG\u627F\u8BFA\u3002\u5B9E\u7528\u548C\u4EBA\u9053\u3002" },
          con: { en: "Looks like favoritism. Shareholders may sue. Sets bad precedent that targets are waivable. Undermines metric credibility.", zh: "\u770B\u8D77\u6765\u50CF\u504F\u8885\u3002\u80A1\u4E1C\u53EF\u80FD\u8D77\u8BC9\u3002\u8BBE\u5B9A\u4E86\u76EE\u6807\u53EF\u8C41\u514D\u7684\u574F\u5148\u4F8B\u3002\u524A\u5F31\u6307\u6807\u53EF\u4FE1\u5EA6\u3002" },
          tension: { en: "Fairness vs. flexibility. Principle vs. people.", zh: "\u516C\u5E73 vs. \u7075\u6D3B\u3002\u539F\u5219 vs. \u4EBA\u3002" },
        },
      },
      {
        type: "proscons-row",
        proscons: {
          option: "C",
          label: { en: "Option C: Revise Targets", zh: "\u9009\u9879C\uFF1A\u4FEE\u8BA2\u76EE\u6807" },
          pro: { en: "Acknowledges extraordinary circumstances. Maintains some accountability. Retains CEO. Looks fair and balanced.", zh: "\u627F\u8BA4\u7279\u6B8A\u60C5\u51B5\u3002\u4FDD\u6301\u4E00\u5B9A\u95EE\u8D23\u3002\u4FDD\u7559CEO\u3002\u770B\u8D77\u6765\u516C\u5E73\u5E73\u8861\u3002" },
          con: { en: "Moving goalposts. If targets always revised when convenient, they become meaningless. Investors lose confidence.", zh: "\u79FB\u52A8\u7403\u95E8\u67F1\u3002\u5982\u679C\u76EE\u6807\u5728\u65B9\u4FBF\u65F6\u603B\u662F\u4FEE\u8BA2\uFF0C\u5B83\u4EEC\u53D8\u5F97\u6BEB\u65E0\u610F\u4E49\u3002\u6295\u8D44\u8005\u5931\u53BB\u4FE1\u5FC3\u3002" },
          tension: { en: "Accountability vs. flexibility. Principle vs. pragmatism.", zh: "\u95EE\u8D23 vs. \u7075\u6D3B\u3002\u539F\u5219 vs. \u5B9E\u7528\u3002" },
        },
      },
    ],
  },
  {
    id: 18,
    decisionPoint: 4,
    type: "reveal",
    steps: [
      { type: "heading", text: { en: "What Really Happened", zh: "\u5B9E\u9645\u53D1\u751F\u7684\u60C5\u51B5" } },
      {
        type: "reveal-item",
        reveal: {
          company: "Schneider Electric \u2014 COVID-19 Crisis, 2020",
          what: { en: "The real crisis was COVID-19. In Q1 2020, Schneider Electric's revenue dropped 10.2% year-over-year. Factories in China shut down in February, European operations followed in March. Supply chains collapsed globally. The company's financial targets for 2020 became unachievable overnight.", zh: "\u771F\u5B9E\u7684\u5371\u673A\u662F\u65B0\u51A0\u75AB\u60C5\u30022020\u5E74\u7B2C\u4E00\u5B63\u5EA6\uFF0C\u65BD\u8010\u5FB7\u7535\u6C14\u7684\u6536\u5165\u540C\u6BD4\u4E0B\u964D10.2%\u30022\u6708\u4E2D\u56FD\u5DE5\u5382\u5173\u95ED\uFF0C3\u6708\u6B27\u6D32\u8FD0\u8425\u7D27\u968F\u5176\u540E\u3002\u5168\u7403\u4F9B\u5E94\u94FE\u5D29\u6E83\u3002\u516C\u53F82020\u5E74\u7684\u8D22\u52A1\u76EE\u6807\u4E00\u591C\u4E4B\u95F4\u53D8\u5F97\u65E0\u6CD5\u5B9E\u73B0\u3002" },
          insight: { en: "But ESG performance told a different story. Schneider's SSI score was on track: carbon emissions were down (partly due to reduced operations), safety protocols were strong, and the company had rapidly deployed remote work for 85,000+ employees. The CEO had done everything right on ESG.", zh: "\u4F46ESG\u8868\u73B0\u544A\u8BC9\u4E86\u4E00\u4E2A\u4E0D\u540C\u7684\u6545\u4E8B\u3002\u65BD\u8010\u5FB7\u7684SSI\u5F97\u5206\u8FDB\u5C55\u987A\u5229\uFF1A\u78B3\u6392\u653E\u4E0B\u964D\uFF08\u90E8\u5206\u7531\u4E8E\u8FD0\u8425\u51CF\u5C11\uFF09\uFF0C\u5B89\u5168\u534F\u8BAE\u5F3A\u52B2\uFF0C\u516C\u53F8\u5DF2\u5FEB\u901F\u4E3A85,000+\u540D\u5458\u5DE5\u90E8\u7F72\u4E86\u8FDC\u7A0B\u5DE5\u4F5C\u3002CEO\u5728ESG\u65B9\u9762\u505A\u5F97\u4E00\u5207\u6B63\u786E\u3002" },
          imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663381269942/VUscSpHxhf3GAtdePckk5k/covid-market-crash_11780889.jpg",
          imageCaption: { en: "Global markets crash in March 2020 due to COVID-19", zh: "2020\u5E743\u6708\u56E0\u65B0\u51A0\u75AB\u60C5\u5168\u7403\u5E02\u573A\u5D29\u76D8" },
        },
      },
      {
        type: "reveal-item",
        reveal: {
          company: "The Board's Decision: Option C",
          what: { en: "The Schneider Board chose Option C: they revised the financial targets downward in July 2020 to reflect the extraordinary circumstances, while keeping ESG targets fully unchanged. The revised financial targets were: revenue growth revised from the original target to -10% (reflecting the pandemic impact), and adjusted EBITDA margin change revised to -0.8 percentage points. ESG targets via the SSI index were kept at their original 2020 levels.", zh: "\u65BD\u8010\u5FB7\u8463\u4E8B\u4F1A\u9009\u62E9\u4E86\u9009\u9879C\uFF1A\u4ED6\u4EEC\u4E8E2020\u5E747\u6708\u5411\u4E0B\u4FEE\u8BA2\u4E86\u8D22\u52A1\u76EE\u6807\u4EE5\u53CD\u6620\u7279\u6B8A\u60C5\u51B5\uFF0C\u540C\u65F6\u4FDD\u6301ESG\u76EE\u6807\u5B8C\u5168\u4E0D\u53D8\u3002\u4FEE\u8BA2\u540E\u7684\u8D22\u52A1\u76EE\u6807\u4E3A\uFF1A\u6536\u5165\u589E\u957F\u4FEE\u8BA2\u4E3A-10%\uFF08\u53CD\u6620\u75AB\u60C5\u5F71\u54CD\uFF09\uFF0C\u8C03\u6574\u540EEBITDA\u5229\u6DA6\u7387\u53D8\u5316\u4FEE\u8BA2\u4E3A-0.8\u4E2A\u767E\u5206\u70B9\u3002\u901A\u8FC7SSI\u6307\u6570\u8861\u91CF\u7684ESG\u76EE\u6807\u4FDD\u6301\u5728\u539F2020\u5E74\u6C34\u5E73\u3002" },
          insight: { en: "The rationale was explicit: COVID-19 was an external shock beyond management control. Revising financial targets to reflect the new reality was fair. But ESG targets \u2014 safety, emissions, diversity \u2014 were within management's control regardless of the pandemic, so those stayed. This is the key distinction: financial performance is exposed to macro shocks; ESG behavior is not.", zh: "\u7406\u7531\u662F\u660E\u786E\u7684\uFF1ACOVID-19\u662F\u8D85\u51FA\u7BA1\u7406\u5C42\u63A7\u5236\u7684\u5916\u90E8\u51B2\u51FB\u3002\u4FEE\u8BA2\u8D22\u52A1\u76EE\u6807\u4EE5\u53CD\u6620\u65B0\u73B0\u5B9E\u662F\u516C\u5E73\u7684\u3002\u4F46ESG\u76EE\u6807\u2014\u2014\u5B89\u5168\u3001\u6392\u653E\u3001\u591A\u5143\u5316\u2014\u2014\u65E0\u8BBA\u75AB\u60C5\u5982\u4F55\u90FD\u5728\u7BA1\u7406\u5C42\u7684\u63A7\u5236\u8303\u56F4\u5185\uFF0C\u6240\u4EE5\u4FDD\u7559\u4E86\u3002\u8FD9\u662F\u5173\u952E\u533A\u522B\uFF1A\u8D22\u52A1\u8868\u73B0\u66B4\u9732\u4E8E\u5B8F\u89C2\u51B2\u51FB\uFF1BESG\u884C\u4E3A\u5219\u4E0D\u7136\u3002" },
          imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663381269942/VUscSpHxhf3GAtdePckk5k/tricoire-ceo_2b0ba8b3.jpg",
          imageCaption: { en: "Jean-Pascal Tricoire, CEO of Schneider Electric", zh: "\u8BA9-\u5E15\u65AF\u5361\u5C14\u00B7\u7279\u91CC\u79D1\uFF0C\u65BD\u8010\u5FB7\u7535\u6C14CEO" },
        },
      },
      {
        type: "reveal-item",
        reveal: {
          company: "The Outcome and Market Response",
          what: { en: "Schneider's 2020 SSI score reached 7.47/10, exceeding the 6/10 target. The company's stock recovered to pre-COVID levels by August 2020 \u2014 faster than most industrial peers. ISS and Glass Lewis both recommended voting FOR the 2020 compensation plan. Shareholder approval was 89.7%.", zh: "\u65BD\u8010\u5FB72020\u5E74SSI\u5F97\u5206\u8FBE\u52307.47/10\uFF0C\u8D85\u8FC76/10\u7684\u76EE\u6807\u3002\u516C\u53F8\u80A1\u4EF7\u52302020\u5E748\u6708\u6062\u590D\u5230\u75AB\u60C5\u524D\u6C34\u5E73\u2014\u2014\u6BD4\u5927\u591A\u6570\u5DE5\u4E1A\u540C\u884C\u66F4\u5FEB\u3002ISS\u548CGlass Lewis\u90FD\u5EFA\u8BAE\u6295\u7968\u8D5E\u62102020\u5E74\u85AA\u916C\u8BA1\u5212\u3002\u80A1\u4E1C\u6279\u51C6\u7387\u4E3A89.7%\u3002" },
          insight: { en: "The crisis became a proof point. By keeping ESG targets during a pandemic, Schneider demonstrated that its sustainability commitment was genuine \u2014 not just a fair-weather policy. This built long-term credibility with ESG-focused investors.", zh: "\u5371\u673A\u6210\u4E3A\u4E86\u8BC1\u660E\u3002\u901A\u8FC7\u5728\u75AB\u60C5\u671F\u95F4\u4FDD\u7559ESG\u76EE\u6807\uFF0C\u65BD\u8010\u5FB7\u8BC1\u660E\u4E86\u5176\u53EF\u6301\u7EED\u6027\u627F\u8BFA\u662F\u771F\u5B9E\u7684\u2014\u2014\u800C\u4E0D\u4EC5\u4EC5\u662F\u987A\u5883\u653F\u7B56\u3002\u8FD9\u4E0E\u5173\u6CE8ESG\u7684\u6295\u8D44\u8005\u5EFA\u7ACB\u4E86\u957F\u671F\u4FE1\u8A89\u3002" },
        },
      },
      {
        type: "reveal-item",
        reveal: {
          company: "Contrast: Danone's Cautionary Tale",
          what: { en: "Compare with Danone: CEO Emmanuel Faber was a vocal ESG champion who made Danone the first listed 'Entreprise a Mission' in France (2020). But when COVID hit and financial performance suffered, activist investors Bluebell Capital and Artisan Partners demanded his removal. Faber was fired in March 2021.", zh: "\u4E0E\u8FBE\u80FD\u5BF9\u6BD4\uFF1ACEO\u57C3\u9A6C\u7EBD\u57C3\u5C14\u00B7\u6CD5\u4F2F\u662FESG\u7684\u79EF\u6781\u5021\u5BFC\u8005\uFF0C\u4F7F\u8FBE\u80FD\u6210\u4E3A\u6CD5\u56FD\u7B2C\u4E00\u5BB6\u4E0A\u5E02\u7684'\u4F7F\u547D\u4F01\u4E1A'\uFF082020\u5E74\uFF09\u3002\u4F46\u5F53\u65B0\u51A0\u75AB\u60C5\u6765\u88AD\u3001\u8D22\u52A1\u8868\u73B0\u53D7\u635F\u65F6\uFF0C\u6FC0\u8FDB\u6295\u8D44\u8005Bluebell Capital\u548CArtisan Partners\u8981\u6C42\u5C06\u5176\u514D\u804C\u3002\u6CD5\u4F2F\u4E8E2021\u5E743\u6708\u88AB\u89E3\u96C7\u3002" },
          insight: { en: "The Danone case shows the risk of Option B: if ESG commitment is not backed by financial resilience, the CEO becomes vulnerable. Schneider survived because it had both ESG credibility AND a strong recovery plan. The lesson: ESG-linked pay only works when the company can deliver on both dimensions.", zh: "\u8FBE\u80FD\u6848\u4F8B\u5C55\u793A\u4E86\u9009\u9879B\u7684\u98CE\u9669\uFF1A\u5982\u679CESG\u627F\u8BFA\u6CA1\u6709\u8D22\u52A1\u97E7\u6027\u652F\u6491\uFF0CCEO\u5C31\u4F1A\u53D8\u5F97\u8106\u5F31\u3002\u65BD\u8010\u5FB7\u5B58\u6D3B\u4E0B\u6765\u662F\u56E0\u4E3A\u5B83\u65E2\u6709ESG\u53EF\u4FE1\u5EA6\u53C8\u6709\u5F3A\u5927\u7684\u590D\u82CF\u8BA1\u5212\u3002\u6559\u8BAD\uFF1AESG\u6302\u94A9\u85AA\u916C\u53EA\u6709\u5728\u516C\u53F8\u80FD\u591F\u5728\u4E24\u4E2A\u7EF4\u5EA6\u4E0A\u90FD\u4EA4\u4ED8\u65F6\u624D\u6709\u6548\u3002" },
          imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663381269942/VUscSpHxhf3GAtdePckk5k/danone-faber_183d54ba.jpg",
          imageCaption: { en: "Emmanuel Faber, former CEO of Danone (fired March 2021)", zh: "\u57C3\u9A6C\u7EBD\u57C3\u5C14\u00B7\u6CD5\u4F2F\uFF0C\u8FBE\u80FD\u524DCEO\uFF082021\u5E743\u6708\u88AB\u89E3\u96C7\uFF09" },
        },
      },
    ],
  },
];

// ═══════════════════════════════════════════════════
// COMBINED EXPORT: Order is 4-2-1-3 (Safety, Metrics, Weight, Crisis)
// ═══════════════════════════════════════════════════
export const slides: Slide[] = [
  ...introSlides,
  ...dp1Slides,   // Safety (presented 1st)
  ...dp2Slides,   // Metrics (presented 2nd)
  ...dp3Slides,   // ESG Weight (presented 3rd)
  ...dp4Slides,   // Crisis (presented 4th)
];

// Voting options per decision point (concise, for student voting)
export const dpOptions: Record<number, Array<{ id: "A" | "B" | "C"; label: { en: string; zh: string }; description: { en: string; zh: string } }>> = {
  1: [
    { id: "A", label: { en: "Option A: Safety as One Metric", zh: "\u9009\u9879A\uFF1A\u5B89\u5168\u4F5C\u4E3A\u4E00\u9879\u6307\u6807" }, description: { en: "Fatality reduces 15% safety score only", zh: "\u6B7B\u4EA1\u4E8B\u6545\u4EC5\u964D\u4F4E15%\u5B89\u5168\u8BC4\u5206" } },
    { id: "B", label: { en: "Option B: Knock-Out Clause", zh: "\u9009\u9879B\uFF1A\u4E00\u7968\u5426\u51B3\u6761\u6B3E" }, description: { en: "Any fatality zeroes entire bonus", zh: "\u4EFB\u4F55\u6B7B\u4EA1\u4E8B\u6545\u5C06\u5956\u91D1\u5F52\u96F6" } },
    { id: "C", label: { en: "Option C: Remove Safety from Pay", zh: "\u9009\u9879C\uFF1A\u5C06\u5B89\u5168\u4ECE\u85AA\u916C\u4E2D\u79FB\u9664" }, description: { en: "Safety is compliance, not a bonus driver", zh: "\u5B89\u5168\u662F\u5408\u89C4\uFF0C\u4E0D\u662F\u5956\u91D1\u9A71\u52A8\u56E0\u7D20" } },
  ],
  2: [
    { id: "A", label: { en: "Option A: Internal Scorecard", zh: "\u9009\u9879A\uFF1A\u5185\u90E8\u8BB0\u5206\u5361" }, description: { en: "Company's own sustainability index", zh: "\u516C\u53F8\u81EA\u5DF1\u7684\u53EF\u6301\u7EED\u6027\u6307\u6570" } },
    { id: "B", label: { en: "Option B: External Ratings", zh: "\u9009\u9879B\uFF1A\u5916\u90E8\u8BC4\u7EA7" }, description: { en: "Third-party ESG ratings (MSCI, etc.)", zh: "\u7B2C\u4E09\u65B9ESG\u8BC4\u7EA7\uFF08MSCI\u7B49\uFF09" } },
    { id: "C", label: { en: "Option C: Hybrid", zh: "\u9009\u9879C\uFF1A\u6DF7\u5408" }, description: { en: "60% internal + 40% external blend", zh: "60%\u5185\u90E8+40%\u5916\u90E8\u6DF7\u5408" } },
  ],
  3: [
    { id: "A", label: { en: "Option A: Conservative (10%)", zh: "\u9009\u9879A\uFF1A\u4FDD\u5B88\uFF0810%\uFF09" }, description: { en: "ESG as a minor component", zh: "ESG\u4F5C\u4E3A\u6B21\u8981\u7EC4\u4EF6" } },
    { id: "B", label: { en: "Option B: Aggressive (50/50)", zh: "\u9009\u9879B\uFF1A\u6FC0\u8FDB\uFF0850/50\uFF09" }, description: { en: "ESG and financial targets equal weight", zh: "ESG\u548C\u8D22\u52A1\u76EE\u6807\u6743\u91CD\u76F8\u7B49" } },
    { id: "C", label: { en: "Option C: Balanced (20-25%)", zh: "\u9009\u9879C\uFF1A\u5E73\u8861\uFF0820-25%\uFF09" }, description: { en: "Meaningful ESG with Board discretion", zh: "\u6709\u610F\u4E49\u7684ESG\u52A0\u8463\u4E8B\u4F1A\u88C1\u91CF\u6743" } },
  ],
  4: [
    { id: "A", label: { en: "Option A: Enforce Strictly", zh: "\u9009\u9879A\uFF1A\u4E25\u683C\u6267\u884C" }, description: { en: "Stick to original targets; zero bonus", zh: "\u575A\u6301\u539F\u59CB\u76EE\u6807\uFF1B\u96F6\u5956\u91D1" } },
    { id: "B", label: { en: "Option B: Waive Financial", zh: "\u9009\u9879B\uFF1A\u8C41\u514D\u8D22\u52A1" }, description: { en: "Waive financial targets; keep ESG targets", zh: "\u8C41\u514D\u8D22\u52A1\u76EE\u6807\uFF1B\u4FDD\u7559ESG\u76EE\u6807" } },
    { id: "C", label: { en: "Option C: Revise Targets", zh: "\u9009\u9879C\uFF1A\u4FEE\u8BA2\u76EE\u6807" }, description: { en: "Lower both targets for crisis", zh: "\u56E0\u5371\u673A\u964D\u4F4E\u4E24\u4E2A\u76EE\u6807" } },
  ],
};

// Voting slide IDs per DP (the "options" type slides)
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
