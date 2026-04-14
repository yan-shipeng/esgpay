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
      { type: "heading", text: { en: "What Really Happened", zh: "\u5B9E\u9645\u53D1\u751F\u7684\u60C5\u51B5" } },
      {
        type: "reveal-item",
        reveal: {
          company: "Barrick Gold Corporation / Randgold Resources",
          what: { en: "The real company is Barrick Gold, the world's largest gold mining corporation, formed through its $18.3 billion merger with Randgold Resources on January 2, 2019.", zh: "\u771F\u5B9E\u516C\u53F8\u662F\u5DF4\u91CC\u514B\u9EC4\u91D1\uFF0C\u5168\u7403\u6700\u5927\u7684\u9EC4\u91D1\u77FF\u4E1A\u516C\u53F8\uFF0C\u901A\u8FC72019\u5E741\u67082\u65E5\u4E0E\u5170\u5FB7\u9EC4\u91D1\u8D44\u6E90\u516C\u53F8183\u4EBF\u7F8E\u5143\u7684\u5408\u5E76\u800C\u6210\u3002" },
          insight: { en: "Mark Bristow, formerly CEO of Randgold, became CEO of the merged entity. The merger combined Barrick's massive scale with Randgold's operational efficiency in African mines.", zh: "\u539F\u5170\u5FB7\u9EC4\u91D1CEO\u9A6C\u514B\u00B7\u5E03\u91CC\u65AF\u6258\u6210\u4E3A\u5408\u5E76\u540E\u5B9E\u4F53\u7684CEO\u3002\u5408\u5E76\u5C06\u5DF4\u91CC\u514B\u7684\u5DE8\u5927\u89C4\u6A21\u4E0E\u5170\u5FB7\u9EC4\u91D1\u5728\u975E\u6D32\u77FF\u5C71\u7684\u8FD0\u8425\u6548\u7387\u7ED3\u5408\u8D77\u6765\u3002" },
          imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663381269942/VUscSpHxhf3GAtdePckk5k/barrick-randgold-merger_d00180b9.jpg",
          imageCaption: { en: "Barrick Gold and Randgold Resources merger announcement, 2018", zh: "\u5DF4\u91CC\u514B\u9EC4\u91D1\u4E0E\u5170\u5FB7\u9EC4\u91D1\u8D44\u6E90\u5408\u5E76\u516C\u544A\uFF0C2018\u5E74" },
        },
      },
      {
        type: "reveal-item",
        reveal: {
          company: "The Safety Crisis",
          what: { en: "Before the merger, Randgold had a Lost Time Injury Frequency Rate (LTIFR) of 0.51. But after a fatal accident at one of its African mines, the LTIFR was retroactively adjusted to zero \u2014 effectively wiping out the safety component of executive bonuses.", zh: "\u5408\u5E76\u524D\uFF0C\u5170\u5FB7\u9EC4\u91D1\u7684\u5DE5\u4F24\u9891\u7387\uFF08LTIFR\uFF09\u4E3A0.51\u3002\u4F46\u5728\u5176\u975E\u6D32\u77FF\u5C71\u53D1\u751F\u81F4\u547D\u4E8B\u6545\u540E\uFF0CLTIFR\u88AB\u8FFD\u6EAF\u8C03\u6574\u4E3A\u96F6\u2014\u2014\u5B9E\u9645\u4E0A\u62B9\u6389\u4E86\u9AD8\u7BA1\u5956\u91D1\u7684\u5B89\u5168\u90E8\u5206\u3002" },
          insight: { en: "The critical question the Board faced: safety was weighted at only 10% in Randgold's pre-merger scorecard. Was 10% enough to genuinely motivate executives to prioritize worker safety? The fatal accident proved it was not.", zh: "\u8463\u4E8B\u4F1A\u9762\u4E34\u7684\u5173\u952E\u95EE\u9898\uFF1A\u5B89\u5168\u5728\u5170\u5FB7\u9EC4\u91D1\u5408\u5E76\u524D\u8BB0\u5206\u5361\u4E2D\u4EC5\u5360\u6743\u91CD10%\u300210%\u662F\u5426\u8DB3\u4EE5\u771F\u6B63\u6FC0\u52B1\u9AD8\u7BA1\u4F18\u5148\u8003\u8651\u5DE5\u4EBA\u5B89\u5168\uFF1F\u81F4\u547D\u4E8B\u6545\u8BC1\u660E\u5B83\u4E0D\u591F\u3002" },
          imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663381269942/VUscSpHxhf3GAtdePckk5k/barrick-mining-operations_da380c3e.jpg",
          imageCaption: { en: "Barrick Gold mining operations", zh: "\u5DF4\u91CC\u514B\u9EC4\u91D1\u91C7\u77FF\u4F5C\u4E1A" },
        },
      },
      {
        type: "reveal-item",
        reveal: {
          company: "The Compensation Backstory",
          what: { en: "Barrick had a troubled history with executive pay. In 2013, 85% of shareholders voted AGAINST the compensation plan after Chairman John Thornton (ex-Goldman Sachs) received an $11.9 million signing bonus. In 2015, 75% voted against again when Thornton got a 35% salary increase while the share price had lost one-third of its value.", zh: "\u5DF4\u91CC\u514B\u5728\u9AD8\u7BA1\u85AA\u916C\u65B9\u9762\u6709\u7740\u95EE\u9898\u91CD\u91CD\u7684\u5386\u53F2\u30022013\u5E74\uFF0C85%\u7684\u80A1\u4E1C\u6295\u7968\u53CD\u5BF9\u85AA\u916C\u8BA1\u5212\uFF0C\u56E0\u4E3A\u8463\u4E8B\u957F\u7EA6\u7FF0\u00B7\u6851\u987F\uFF08\u524D\u9AD8\u76DB\u9AD8\u7BA1\uFF09\u83B7\u5F97\u4E861190\u4E07\u7F8E\u5143\u7684\u7B7E\u7EA6\u5956\u91D1\u30022015\u5E74\uFF0C75%\u7684\u80A1\u4E1C\u518D\u6B21\u6295\u7968\u53CD\u5BF9\uFF0C\u56E0\u4E3A\u6851\u987F\u83B7\u5F9735%\u7684\u52A0\u85AA\uFF0C\u800C\u80A1\u4EF7\u5DF2\u7ECF\u8D2C\u503C\u4E09\u5206\u4E4B\u4E00\u3002" },
          insight: { en: "Under pressure, Thornton forfeited his year-end bonus and reduced his total compensation by 76% to $3.1 million. This history made the post-merger Board acutely sensitive to any perception that executives were being rewarded while workers suffered.", zh: "\u5728\u538B\u529B\u4E0B\uFF0C\u6851\u987F\u653E\u5F03\u4E86\u5E74\u7EC8\u5956\u91D1\uFF0C\u5E76\u5C06\u603B\u85AA\u916C\u51CF\u5C1176%\u81F3310\u4E07\u7F8E\u5143\u3002\u8FD9\u6BB5\u5386\u53F2\u4F7F\u5408\u5E76\u540E\u7684\u8463\u4E8B\u4F1A\u5BF9\u4EFB\u4F55\u9AD8\u7BA1\u5728\u5DE5\u4EBA\u53D7\u82E6\u65F6\u83B7\u5F97\u5956\u52B1\u7684\u770B\u6CD5\u6781\u4E3A\u654F\u611F\u3002" },
          imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663381269942/VUscSpHxhf3GAtdePckk5k/mark-bristow-ceo_6839e87b.jpg",
          imageCaption: { en: "Mark Bristow, CEO of Barrick Gold (post-merger)", zh: "\u9A6C\u514B\u00B7\u5E03\u91CC\u65AF\u6258\uFF0C\u5DF4\u91CC\u514B\u9EC4\u91D1CEO\uFF08\u5408\u5E76\u540E\uFF09" },
        },
      },
      {
        type: "reveal-item",
        reveal: {
          company: "The Outcome",
          what: { en: "Post-merger, Barrick developed a comprehensive ESG scorecard with 18 indicators across 5 categories. Safety metrics included Total Recordable Injury Frequency Rate and ISO 45001 certification. The scorecard split compensation 50% financial, 50% non-financial \u2014 with a knock-out clause for fatalities.", zh: "\u5408\u5E76\u540E\uFF0C\u5DF4\u91CC\u514B\u5F00\u53D1\u4E86\u4E00\u4E2A\u5168\u9762\u7684ESG\u8BB0\u5206\u5361\uFF0C\u5305\u542B5\u4E2A\u7C7B\u522B\u768418\u4E2A\u6307\u6807\u3002\u5B89\u5168\u6307\u6807\u5305\u62EC\u603B\u53EF\u8BB0\u5F55\u4F24\u5BB3\u9891\u7387\u548CISO 45001\u8BA4\u8BC1\u3002\u8BB0\u5206\u5361\u5C06\u85AA\u916C\u5206\u4E3A50%\u8D22\u52A1\u300150%\u975E\u8D22\u52A1\u2014\u2014\u5E76\u5BF9\u6B7B\u4EA1\u4E8B\u6545\u8BBE\u7F6E\u4E86\u4E00\u7968\u5426\u51B3\u6761\u6B3E\u3002" },
          insight: { en: "Key lesson: The knock-out clause was not just about punishment. It was about signaling. In an industry where workers risk their lives daily, the Board decided that no financial performance could justify paying a bonus in a year when someone died. The clause survived because it aligned the company's stated values with its compensation structure.", zh: "\u5173\u952E\u6559\u8BAD\uFF1A\u4E00\u7968\u5426\u51B3\u6761\u6B3E\u4E0D\u4EC5\u4EC5\u662F\u5173\u4E8E\u60E9\u7F5A\u3002\u5B83\u662F\u5173\u4E8E\u4FE1\u53F7\u3002\u5728\u4E00\u4E2A\u5DE5\u4EBA\u6BCF\u5929\u5192\u7740\u751F\u547D\u5371\u9669\u7684\u884C\u4E1A\u4E2D\uFF0C\u8463\u4E8B\u4F1A\u51B3\u5B9A\uFF0C\u6CA1\u6709\u4EFB\u4F55\u8D22\u52A1\u8868\u73B0\u53EF\u4EE5\u8BC1\u660E\u5728\u6709\u4EBA\u6B7B\u4EA1\u7684\u5E74\u4EFD\u652F\u4ED8\u5956\u91D1\u662F\u5408\u7406\u7684\u3002\u8BE5\u6761\u6B3E\u5F97\u4EE5\u5B58\u7EED\uFF0C\u56E0\u4E3A\u5B83\u5C06\u516C\u53F8\u58F0\u660E\u7684\u4EF7\u503C\u89C2\u4E0E\u5176\u85AA\u916C\u7ED3\u6784\u4FDD\u6301\u4E00\u81F4\u3002" },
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
          what: { en: "The real company is Schneider Electric, a French multinational with over 135,000 employees and \u20AC34.2 billion in revenue (2023). Under CEO Jean-Pascal Tricoire, Schneider became a global leader in ESG-linked executive compensation.", zh: "\u771F\u5B9E\u516C\u53F8\u662F\u65BD\u8010\u5FB7\u7535\u6C14\uFF0C\u4E00\u5BB6\u6CD5\u56FD\u8DE8\u56FD\u516C\u53F8\uFF0C\u62E5\u6709\u8D85\u8FC713.5\u4E07\u540D\u5458\u5DE5\uFF0C2023\u5E74\u8425\u6536342\u4EBF\u6B27\u5143\u3002\u5728CEO\u8BA9-\u5E15\u65AF\u5361\u5C14\u00B7\u7279\u91CC\u79D1\u7684\u9886\u5BFC\u4E0B\uFF0C\u65BD\u8010\u5FB7\u6210\u4E3AESG\u6302\u94A9\u9AD8\u7BA1\u85AA\u916C\u7684\u5168\u7403\u9886\u5BFC\u8005\u3002" },
          insight: { en: "Schneider was ranked #1 on Corporate Knights' Global 100 Most Sustainable Corporations list in 2021, and has consistently been in the top 5 since 2018. This was not accidental \u2014 it was directly tied to how they measured and rewarded ESG performance.", zh: "\u65BD\u8010\u5FB7\u57282021\u5E74\u88AB\u4F01\u4E1A\u9A91\u58EB\u8BC4\u4E3A\u5168\u7403100\u5BB6\u6700\u53EF\u6301\u7EED\u516C\u53F8\u7B2C1\u540D\uFF0C\u81EA2018\u5E74\u4EE5\u6765\u4E00\u76F4\u4F4D\u5C45\u524D5\u3002\u8FD9\u4E0D\u662F\u5076\u7136\u7684\u2014\u2014\u5B83\u4E0E\u4ED6\u4EEC\u5982\u4F55\u8861\u91CF\u548C\u5956\u52B1ESG\u8868\u73B0\u76F4\u63A5\u76F8\u5173\u3002" },
          imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663381269942/VUscSpHxhf3GAtdePckk5k/schneider-esg_333353b0.jpg",
          imageCaption: { en: "Schneider Electric headquarters", zh: "\u65BD\u8010\u5FB7\u7535\u6C14\u603B\u90E8" },
        },
      },
      {
        type: "reveal-item",
        reveal: {
          company: "The Schneider Sustainability Impact (SSI)",
          what: { en: "In 2018, Schneider created its proprietary Schneider Sustainability Impact (SSI) index \u2014 a composite of 21 ESG indicators across climate, resources, trust, equal opportunity, and local impact. Each indicator had a specific, measurable 3-year target. The SSI score (0-10) was publicly reported quarterly.", zh: "2018\u5E74\uFF0C\u65BD\u8010\u5FB7\u521B\u5EFA\u4E86\u5176\u4E13\u6709\u7684\u65BD\u8010\u5FB7\u53EF\u6301\u7EED\u6027\u5F71\u54CD\uFF08SSI\uFF09\u6307\u6570\u2014\u2014\u7531\u6C14\u5019\u3001\u8D44\u6E90\u3001\u4FE1\u4EFB\u3001\u5E73\u7B49\u673A\u4F1A\u548C\u5F53\u5730\u5F71\u54CD5\u4E2A\u7C7B\u522B\u768421\u4E2AESG\u6307\u6807\u7EC4\u6210\u3002\u6BCF\u4E2A\u6307\u6807\u90FD\u6709\u5177\u4F53\u3001\u53EF\u8861\u91CF\u76843\u5E74\u76EE\u6807\u3002SSI\u5F97\u5206\uFF080-10\uFF09\u6BCF\u5B63\u5EA6\u516C\u5F00\u62A5\u544A\u3002" },
          insight: { en: "The SSI was not just a measurement tool \u2014 it was a management tool. By making 21 indicators visible and tying them to executive pay, Schneider ensured that sustainability was embedded in daily operations, not just annual reports.", zh: "SSI\u4E0D\u4EC5\u4EC5\u662F\u4E00\u4E2A\u8861\u91CF\u5DE5\u5177\u2014\u2014\u5B83\u662F\u4E00\u4E2A\u7BA1\u7406\u5DE5\u5177\u3002\u901A\u8FC7\u4F7F21\u4E2A\u6307\u6807\u53EF\u89C1\u5E76\u5C06\u5176\u4E0E\u9AD8\u7BA1\u85AA\u916C\u6302\u94A9\uFF0C\u65BD\u8010\u5FB7\u786E\u4FDD\u53EF\u6301\u7EED\u6027\u5D4C\u5165\u65E5\u5E38\u8FD0\u8425\uFF0C\u800C\u4E0D\u4EC5\u4EC5\u662F\u5E74\u5EA6\u62A5\u544A\u3002" },
          imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663381269942/VUscSpHxhf3GAtdePckk5k/schneider-sustainability-impact_7baa5262.png",
          imageCaption: { en: "Schneider Sustainability Impact (SSI) dashboard", zh: "\u65BD\u8010\u5FB7\u53EF\u6301\u7EED\u6027\u5F71\u54CDSSI\u4EEA\u8868\u677F" },
        },
      },
      {
        type: "reveal-item",
        reveal: {
          company: "The Hybrid Compensation Design",
          what: { en: "Schneider chose Option C: a hybrid approach. CEO short-term incentive (STI) was tied 50% to financial targets (organic revenue growth, adjusted EBITA margin) and 50% to ESG targets. The ESG half was split: internal SSI score plus external validation from MSCI and Sustainalytics ratings.", zh: "\u65BD\u8010\u5FB7\u9009\u62E9\u4E86\u9009\u9879C\uFF1A\u6DF7\u5408\u65B9\u6CD5\u3002CEO\u77ED\u671F\u6FC0\u52B150%\u4E0E\u8D22\u52A1\u76EE\u6807\u6302\u94A9\uFF08\u6709\u673A\u6536\u5165\u589E\u957F\u3001\u8C03\u6574\u540EEBITA\u5229\u6DA6\u7387\uFF09\uFF0C50%\u4E0EESG\u76EE\u6807\u6302\u94A9\u3002ESG\u90E8\u5206\u5206\u4E3A\uFF1A\u5185\u90E8SSI\u5F97\u5206\u52A0\u4E0AMSCI\u548CSustainalytics\u8BC4\u7EA7\u7684\u5916\u90E8\u9A8C\u8BC1\u3002" },
          insight: { en: "The long-term incentive plan (LTIP) went even further: 20% of the 3-year LTIP was tied to the SSI score, 20% to external ESG ratings, and 60% to financial metrics (TSR and free cash flow). This created a dual-horizon system where ESG mattered in both the annual bonus and the multi-year equity plan.", zh: "\u957F\u671F\u6FC0\u52B1\u8BA1\u5212\uFF08LTIP\uFF09\u66F4\u8FDB\u4E00\u6B65\uFF1A3\u5E74LTIP\u768420%\u4E0ESSI\u5F97\u5206\u6302\u94A9\uFF0C20%\u4E0E\u5916\u90E8ESG\u8BC4\u7EA7\u6302\u94A9\uFF0C60%\u4E0E\u8D22\u52A1\u6307\u6807\uFF08TSR\u548C\u81EA\u7531\u73B0\u91D1\u6D41\uFF09\u6302\u94A9\u3002\u8FD9\u521B\u5EFA\u4E86\u4E00\u4E2A\u53CC\u65F6\u95F4\u8303\u56F4\u7CFB\u7EDF\uFF0CESG\u5728\u5E74\u5EA6\u5956\u91D1\u548C\u591A\u5E74\u80A1\u6743\u8BA1\u5212\u4E2D\u90FD\u5F88\u91CD\u8981\u3002" },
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
          company: "Bamboo Logistics (Hong Kong SME)",
          what: { en: "Bamboo Logistics is a Hong Kong-based SME in the logistics sector. Founded in the early 2000s, it grew rapidly by serving multinational clients who increasingly demanded ESG compliance from their supply chain partners. The company chose Option C: 20% ESG weighting with Board discretion.", zh: "\u7AF9\u5B50\u7269\u6D41\u662F\u4E00\u5BB6\u9999\u6E2F\u7269\u6D41\u884C\u4E1A\u7684\u4E2D\u5C0F\u4F01\u4E1A\u30022000\u5E74\u4EE3\u521D\u6210\u7ACB\uFF0C\u901A\u8FC7\u670D\u52A1\u8D8A\u6765\u8D8A\u8981\u6C42\u4F9B\u5E94\u94FE\u5408\u4F5C\u4F19\u4F34ESG\u5408\u89C4\u7684\u8DE8\u56FD\u5BA2\u6237\u800C\u5FEB\u901F\u589E\u957F\u3002\u516C\u53F8\u9009\u62E9\u4E86\u9009\u9879C\uFF1A20% ESG\u6743\u91CD\u52A0\u8463\u4E8B\u4F1A\u88C1\u91CF\u6743\u3002" },
          insight: { en: "The Board's discretion clause was used exactly once: to waive ESG penalties when a major multinational client threatened to leave unless delivery costs were cut \u2014 which required suspending green fleet upgrades. ESG became symbolic. The lesson: discretion without guardrails becomes a loophole.", zh: "\u8463\u4E8B\u4F1A\u7684\u88C1\u91CF\u6743\u6761\u6B3E\u53EA\u7528\u8FC7\u4E00\u6B21\uFF1A\u5F53\u4E00\u5BB6\u5927\u578B\u8DE8\u56FD\u5BA2\u6237\u5A01\u80C1\u79BB\u5F00\uFF0C\u9664\u975E\u524A\u51CF\u4EA4\u4ED8\u6210\u672C\u2014\u2014\u8FD9\u9700\u8981\u6682\u505C\u7EFF\u8272\u8F66\u961F\u5347\u7EA7\u3002ESG\u53D8\u6210\u4E86\u8C61\u5F81\u6027\u7684\u3002\u6559\u8BAD\uFF1A\u6CA1\u6709\u62A4\u680F\u7684\u88C1\u91CF\u6743\u4F1A\u53D8\u6210\u6F0F\u6D1E\u3002" },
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
          what: { en: "Schneider Electric chose the most aggressive approach (Option B): a 50/50 ESG-financial split in the CEO's short-term incentive, with NO Board override clause. CEO Jean-Pascal Tricoire's bonus was strictly formula-driven. If ESG targets were missed, the bonus was reduced \u2014 period.", zh: "\u65BD\u8010\u5FB7\u7535\u6C14\u9009\u62E9\u4E86\u6700\u6FC0\u8FDB\u7684\u65B9\u6CD5\uFF08\u9009\u9879B\uFF09\uFF1ACEO\u77ED\u671F\u6FC0\u52B1\u4E2D50/50 ESG-\u8D22\u52A1\u5206\u5272\uFF0C\u6CA1\u6709\u8463\u4E8B\u4F1A\u8986\u76D6\u6761\u6B3E\u3002CEO\u8BA9-\u5E15\u65AF\u5361\u5C14\u00B7\u7279\u91CC\u79D1\u7684\u5956\u91D1\u4E25\u683C\u6309\u516C\u5F0F\u8BA1\u7B97\u3002\u5982\u679CESG\u76EE\u6807\u672A\u8FBE\u5230\uFF0C\u5956\u91D1\u5C31\u51CF\u5C11\u2014\u2014\u5C31\u8FD9\u4E48\u7B80\u5355\u3002" },
          insight: { en: "The result: Schneider's stock price outperformed the CAC 40 index by 180% over Tricoire's tenure (2006-2023). The strict ESG-pay link attracted ESG-focused institutional investors and created a virtuous cycle. The lesson: when ESG is real (not discretionary), it drives both behavior change and shareholder value.", zh: "\u7ED3\u679C\uFF1A\u5728\u7279\u91CC\u79D1\u4EFB\u671F\u5185\uFF082006-2023\uFF09\uFF0C\u65BD\u8010\u5FB7\u80A1\u4EF7\u8DD1\u8D62CAC 40\u6307\u6570180%\u3002\u4E25\u683C\u7684ESG-\u85AA\u916C\u6302\u94A9\u5438\u5F15\u4E86\u5173\u6CE8ESG\u7684\u673A\u6784\u6295\u8D44\u8005\uFF0C\u521B\u9020\u4E86\u826F\u6027\u5FAA\u73AF\u3002\u6559\u8BAD\uFF1A\u5F53ESG\u662F\u771F\u5B9E\u7684\uFF08\u800C\u975E\u81EA\u7531\u88C1\u91CF\u7684\uFF09\uFF0C\u5B83\u65E2\u63A8\u52A8\u884C\u4E3A\u6539\u53D8\u53C8\u63A8\u52A8\u80A1\u4E1C\u4EF7\u503C\u3002" },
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
          company: "The Board's Decision",
          what: { en: "The Schneider Board chose Option B: they waived the financial targets for 2020 but kept the ESG targets fully in force. CEO Tricoire's short-term incentive was calculated based on ESG performance alone. He earned a reduced bonus \u2014 but not zero.", zh: "\u65BD\u8010\u5FB7\u8463\u4E8B\u4F1A\u9009\u62E9\u4E86\u9009\u9879B\uFF1A\u4ED6\u4EEC\u8C41\u514D\u4E862020\u5E74\u7684\u8D22\u52A1\u76EE\u6807\uFF0C\u4F46\u4FDD\u7559\u4E86ESG\u76EE\u6807\u5168\u90E8\u6709\u6548\u3002CEO\u7279\u91CC\u79D1\u7684\u77ED\u671F\u6FC0\u52B1\u4EC5\u57FA\u4E8EESG\u8868\u73B0\u8BA1\u7B97\u3002\u4ED6\u83B7\u5F97\u4E86\u51CF\u5C11\u7684\u5956\u91D1\u2014\u2014\u4F46\u4E0D\u662F\u96F6\u3002" },
          insight: { en: "The rationale was explicit: COVID-19 was an external shock beyond management control. Punishing the CEO for a pandemic would be unfair and counterproductive. But ESG targets were within management's control \u2014 safety, emissions, diversity \u2014 so those stayed.", zh: "\u7406\u7531\u662F\u660E\u786E\u7684\uFF1ACOVID-19\u662F\u8D85\u51FA\u7BA1\u7406\u5C42\u63A7\u5236\u7684\u5916\u90E8\u51B2\u51FB\u3002\u56E0\u75AB\u60C5\u60E9\u7F5ACEO\u662F\u4E0D\u516C\u5E73\u548C\u9002\u5F97\u5176\u53CD\u7684\u3002\u4F46ESG\u76EE\u6807\u5728\u7BA1\u7406\u5C42\u63A7\u5236\u8303\u56F4\u5185\u2014\u2014\u5B89\u5168\u3001\u6392\u653E\u3001\u591A\u5143\u5316\u2014\u2014\u6240\u4EE5\u4FDD\u7559\u4E86\u3002" },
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
