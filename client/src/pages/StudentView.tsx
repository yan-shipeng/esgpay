import { useEffect, useState, useCallback, useMemo } from "react";
import { useSocket } from "@/hooks/useSocket";
import { useLanguage, labels } from "@/contexts/LanguageContext";
import { slides } from "@shared/slideContent";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { CheckCircle2, Globe, Wifi, WifiOff } from "lucide-react";

const OPTION_COLORS = ["#3b82f6", "#10b981", "#f59e0b"];

export default function StudentView() {
  const { connected, emit, on } = useSocket();
  const { lang, toggleLang, t } = useLanguage();

  const [name, setName] = useState("");
  const [joined, setJoined] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(1);
  const [votingOpen, setVotingOpen] = useState(false);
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
          setCurrentSlide(res.currentSlide);
          setVotingOpen(res.votingOpen);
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
    emit("student:vote", { optionId: selectedOption }, (res: any) => {
      setSubmitting(false);
      if (res?.success) {
        setHasVoted(true);
      } else {
        setError(res?.error || "Vote failed");
      }
    });
  }, [selectedOption, hasVoted, submitting, emit]);

  // Listen for events
  useEffect(() => {
    if (!connected) return;
    const unsubs = [
      on("session:slideChanged", (data: { slideId: number; votingOpen: boolean }) => {
        setCurrentSlide(data.slideId);
        setVotingOpen(data.votingOpen);
      }),
      on("session:votingStatus", (data: { open: boolean }) => {
        setVotingOpen(data.open);
      }),
      on("session:reset", () => {
        setCurrentSlide(1);
        setHasVoted(false);
        setSelectedOption(null);
        setVotingOpen(false);
      }),
    ];
    return () => { unsubs.forEach((u) => u?.()); };
  }, [connected, on]);

  const currentSlideData = slides[currentSlide - 1];
  const isVotingSlide = currentSlide === 5;

  // ── Join Screen ──
  if (!joined) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-slate-900">{t(labels.decisionPoint1)}</h1>
            <p className="text-xs text-slate-500">{t(labels.esgLinkedPay)}</p>
          </div>
          <Button variant="ghost" size="sm" onClick={toggleLang} className="gap-1">
            <Globe className="h-4 w-4" />
            {t(labels.language)}
          </Button>
        </header>

        <div className="flex-1 flex items-center justify-center p-6">
          <Card className="w-full max-w-sm">
            <CardContent className="p-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">{t(labels.joinSession)}</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <Input
                    placeholder={t(labels.enterName)}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleJoin()}
                    className="text-base h-12"
                    autoFocus
                  />
                </div>
                {error && <p className="text-sm text-red-600">{error}</p>}
                <Button onClick={handleJoin} className="w-full h-12 text-base" disabled={!connected}>
                  {!connected ? t(labels.connecting) : t(labels.join)}
                </Button>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs">
                {connected ? (
                  <>
                    <Wifi className="h-3 w-3 text-green-500" />
                    <span className="text-green-600">{t(labels.connected)}</span>
                  </>
                ) : (
                  <>
                    <WifiOff className="h-3 w-3 text-red-500" />
                    <span className="text-red-600">{t(labels.disconnected)}</span>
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
  if (hasVoted && isVotingSlide) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <StudentHeader lang={lang} toggleLang={toggleLang} t={t} currentSlide={currentSlide} />
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">{t(labels.voted)}</h2>
            <p className="text-base text-slate-600 max-w-xs mx-auto">{t(labels.votedMessage)}</p>
          </div>
        </div>
      </div>
    );
  }

  // ── Voting Slide ──
  if (isVotingSlide && votingOpen && currentSlideData?.options) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <StudentHeader lang={lang} toggleLang={toggleLang} t={t} currentSlide={currentSlide} />
        <div className="flex-1 p-4 overflow-auto">
          <h2 className="text-xl font-bold text-slate-900 mb-2">{currentSlideData.title[lang]}</h2>
          <p className="text-sm text-slate-600 mb-4">{currentSlideData.content[lang]}</p>

          <div className="space-y-3 mb-6">
            {currentSlideData.options.map((opt, i) => (
              <button
                key={opt.id}
                onClick={() => setSelectedOption(opt.id)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                  selectedOption === opt.id
                    ? "border-blue-500 bg-blue-50 shadow-md"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 ${
                      selectedOption === opt.id ? "ring-2 ring-blue-300 ring-offset-2" : ""
                    }`}
                    style={{ backgroundColor: OPTION_COLORS[i] }}
                  >
                    {opt.id}
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 text-sm">{opt.label[lang]}</h3>
                    <p className="text-xs text-slate-500 mt-1">{opt.description[lang]}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {error && <p className="text-sm text-red-600 mb-3">{error}</p>}

          <Button
            onClick={handleVote}
            className="w-full h-12 text-base"
            disabled={!selectedOption || submitting}
          >
            {submitting ? t(labels.connecting) : t(labels.submit)}
          </Button>
        </div>
      </div>
    );
  }

  // ── Regular Slide View ──
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <StudentHeader lang={lang} toggleLang={toggleLang} t={t} currentSlide={currentSlide} />
      <div className="flex-1 p-4 overflow-auto">
        {currentSlideData ? (
          <StudentSlideContent slide={currentSlideData} lang={lang} />
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-slate-400">{t(labels.waitingForSlide)}</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Sub-components ──

function StudentHeader({
  lang,
  toggleLang,
  t,
  currentSlide,
}: {
  lang: "en" | "zh";
  toggleLang: () => void;
  t: (text: { en: string; zh: string }) => string;
  currentSlide: number;
}) {
  return (
    <header className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <h1 className="text-base font-bold text-slate-900">{t(labels.decisionPoint1)}</h1>
        <Badge variant="outline" className="text-xs">
          {currentSlide} / {slides.length}
        </Badge>
      </div>
      <Button variant="ghost" size="sm" onClick={toggleLang} className="gap-1 text-xs">
        <Globe className="h-3.5 w-3.5" />
        {t(labels.language)}
      </Button>
    </header>
  );
}

function Users({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function StudentSlideContent({ slide, lang }: { slide: (typeof slides)[number]; lang: "en" | "zh" }) {
  const title = slide.title[lang];
  const content = slide.content[lang];

  if (slide.type === "intro" || slide.type === "context") {
    return (
      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-4">{title}</h2>
        <div className="text-base leading-relaxed text-slate-700 whitespace-pre-line">{content}</div>
      </div>
    );
  }

  if ((slide.type === "options" || slide.type === "options-detail") && slide.options) {
    return (
      <div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">{title}</h2>
        <p className="text-sm text-slate-600 mb-4">{content}</p>
        <div className="space-y-3">
          {slide.options.map((opt, i) => (
            <Card key={opt.id} className="border border-slate-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-white font-bold text-xs shrink-0"
                    style={{ backgroundColor: ["#3b82f6", "#10b981", "#f59e0b"][i] }}
                  >
                    {opt.id}
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 text-sm">{opt.label[lang]}</h3>
                    <p className="text-xs text-slate-500 mt-1">{opt.description[lang]}</p>
                    {slide.type === "options-detail" && opt.pros && opt.cons && (
                      <div className="mt-2 space-y-1">
                        <p className="text-xs">
                          <span className="font-semibold text-green-700">{lang === "en" ? "Pros: " : "优势："}</span>
                          <span className="text-green-800">{opt.pros[lang]}</span>
                        </p>
                        <p className="text-xs">
                          <span className="font-semibold text-red-700">{lang === "en" ? "Cons: " : "劣势："}</span>
                          <span className="text-red-800">{opt.cons[lang]}</span>
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (slide.type === "reveal") {
    return (
      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-4">{title}</h2>
        <div className="text-sm leading-relaxed text-slate-700 whitespace-pre-line">
          {renderBoldText(content)}
        </div>
      </div>
    );
  }

  return null;
}

function renderBoldText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="text-slate-900 font-bold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}
