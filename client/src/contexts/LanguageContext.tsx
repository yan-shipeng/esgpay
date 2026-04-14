import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

type Lang = "en" | "zh";

interface LanguageContextType {
  lang: Lang;
  toggleLang: () => void;
  setLang: (lang: Lang) => void;
  t: (text: { en: string; zh: string }) => string;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children, defaultLang = "en" }: { children: ReactNode; defaultLang?: Lang }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem("esg-case-lang");
    return (saved === "en" || saved === "zh") ? saved : defaultLang;
  });

  const setLang = useCallback((newLang: Lang) => {
    setLangState(newLang);
    localStorage.setItem("esg-case-lang", newLang);
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "en" ? "zh" : "en");
  }, [lang, setLang]);

  const t = useCallback((text: { en: string; zh: string }) => text[lang], [lang]);

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

// UI labels
export const labels = {
  teacher: { en: "Teacher Panel", zh: "教师控制台" },
  student: { en: "Student", zh: "学生" },
  joinSession: { en: "Join Session", zh: "加入课堂" },
  enterName: { en: "Enter your name", zh: "请输入你的姓名" },
  join: { en: "Join", zh: "加入" },
  submit: { en: "Submit Vote", zh: "提交投票" },
  voted: { en: "Vote Submitted!", zh: "投票已提交！" },
  votedMessage: { en: "Your response has been recorded. Please wait for the instructor to continue.", zh: "你的回答已记录。请等待教师继续。" },
  waitingForSlide: { en: "Waiting for the instructor...", zh: "等待教师操作..." },
  studentsJoined: { en: "Students Joined", zh: "已加入学生" },
  votesReceived: { en: "Votes Received", zh: "已收到投票" },
  revealResults: { en: "Reveal Results", zh: "显示投票结果" },
  hideResults: { en: "Hide Results", zh: "隐藏投票结果" },
  nextSlide: { en: "Next", zh: "下一页" },
  prevSlide: { en: "Previous", zh: "上一页" },
  slide: { en: "Slide", zh: "幻灯片" },
  resetSession: { en: "Reset Session", zh: "重置课堂" },
  openVoting: { en: "Open Voting", zh: "开启投票" },
  closeVoting: { en: "Close Voting", zh: "关闭投票" },
  votingOpen: { en: "Voting is open", zh: "投票进行中" },
  votingClosed: { en: "Voting is closed", zh: "投票已关闭" },
  qrCode: { en: "Scan to Join", zh: "扫码加入" },
  studentList: { en: "Student List", zh: "学生列表" },
  votingResults: { en: "Voting Results", zh: "投票结果" },
  language: { en: "中文", zh: "English" },
  pros: { en: "Pros", zh: "优势" },
  cons: { en: "Cons", zh: "劣势" },
  option: { en: "Option", zh: "选项" },
  selectOption: { en: "Select an option to vote", zh: "选择一个选项进行投票" },
  alreadyVoted: { en: "You have already voted", zh: "你已经投过票了" },
  connecting: { en: "Connecting...", zh: "连接中..." },
  connected: { en: "Connected", zh: "已连接" },
  disconnected: { en: "Disconnected", zh: "已断开" },
  decisionPoint1: { en: "Decision Point 1", zh: "决策点 1" },
  esgLinkedPay: { en: "ESG-Linked Executive Compensation", zh: "ESG挂钩高管薪酬" },
  theBalanceQuestion: { en: "The Balance of Financial vs. Non-Financial Metrics", zh: "财务指标与非财务指标的平衡" },
  name: { en: "Name", zh: "姓名" },
  status: { en: "Status", zh: "状态" },
  votedStatus: { en: "Voted", zh: "已投票" },
  pendingStatus: { en: "Pending", zh: "待投票" },
  noStudents: { en: "No students have joined yet", zh: "暂无学生加入" },
  votes: { en: "votes", zh: "票" },
} as const;
