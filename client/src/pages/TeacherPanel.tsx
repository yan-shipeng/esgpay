import { useEffect, useState, useCallback, useMemo } from "react";
import { useSocket } from "@/hooks/useSocket";
import { useLanguage } from "@/contexts/LanguageContext";
import { slides, dpOptions, dpVotingSlideIds, slideToDP } from "@shared/slideContent";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ChevronLeft,
  ChevronRight,
  Users,
  Vote,
  BarChart3,
  Eye,
  EyeOff,
  RotateCcw,
  Globe,
  Lock,
  Unlock,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

interface StudentInfo {
  name: string;
  voted: boolean;
}

const OPTION_COLORS = ["#3b82f6", "#10b981", "#f59e0b"];

export default function TeacherPanel() {
  const { connected, emit, on } = useSocket();
  const { lang, toggleLang } = useLanguage();

  const [currentSlideId, setCurrentSlideId] = useState(1);
  const [currentStep, setCurrentStep] = useState(0);
  const [students, setStudents] = useState<StudentInfo[]>([]);
  const [studentCount, setStudentCount] = useState(0);
  const [voteCount, setVoteCount] = useState(0);
  const [voteTally, setVoteTally] = useState<Record<string, number>>({ A: 0, B: 0, C: 0 });
  const [resultsRevealed, setResultsRevealed] = useState(false);
  const [votingOpen, setVotingOpen] = useState(false);
  const [activeVotingDP, setActiveVotingDP] = useState(0);
  const [showControls, setShowControls] = useState(true);

  const currentSlide = slides.find((s) => s.id === currentSlideId);
  const currentDP = currentSlide?.decisionPoint || 0;

  // Join as teacher
  useEffect(() => {
    if (!connected) return;
    emit("teacher:join", undefined, (res: any) => {
      if (res?.success) {
        setCurrentSlideId(res.currentSlide);
        setCurrentStep(res.currentStep);
        setStudents(res.students || []);
        setStudentCount(res.studentCount || 0);
        setVoteTally(res.voteTally || { A: 0, B: 0, C: 0 });
        setVotingOpen(res.votingOpen || false);
        setActiveVotingDP(res.activeVotingDP || 0);
        setResultsRevealed(res.resultsRevealed || false);
        setVoteCount(res.voteCount || 0);
      }
    });
  }, [connected, emit]);

  // Listen for socket events
  useEffect(() => {
    if (!connected) return;
    const unsubs = [
      on("session:students", (data: StudentInfo[]) => {
        setStudents(data);
        setStudentCount(data.length);
      }),
      on("session:studentCount", (count: number) => setStudentCount(count)),
      on("session:voteCount", (data: { dp: number; count: number }) => setVoteCount(data.count)),
      on("session:voteTally", (data: { dp: number; tally: Record<string, number>; voteCount: number }) => {
        setVoteTally(data.tally);
        setVoteCount(data.voteCount);
      }),
      on("session:slideChanged", (data: { slideId: number; step?: number; votingOpen: boolean }) => {
        setCurrentSlideId(data.slideId);
        setCurrentStep(data.step ?? 0);
        setVotingOpen(data.votingOpen);
      }),
      on("session:stepChanged", (data: { step: number }) => setCurrentStep(data.step)),
      on("session:votingStatus", (data: { open: boolean; dp: number }) => {
        setVotingOpen(data.open);
        setActiveVotingDP(data.dp);
      }),
      on("session:resultsHidden", () => setResultsRevealed(false)),
      on("session:dpVotesReset", (data: { dp: number }) => {
        setVoteTally({ A: 0, B: 0, C: 0 });
        setVoteCount(0);
      }),
      on("session:reset", () => {
        setCurrentSlideId(1);
        setCurrentStep(0);
        setVoteTally({ A: 0, B: 0, C: 0 });
        setVoteCount(0);
        setResultsRevealed(false);
        setVotingOpen(false);
        setActiveVotingDP(0);
      }),
    ];
    return () => { unsubs.forEach((u) => u?.()); };
  }, [connected, on]);

  const goToSlide = useCallback((slideId: number) => {
    if (slideId < 1 || slideId > slides.length) return;
    emit("teacher:setSlide", { slideId, step: 0, dp: slideToDP[slideId] || 0 });
    setCurrentSlideId(slideId);
    setCurrentStep(0);
  }, [emit]);

  const advanceStep = useCallback(() => {
    if (!currentSlide) return;
    const maxSteps = currentSlide.steps.length;
    if (currentStep < maxSteps - 1) {
      const nextStep = currentStep + 1;
      emit("teacher:setStep", { step: nextStep });
      setCurrentStep(nextStep);
    } else {
      // All steps revealed, advance to next slide
      goToSlide(currentSlideId + 1);
    }
  }, [currentSlide, currentStep, emit, currentSlideId, goToSlide]);

  const retreatStep = useCallback(() => {
    if (currentStep > 0) {
      const prevStep = currentStep - 1;
      emit("teacher:setStep", { step: prevStep });
      setCurrentStep(prevStep);
    } else if (currentSlideId > 1) {
      // Go to previous slide, show all steps
      const prevSlideId = currentSlideId - 1;
      const prevSlide = slides.find((s) => s.id === prevSlideId);
      const maxSteps = prevSlide?.steps.length || 0;
      emit("teacher:setSlide", { slideId: prevSlideId, step: maxSteps - 1, dp: slideToDP[prevSlideId] || 0 });
      setCurrentSlideId(prevSlideId);
      setCurrentStep(maxSteps - 1);
    }
  }, [currentStep, currentSlideId, emit]);

  const openVoting = useCallback(() => {
    if (!currentSlide) return;
    // Find which DP this slide belongs to
    const dp = currentSlide.decisionPoint;
    emit("teacher:openVoting", { dp });
    setVotingOpen(true);
    setActiveVotingDP(dp);
  }, [currentSlide, emit]);

  const closeVoting = useCallback(() => {
    emit("teacher:closeVoting");
    setVotingOpen(false);
  }, [emit]);

  const revealResults = useCallback(() => {
    emit("teacher:revealResults");
    setResultsRevealed(true);
  }, [emit]);

  const hideResults = useCallback(() => {
    emit("teacher:hideResults");
    setResultsRevealed(false);
  }, [emit]);

  const resetSession = useCallback(() => {
    if (window.confirm(lang === "en" ? "Reset the entire session? All votes will be cleared." : "重置整个课堂？所有投票将被清除。")) {
      emit("teacher:resetSession");
    }
  }, [emit, lang]);

  const studentUrl = `${window.location.origin}/vote`;
  const isVotingSlide = currentSlide?.type === "options";
  const maxSteps = currentSlide?.steps.length || 0;
  const allStepsRevealed = currentStep >= maxSteps - 1;

  const chartData = useMemo(() => {
    const dpOpts = dpOptions[activeVotingDP] || [];
    return dpOpts.map((opt, i) => ({
      name: opt.label[lang],
      value: voteTally[opt.id] || 0,
      fill: OPTION_COLORS[i],
    }));
  }, [voteTally, activeVotingDP, lang]);

  const totalVotesForChart = (voteTally.A || 0) + (voteTally.B || 0) + (voteTally.C || 0);

  if (!connected) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4" />
          <p className="text-lg text-slate-300">{lang === "en" ? "Connecting..." : "连接中..."}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white relative overflow-hidden">
      {/* ── Full-screen slide content ── */}
      <div className="min-h-screen flex items-center justify-center p-12 pb-28">
        {currentSlide ? (
          <SlideRenderer
            slide={currentSlide}
            currentStep={currentStep}
            lang={lang}
            studentUrl={studentUrl}
            studentCount={studentCount}
            voteCount={voteCount}
            votingOpen={votingOpen}
            resultsRevealed={resultsRevealed}
            chartData={chartData}
            totalVotesForChart={totalVotesForChart}
            isVotingSlide={isVotingSlide}
            activeVotingDP={activeVotingDP}
          />
        ) : null}
      </div>

      {/* ── Persistent QR code in top-right corner ── */}
      <div className="fixed top-4 right-4 z-40 bg-white rounded-xl p-2 shadow-2xl">
        <QRCodeSVG value={studentUrl} size={80} level="M" />
        <p className="text-[9px] text-slate-500 text-center mt-1 font-medium">{lang === "en" ? "Student Vote" : "学生投票"}</p>
      </div>

      {/* ── Status bar (top-left) ── */}
      <div className="fixed top-4 left-4 z-40 flex items-center gap-3">
        <div className="bg-slate-800/90 backdrop-blur rounded-lg px-3 py-2 flex items-center gap-4 text-sm border border-slate-700">
          <div className="flex items-center gap-1.5">
            <Users className="h-4 w-4 text-blue-400" />
            <span className="font-semibold">{studentCount}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Vote className="h-4 w-4 text-green-400" />
            <span className="font-semibold">{voteCount}</span>
          </div>
          {votingOpen && (
            <Badge className="bg-green-600 text-white text-xs animate-pulse">
              {lang === "en" ? "Voting Open" : "投票进行中"}
            </Badge>
          )}
        </div>
      </div>

      {/* ── Bottom control bar ── */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-50 transition-transform duration-300 ${
          showControls ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="bg-slate-800/95 backdrop-blur border-t border-slate-700 px-6 py-3">
          <div className="flex items-center justify-between max-w-7xl mx-auto gap-4">
            {/* Left: step navigation */}
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={retreatStep}
                disabled={currentSlideId === 1 && currentStep === 0}
                className="gap-1 bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="text-sm text-slate-300">
                Step {currentStep + 1} / {maxSteps}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={advanceStep}
                disabled={currentSlideId === slides.length && allStepsRevealed}
                className="gap-1 bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Center: slide navigation */}
            <div className="flex items-center gap-1.5 overflow-x-auto">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goToSlide(i + 1)}
                  className={`px-2 py-1 rounded text-xs font-medium transition-all shrink-0 ${
                    currentSlideId === i + 1
                      ? "bg-blue-500 text-white shadow-lg shadow-blue-500/30"
                      : "bg-slate-600 text-slate-300 hover:bg-slate-500"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            {/* Right: voting & utilities */}
            <div className="flex items-center gap-2">
              {isVotingSlide && (
                <>
                  <Button
                    onClick={votingOpen ? closeVoting : openVoting}
                    variant={votingOpen ? "destructive" : "default"}
                    size="sm"
                    className="gap-1"
                  >
                    {votingOpen ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
                    {votingOpen ? (lang === "en" ? "Close" : "关闭") : (lang === "en" ? "Open" : "开启")}
                  </Button>
                  <Button
                    onClick={resultsRevealed ? hideResults : revealResults}
                    variant="outline"
                    size="sm"
                    className="gap-1 bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
                  >
                    {resultsRevealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    {resultsRevealed ? (lang === "en" ? "Hide" : "隐藏") : (lang === "en" ? "Show" : "显示")}
                  </Button>
                </>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleLang}
                className="gap-1 text-slate-300 hover:text-white hover:bg-slate-700"
              >
                <Globe className="h-3.5 w-3.5" />
                {lang === "en" ? "中文" : "EN"}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={resetSession}
                className="gap-1 text-red-400 hover:text-red-300 hover:bg-red-900/30"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Toggle control bar visibility */}
      <button
        onClick={() => setShowControls(!showControls)}
        className="fixed bottom-0 left-1/2 -translate-x-1/2 z-[60] bg-slate-700 hover:bg-slate-600 text-slate-300 px-4 py-1 rounded-t-lg text-xs transition-all"
        style={{ bottom: showControls ? "60px" : "0" }}
      >
        {showControls ? "▼" : "▲"}
      </button>
    </div>
  );
}

// ── Full-screen Slide Renderer with Progressive Reveal ──
function SlideRenderer({
  slide,
  currentStep,
  lang,
  studentUrl,
  studentCount,
  voteCount,
  votingOpen,
  resultsRevealed,
  chartData,
  totalVotesForChart,
  isVotingSlide,
  activeVotingDP,
}: {
  slide: (typeof slides)[number];
  currentStep: number;
  lang: "en" | "zh";
  studentUrl: string;
  studentCount: number;
  voteCount: number;
  votingOpen: boolean;
  resultsRevealed: boolean;
  chartData: Array<{ name: string; value: number; fill: string }>;
  totalVotesForChart: number;
  isVotingSlide: boolean;
  activeVotingDP: number;
}) {
  if (!slide) return null;

  // Render only steps up to currentStep (progressive reveal)
  const visibleSteps = slide.steps.slice(0, currentStep + 1);

  return (
    <div className="max-w-5xl mx-auto w-full">
      {/* Render all visible steps */}
      {visibleSteps.map((step, idx) => (
        <div key={idx} className="mb-8 animate-fadeIn">
          {step.type === "badge" && (
            <Badge className="bg-blue-600 text-white text-xs px-3 py-1 mb-6">
              {step.text?.[lang]}
            </Badge>
          )}

          {step.type === "heading" && (
            <h1 className="text-6xl font-bold text-white mb-8 leading-tight">
              {step.text?.[lang]}
            </h1>
          )}

          {step.type === "subheading" && (
            <h2 className="text-4xl font-bold text-white mb-6">
              {step.text?.[lang]}
            </h2>
          )}

          {step.type === "paragraph" && (
            <p className="text-2xl leading-relaxed text-slate-200 mb-6">
              {step.text?.[lang]}
            </p>
          )}

          {step.type === "option-card" && step.option && (
            <Card className="bg-slate-800/80 border-slate-700 mb-6 hover:border-slate-500 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-start gap-5">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-3xl shrink-0"
                    style={{ backgroundColor: OPTION_COLORS[["A", "B", "C"].indexOf(step.option.id)] }}
                  >
                    {step.option.id}
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-white mb-2">
                      {step.option.label[lang]}
                    </h3>
                    <p className="text-lg text-slate-300 mb-4">
                      {step.option.description[lang]}
                    </p>

                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {step.type === "proscons-row" && step.proscons && (
            <div className="bg-slate-800/50 rounded-lg border border-slate-700 p-6 mb-4">
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: OPTION_COLORS[["A", "B", "C"].indexOf(step.proscons.option)] }}
                >
                  {step.proscons.option}
                </div>
                <h4 className="text-xl font-semibold text-white">{step.proscons.label[lang]}</h4>
              </div>
              <div className="grid grid-cols-2 gap-6 mb-4">
                <div>
                  <p className="text-sm font-semibold text-green-400 mb-2">{lang === "en" ? "Pros:" : "优势："}</p>
                  <p className="text-base text-green-300">{step.proscons.pro[lang]}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-red-400 mb-2">{lang === "en" ? "Cons:" : "劣势："}</p>
                  <p className="text-base text-red-300">{step.proscons.con[lang]}</p>
                </div>
              </div>
              <p className="text-sm text-amber-300 italic">
                <strong>{lang === "en" ? "Core Tension:" : "核心张力："}</strong> {step.proscons.tension[lang]}
              </p>
            </div>
          )}

          {step.type === "reveal-item" && step.reveal && (
            <div className="bg-slate-800/60 rounded-lg border border-slate-700 p-6 mb-4">
              <div className={step.reveal.imageUrl ? "flex gap-6 items-start" : ""}>
                {step.reveal.imageUrl && (
                  <div className="shrink-0 w-48">
                    <img
                      src={step.reveal.imageUrl}
                      alt={step.reveal.imageCaption?.[lang] || step.reveal.company}
                      className="w-48 h-32 object-cover rounded-lg border border-slate-600"
                    />
                    {step.reveal.imageCaption && (
                      <p className="text-xs text-slate-400 mt-1 text-center">{step.reveal.imageCaption[lang]}</p>
                    )}
                  </div>
                )}
                <div className="flex-1">
                  <p className="text-sm font-semibold text-blue-400 mb-2">{step.reveal.company}</p>
                  <p className="text-lg text-slate-200 mb-3">{step.reveal.what[lang]}</p>
                  <p className="text-base text-slate-300 italic">{step.reveal.insight[lang]}</p>
                </div>
              </div>
            </div>
          )}

          {step.type === "divider" && (
            <div className="border-t border-slate-700 my-6" />
          )}
        </div>
      ))}

      {/* Voting status (only on options slides) */}
      {isVotingSlide && votingOpen && !resultsRevealed && (
        <div className="text-center py-4 mt-8 bg-green-900/30 rounded-lg border border-green-700">
          <p className="text-lg text-green-400 animate-pulse">
            {lang === "en"
              ? `Voting is open — ${voteCount} of ${studentCount} students have voted`
              : `投票进行中 — ${studentCount}名学生中已有${voteCount}人投票`}
          </p>
        </div>
      )}

      {/* Voting results (only on options slides) */}
      {isVotingSlide && resultsRevealed && totalVotesForChart > 0 && (
        <VotingResultsDisplay chartData={chartData} totalVotes={totalVotesForChart} lang={lang} />
      )}
    </div>
  );
}

// ── Voting Results Display ──
function VotingResultsDisplay({
  chartData,
  totalVotes,
  lang,
}: {
  chartData: Array<{ name: string; value: number; fill: string }>;
  totalVotes: number;
  lang: "en" | "zh";
}) {
  return (
    <div className="mt-8 bg-slate-800/80 rounded-2xl border border-slate-700 p-8">
      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
        <BarChart3 className="h-6 w-6 text-blue-400" />
        {lang === "en" ? "Voting Results" : "投票结果"}
        <span className="text-base font-normal text-slate-400 ml-2">
          ({totalVotes} {lang === "en" ? "votes" : "票"})
        </span>
      </h3>
      <div className="grid grid-cols-2 gap-8">
        {/* Bar chart */}
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#334155" />
              <XAxis type="number" allowDecimals={false} tick={{ fill: "#94a3b8" }} />
              <YAxis type="category" dataKey="name" width={100} tick={{ fill: "#e2e8f0", fontSize: 13 }} />
              <Tooltip
                contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569", borderRadius: "8px" }}
                labelStyle={{ color: "#e2e8f0" }}
                itemStyle={{ color: "#e2e8f0" }}
              />
              <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={32}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        {/* Pie chart */}
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={90}
                paddingAngle={3}
                dataKey="value"
                label={({ name, percent }) => `${name.split(":")[0]} ${(percent * 100).toFixed(0)}%`}
                labelLine={{ stroke: "#64748b" }}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569", borderRadius: "8px" }}
                labelStyle={{ color: "#e2e8f0" }}
                itemStyle={{ color: "#e2e8f0" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
