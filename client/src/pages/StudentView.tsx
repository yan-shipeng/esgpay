import { useEffect, useState, useCallback } from "react";
import { useSocket } from "@/hooks/useSocket";
import { useLanguage } from "@/contexts/LanguageContext";
import { dpOptions } from "@shared/slideContent";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { CheckCircle2, Globe, Wifi, WifiOff, Clock } from "lucide-react";

const OPTION_COLORS = ["#3b82f6", "#10b981", "#f59e0b"];

export default function StudentView() {
  const { connected, emit, on } = useSocket();
  const { lang, toggleLang } = useLanguage();

  const [name, setName] = useState("");
  const [joined, setJoined] = useState(false);
  const [votingOpen, setVotingOpen] = useState(false);
  const [activeVotingDP, setActiveVotingDP] = useState(0);
  const [hasVoted, setHasVoted] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Restore session from localStorage
  useEffect(() => {
    const savedName = localStorage.getItem("esg-student-name");
    if (savedName && connected) {
      setName(savedName);
      joinSession(savedName);
    }
  }, [connected]);

  const joinSession = useCallback(
    (studentName: string) => {
      if (!connected || !studentName.trim()) return;
      emit("student:join", { name: studentName.trim() }, (res: any) => {
        if (res?.success) {
          setJoined(true);
          setVotingOpen(res.votingOpen);
          setActiveVotingDP(res.activeVotingDP || 0);
          setHasVoted(res.hasVoted || false);
          localStorage.setItem("esg-student-name", studentName.trim());
          setError("");
        } else {
          setError(res?.error || "Failed to join");
        }
      });
    },
    [connected, emit]
  );

  const handleJoin = useCallback(() => {
    if (!name.trim()) {
      setError(lang === "en" ? "Please enter your name" : "请输入你的姓名");
      return;
    }
    joinSession(name);
  }, [name, joinSession, lang]);

  const handleVote = useCallback(() => {
    if (!selectedOption || hasVoted || submitting) return;
    setSubmitting(true);
    emit("student:vote", { optionId: selectedOption, dp: activeVotingDP }, (res: any) => {
      setSubmitting(false);
      if (res?.success) {
        setHasVoted(true);
        setSelectedOption(null);
      } else {
        setError(res?.error || "Vote failed");
      }
    });
  }, [selectedOption, hasVoted, submitting, activeVotingDP, emit]);

  // Listen for socket events
  useEffect(() => {
    if (!connected) return;
    const unsubs = [
      on("session:votingStatus", (data: { open: boolean; dp: number }) => {
        setVotingOpen(data.open);
        setActiveVotingDP(data.dp);
        // Reset vote state when voting opens for a new DP
        setHasVoted(false);
        setSelectedOption(null);
      }),
      on("session:dpVotesReset", (data: { dp: number }) => {
        if (data.dp === activeVotingDP) {
          setHasVoted(false);
          setSelectedOption(null);
        }
      }),
      on("session:reset", () => {
        setHasVoted(false);
        setSelectedOption(null);
        setVotingOpen(false);
        setActiveVotingDP(0);
      }),
    ];
    return () => { unsubs.forEach((u) => u?.()); };
  }, [connected, on, activeVotingDP]);

  const votingOptions = dpOptions[activeVotingDP] || [];
  const dpLabel = activeVotingDP === 0 ? "Intro" : `DP${activeVotingDP}`;

  // ── Join Screen ──
  if (!joined) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <StudentHeader lang={lang} toggleLang={toggleLang} />
        <div className="flex-1 flex items-center justify-center p-6">
          <Card className="w-full max-w-sm shadow-lg">
            <CardContent className="p-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <UsersIcon className="h-8 w-8 text-blue-600" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">
                  {lang === "en" ? "Join the Session" : "加入课堂"}
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  {lang === "en" ? "ESG Executive Compensation" : "ESG高管薪酬案例"}
                </p>
              </div>

              <div className="space-y-4">
                <Input
                  placeholder={lang === "en" ? "Enter your name" : "输入你的姓名"}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleJoin()}
                  className="text-base h-12"
                  autoFocus
                />
                {error && <p className="text-sm text-red-600">{error}</p>}
                <Button onClick={handleJoin} className="w-full h-12 text-base font-semibold" disabled={!connected}>
                  {!connected ? (lang === "en" ? "Connecting..." : "连接中...") : (lang === "en" ? "Join" : "加入")}
                </Button>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs">
                {connected ? (
                  <>
                    <Wifi className="h-3 w-3 text-green-500" />
                    <span className="text-green-600">{lang === "en" ? "Connected" : "已连接"}</span>
                  </>
                ) : (
                  <>
                    <WifiOff className="h-3 w-3 text-red-500" />
                    <span className="text-red-600">{lang === "en" ? "Disconnected" : "未连接"}</span>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // ── Voted Confirmation ──
  if (hasVoted) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <StudentHeader lang={lang} toggleLang={toggleLang} />
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="text-center max-w-sm">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-12 w-12 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              {lang === "en" ? "Vote Submitted!" : "投票已提交！"}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {lang === "en"
                ? "Your vote has been recorded. Please wait for the next question."
                : "你的投票已被记录。请等待下一个问题。"}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ── Voting Screen ──
  if (votingOpen && votingOptions.length > 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <StudentHeader lang={lang} toggleLang={toggleLang} />
        <div className="flex-1 p-4 overflow-auto">
          <div className="max-w-md mx-auto">
            <h2 className="text-lg font-bold text-slate-900 mb-1 text-center">
              {lang === "en" ? "Cast Your Vote" : "请投票"}
            </h2>
            <p className="text-sm text-slate-500 mb-5 text-center">
              {lang === "en" ? "Select an option below" : "选择下面的选项"}
            </p>

            <div className="space-y-3 mb-6">
              {votingOptions.map((opt, i) => (
                <button
                  key={opt.id}
                  onClick={() => setSelectedOption(opt.id)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all active:scale-[0.98] ${
                    selectedOption === opt.id
                      ? "border-blue-500 bg-blue-50 shadow-lg"
                      : "border-slate-200 bg-white hover:border-slate-300 shadow-sm"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0 transition-all ${
                        selectedOption === opt.id ? "ring-3 ring-blue-300 ring-offset-2" : ""
                      }`}
                      style={{ backgroundColor: OPTION_COLORS[i] }}
                    >
                      {opt.id}
                    </div>
                    <div className="pt-1">
                      <h3 className="font-semibold text-slate-900 text-base">{opt.label[lang]}</h3>
                      <p className="text-sm text-slate-500 mt-1 leading-relaxed">{opt.description[lang]}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {error && <p className="text-sm text-red-600 mb-3 text-center">{error}</p>}

            <Button
              onClick={handleVote}
              className="w-full h-12 text-base font-semibold"
              disabled={!selectedOption || submitting}
            >
              {submitting
                ? (lang === "en" ? "Submitting..." : "提交中...")
                : (lang === "en" ? "Submit Vote" : "提交投票")}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // ── Waiting Screen (voting not open yet) ──
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <StudentHeader lang={lang} toggleLang={toggleLang} />
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="text-center max-w-sm">
          <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Clock className="h-10 w-10 text-blue-400" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            {lang === "en" ? "You're Connected!" : "已成功连接！"}
          </h2>
          <p className="text-base text-slate-500 leading-relaxed">
            {lang === "en"
              ? "Waiting for the teacher to open voting..."
              : "等待教师开启投票..."}
          </p>
          <p className="text-sm text-slate-400 mt-4">
            {lang === "en"
              ? "Please look at the classroom screen for the presentation."
              : "请关注教室大屏幕上的演示内容。"}
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Sub-components ──

function StudentHeader({
  lang,
  toggleLang,
}: {
  lang: "en" | "zh";
  toggleLang: () => void;
}) {
  return (
    <header className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
      <div>
        <h1 className="text-base font-bold text-slate-900">
          {lang === "en" ? "Aegis Global Materials" : "盾牌全球材料集团"}
        </h1>
        <p className="text-xs text-slate-500">{lang === "en" ? "ESG Compensation Case" : "ESG薪酬案例"}</p>
      </div>
      <Button variant="ghost" size="sm" onClick={toggleLang} className="gap-1 text-xs">
        <Globe className="h-3.5 w-3.5" />
        {lang === "en" ? "中文" : "EN"}
      </Button>
    </header>
  );
}

function UsersIcon({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
