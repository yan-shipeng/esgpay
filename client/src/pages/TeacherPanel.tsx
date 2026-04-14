import { useEffect, useState, useCallback, useMemo } from "react";
import { useSocket } from "@/hooks/useSocket";
import { useLanguage, labels } from "@/contexts/LanguageContext";
import { slides } from "@shared/slideContent";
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
const OPTION_LABELS_EN = ["A: Conservative", "B: Balanced", "C: Aggressive"];
const OPTION_LABELS_ZH = ["A：保守", "B：平衡", "C：激进"];

export default function TeacherPanel() {
  const { connected, emit, on } = useSocket();
  const { lang, toggleLang, t } = useLanguage();

  const [currentSlide, setCurrentSlide] = useState(1);
  const [students, setStudents] = useState<StudentInfo[]>([]);
  const [studentCount, setStudentCount] = useState(0);
  const [voteCount, setVoteCount] = useState(0);
  const [voteTally, setVoteTally] = useState<Record<string, number>>({ A: 0, B: 0, C: 0 });
  const [resultsRevealed, setResultsRevealed] = useState(false);
  const [votingOpen, setVotingOpen] = useState(false);
  const [showControls, setShowControls] = useState(true);

  // Join as teacher
  useEffect(() => {
    if (!connected) return;
    emit("teacher:join", undefined, (res: any) => {
      if (res?.success) {
        setCurrentSlide(res.currentSlide);
        setStudents(res.students || []);
        setStudentCount(res.studentCount || 0);
        setVoteTally(res.voteTally || { A: 0, B: 0, C: 0 });
        setVotingOpen(res.votingOpen || false);
        setResultsRevealed(res.resultsRevealed || false);
        setVoteCount(res.totalVotes || 0);
      }
    });
  }, [connected, emit]);

  // Listen for events
  useEffect(() => {
    if (!connected) return;
    const unsubs = [
      on("session:students", (data: StudentInfo[]) => {
        setStudents(data);
        setStudentCount(data.length);
      }),
      on("session:studentCount", (count: number) => setStudentCount(count)),
      on("session:voteCount", (count: number) => setVoteCount(count)),
      on("session:voteTally", (tally: Record<string, number>) => setVoteTally(tally)),
      on("session:slideChanged", (data: { slideId: number; votingOpen: boolean }) => {
        setCurrentSlide(data.slideId);
        setVotingOpen(data.votingOpen);
      }),
      on("session:votingStatus", (data: { open: boolean }) => setVotingOpen(data.open)),
      on("session:resultsHidden", () => setResultsRevealed(false)),
      on("session:reset", () => {
        setCurrentSlide(1);
        setVoteTally({ A: 0, B: 0, C: 0 });
        setVoteCount(0);
        setResultsRevealed(false);
        setVotingOpen(false);
      }),
    ];
    return () => { unsubs.forEach((u) => u?.()); };
  }, [connected, on]);

  const goToSlide = useCallback((slideId: number) => {
    if (slideId < 1 || slideId > slides.length) return;
    emit("teacher:setSlide", { slideId });
    setCurrentSlide(slideId);
  }, [emit]);

  const toggleVoting = useCallback(() => {
    emit("teacher:toggleVoting", { open: !votingOpen });
    setVotingOpen(!votingOpen);
  }, [emit, votingOpen]);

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

  const currentSlideData = slides[currentSlide - 1];
  const studentUrl = `${window.location.origin}/student`;
  const optionLabels = lang === "en" ? OPTION_LABELS_EN : OPTION_LABELS_ZH;

  const chartData = useMemo(() => [
    { name: optionLabels[0], value: voteTally.A || 0, fill: OPTION_COLORS[0] },
    { name: optionLabels[1], value: voteTally.B || 0, fill: OPTION_COLORS[1] },
    { name: optionLabels[2], value: voteTally.C || 0, fill: OPTION_COLORS[2] },
  ], [voteTally, optionLabels]);

  const totalVotesForChart = (voteTally.A || 0) + (voteTally.B || 0) + (voteTally.C || 0);
  const isVotingSlide = currentSlide === 5;

  if (!connected) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4" />
          <p className="text-lg text-slate-300">{t(labels.connecting)}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white relative overflow-hidden">
      {/* ── Full-screen slide content ── */}
      <div className="min-h-screen flex items-center justify-center p-12 pb-28">
        <SlideRenderer
          slide={currentSlideData}
          lang={lang}
          studentUrl={studentUrl}
          studentCount={studentCount}
          voteCount={voteCount}
          votingOpen={votingOpen}
          resultsRevealed={resultsRevealed}
          chartData={chartData}
          totalVotesForChart={totalVotesForChart}
          isVotingSlide={isVotingSlide}
          t={t}
        />
      </div>

      {/* ── Persistent QR code in top-right corner ── */}
      <div className="fixed top-4 right-4 z-40 bg-white rounded-xl p-2 shadow-2xl">
        <QRCodeSVG value={studentUrl} size={80} level="M" />
        <p className="text-[9px] text-slate-500 text-center mt-1 font-medium">{t(labels.qrCode)}</p>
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
              {t(labels.votingOpen)}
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
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            {/* Left: navigation */}
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => goToSlide(currentSlide - 1)}
                disabled={currentSlide <= 1}
                className="gap-1 bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
              >
                <ChevronLeft className="h-4 w-4" />
                {t(labels.prevSlide)}
              </Button>

              <div className="flex items-center gap-1.5">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goToSlide(i + 1)}
                    className={`w-7 h-7 rounded-full text-xs font-medium transition-all ${
                      currentSlide === i + 1
                        ? "bg-blue-500 text-white shadow-lg shadow-blue-500/30 scale-110"
                        : "bg-slate-600 text-slate-300 hover:bg-slate-500"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => goToSlide(currentSlide + 1)}
                disabled={currentSlide >= slides.length}
                className="gap-1 bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
              >
                {t(labels.nextSlide)}
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Center: voting controls */}
            <div className="flex items-center gap-2">
              <Button
                onClick={toggleVoting}
                variant={votingOpen ? "destructive" : "default"}
                size="sm"
                className="gap-1"
              >
                {votingOpen ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
                {votingOpen ? t(labels.closeVoting) : t(labels.openVoting)}
              </Button>
              <Button
                onClick={resultsRevealed ? hideResults : revealResults}
                variant="outline"
                size="sm"
                className="gap-1 bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
              >
                {resultsRevealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {resultsRevealed ? t(labels.hideResults) : t(labels.revealResults)}
              </Button>
            </div>

            {/* Right: utilities */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleLang}
                className="gap-1 text-slate-300 hover:text-white hover:bg-slate-700"
              >
                <Globe className="h-3.5 w-3.5" />
                {t(labels.language)}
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

// ── Full-screen Slide Renderer ──
function SlideRenderer({
  slide,
  lang,
  studentUrl,
  studentCount,
  voteCount,
  votingOpen,
  resultsRevealed,
  chartData,
  totalVotesForChart,
  isVotingSlide,
  t,
}: {
  slide: (typeof slides)[number];
  lang: "en" | "zh";
  studentUrl: string;
  studentCount: number;
  voteCount: number;
  votingOpen: boolean;
  resultsRevealed: boolean;
  chartData: Array<{ name: string; value: number; fill: string }>;
  totalVotesForChart: number;
  isVotingSlide: boolean;
  t: (text: { en: string; zh: string }) => string;
}) {
  if (!slide) return null;

  const title = slide.title[lang];
  const content = slide.content[lang];

  // ── Intro / Context slides ──
  if (slide.type === "intro" || slide.type === "context") {
    return (
      <div className="max-w-5xl mx-auto w-full">
        <h2 className="text-5xl font-bold text-white mb-10 leading-tight">{title}</h2>
        <div className="text-2xl leading-relaxed text-slate-200 whitespace-pre-line">{content}</div>
      </div>
    );
  }

  // ── Options slide (voting slide) ──
  if (slide.type === "options" && slide.options) {
    return (
      <div className="max-w-5xl mx-auto w-full">
        <h2 className="text-4xl font-bold text-white mb-3">{title}</h2>
        <p className="text-xl text-slate-300 mb-8">{content}</p>

        <div className="grid gap-5 mb-8">
          {slide.options.map((opt, i) => (
            <Card key={opt.id} className="bg-slate-800/80 border-slate-700 hover:border-slate-500 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-start gap-5">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-2xl shrink-0"
                    style={{ backgroundColor: OPTION_COLORS[i] }}
                  >
                    {opt.id}
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-white mb-2">{opt.label[lang]}</h3>
                    <p className="text-lg text-slate-300">{opt.description[lang]}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Voting status & results area */}
        {votingOpen && !resultsRevealed && (
          <div className="text-center py-4">
            <p className="text-lg text-green-400 animate-pulse">
              {lang === "en"
                ? `Voting is open — ${voteCount} of ${studentCount} students have voted`
                : `投票进行中 — ${studentCount}名学生中已有${voteCount}人投票`}
            </p>
          </div>
        )}

        {resultsRevealed && totalVotesForChart > 0 && (
          <VotingResultsDisplay chartData={chartData} totalVotes={totalVotesForChart} lang={lang} />
        )}
      </div>
    );
  }

  // ── Options detail (pros/cons table) ──
  if (slide.type === "options-detail" && slide.options) {
    return (
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-4xl font-bold text-white mb-3">{title}</h2>
        <p className="text-xl text-slate-300 mb-8">{content}</p>
        <div className="overflow-x-auto rounded-xl border border-slate-700">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-800">
                <th className="border-b border-slate-700 px-5 py-4 text-left font-semibold text-slate-200 w-1/4 text-lg">
                  {lang === "en" ? "Option" : "选项"}
                </th>
                <th className="border-b border-slate-700 px-5 py-4 text-left font-semibold text-green-400 w-[37.5%] text-lg">
                  {lang === "en" ? "Pros" : "优势"}
                </th>
                <th className="border-b border-slate-700 px-5 py-4 text-left font-semibold text-red-400 w-[37.5%] text-lg">
                  {lang === "en" ? "Cons" : "劣势"}
                </th>
              </tr>
            </thead>
            <tbody>
              {slide.options.map((opt, i) => (
                <tr key={opt.id} className={i % 2 === 0 ? "bg-slate-800/50" : "bg-slate-800/30"}>
                  <td className="border-b border-slate-700/50 px-5 py-4 align-top">
                    <div className="flex items-center gap-3 mb-2">
                      <span
                        className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                        style={{ backgroundColor: OPTION_COLORS[i] }}
                      >
                        {opt.id}
                      </span>
                      <span className="font-semibold text-white text-base">{opt.label[lang]}</span>
                    </div>
                    <p className="text-sm text-slate-400 mt-1">{opt.description[lang]}</p>
                  </td>
                  <td className="border-b border-slate-700/50 px-5 py-4 align-top text-green-300 text-base leading-relaxed">
                    {opt.pros?.[lang]}
                  </td>
                  <td className="border-b border-slate-700/50 px-5 py-4 align-top text-red-300 text-base leading-relaxed">
                    {opt.cons?.[lang]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // ── Reveal slide ──
  if (slide.type === "reveal") {
    return (
      <div className="max-w-5xl mx-auto w-full">
        <h2 className="text-4xl font-bold text-white mb-8">{title}</h2>
        <div className="text-xl leading-relaxed text-slate-200 whitespace-pre-line">
          {renderBoldText(content)}
        </div>
      </div>
    );
  }

  return null;
}

// ── Voting Results Display (shown on teacher screen only) ──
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
    <div className="mt-6 bg-slate-800/80 rounded-2xl border border-slate-700 p-8">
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

function renderBoldText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="text-white font-bold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}
