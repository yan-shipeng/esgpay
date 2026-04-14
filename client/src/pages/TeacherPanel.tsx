import { useEffect, useState, useCallback, useMemo } from "react";
import { useSocket } from "@/hooks/useSocket";
import { useLanguage, labels } from "@/contexts/LanguageContext";
import { slides } from "@shared/slideContent";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
const OPTION_LABELS_EN = ["Option A: Conservative", "Option B: Balanced", "Option C: Aggressive"];
const OPTION_LABELS_ZH = ["选项A：保守方案", "选项B：平衡方案", "选项C：激进方案"];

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
  const [joined, setJoined] = useState(false);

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
        setJoined(true);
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

  const chartData = useMemo(() => {
    return [
      { name: optionLabels[0], value: voteTally.A || 0, fill: OPTION_COLORS[0] },
      { name: optionLabels[1], value: voteTally.B || 0, fill: OPTION_COLORS[1] },
      { name: optionLabels[2], value: voteTally.C || 0, fill: OPTION_COLORS[2] },
    ];
  }, [voteTally, optionLabels]);

  const totalVotesForChart = (voteTally.A || 0) + (voteTally.B || 0) + (voteTally.C || 0);

  if (!connected) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-lg text-muted-foreground">{t(labels.connecting)}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-foreground">
      {/* Top bar */}
      <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-slate-900">
            {t(labels.decisionPoint1)}
          </h1>
          <Badge variant="outline" className="text-xs">
            {t(labels.theBalanceQuestion)}
          </Badge>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm">
            <Users className="h-4 w-4 text-blue-600" />
            <span className="font-semibold text-slate-700">{studentCount}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Vote className="h-4 w-4 text-green-600" />
            <span className="font-semibold text-slate-700">{voteCount}</span>
          </div>
          <Button variant="outline" size="sm" onClick={toggleLang} className="gap-1">
            <Globe className="h-4 w-4" />
            {t(labels.language)}
          </Button>
          <Button variant="outline" size="sm" onClick={resetSession} className="gap-1 text-red-600 hover:text-red-700 hover:bg-red-50">
            <RotateCcw className="h-4 w-4" />
            {t(labels.resetSession)}
          </Button>
        </div>
      </header>

      <div className="flex h-[calc(100vh-57px)]">
        {/* Main slide area */}
        <div className="flex-1 flex flex-col">
          {/* Slide content */}
          <div className="flex-1 p-8 overflow-auto">
            <SlideRenderer slide={currentSlideData} lang={lang} />
          </div>

          {/* Slide navigation */}
          <div className="bg-white border-t border-slate-200 px-6 py-4 flex items-center justify-between">
            <Button
              variant="outline"
              size="lg"
              onClick={() => goToSlide(currentSlide - 1)}
              disabled={currentSlide <= 1}
              className="gap-2"
            >
              <ChevronLeft className="h-5 w-5" />
              {t(labels.prevSlide)}
            </Button>

            <div className="flex items-center gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goToSlide(i + 1)}
                  className={`w-8 h-8 rounded-full text-sm font-medium transition-all ${
                    currentSlide === i + 1
                      ? "bg-blue-600 text-white shadow-lg scale-110"
                      : "bg-slate-200 text-slate-600 hover:bg-slate-300"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <Button
              variant="outline"
              size="lg"
              onClick={() => goToSlide(currentSlide + 1)}
              disabled={currentSlide >= slides.length}
              className="gap-2"
            >
              {t(labels.nextSlide)}
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="w-80 bg-white border-l border-slate-200 flex flex-col overflow-hidden">
          {/* QR Code */}
          <div className="p-4 border-b border-slate-200 text-center">
            <p className="text-xs font-medium text-slate-500 mb-2">{t(labels.qrCode)}</p>
            <div className="inline-block p-2 bg-white rounded-lg border border-slate-200">
              <QRCodeSVG value={studentUrl} size={120} level="M" />
            </div>
            <p className="text-xs text-slate-400 mt-1 break-all">{studentUrl}</p>
          </div>

          {/* Voting controls */}
          <div className="p-4 border-b border-slate-200 space-y-2">
            <Button
              onClick={toggleVoting}
              variant={votingOpen ? "destructive" : "default"}
              className="w-full gap-2"
              size="sm"
            >
              {votingOpen ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
              {votingOpen ? t(labels.closeVoting) : t(labels.openVoting)}
            </Button>
            <Button
              onClick={resultsRevealed ? hideResults : revealResults}
              variant="outline"
              className="w-full gap-2"
              size="sm"
            >
              {resultsRevealed ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              {resultsRevealed ? t(labels.hideResults) : t(labels.revealResults)}
            </Button>
          </div>

          {/* Voting results */}
          {resultsRevealed && totalVotesForChart > 0 && (
            <div className="p-4 border-b border-slate-200">
              <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                {t(labels.votingResults)}
              </h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} layout="vertical" margin={{ left: 0, right: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" allowDecimals={false} />
                    <YAxis type="category" dataKey="name" width={80} tick={{ fontSize: 10 }} />
                    <Tooltip />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="h-40 mt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={30}
                      outerRadius={55}
                      paddingAngle={2}
                      dataKey="value"
                      label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                      labelLine={false}
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Legend iconSize={8} wrapperStyle={{ fontSize: "10px" }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Student list */}
          <div className="flex-1 overflow-auto p-4">
            <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <Users className="h-4 w-4" />
              {t(labels.studentList)} ({students.length})
            </h3>
            {students.length === 0 ? (
              <p className="text-sm text-slate-400 text-center py-4">{t(labels.noStudents)}</p>
            ) : (
              <div className="space-y-1">
                {students.map((s, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between py-1.5 px-2 rounded bg-slate-50 text-sm"
                  >
                    <span className="text-slate-700 font-medium truncate">{s.name}</span>
                    <Badge variant={s.voted ? "default" : "secondary"} className="text-xs shrink-0">
                      {s.voted ? t(labels.votedStatus) : t(labels.pendingStatus)}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Slide Renderer ──
function SlideRenderer({ slide, lang }: { slide: (typeof slides)[number]; lang: "en" | "zh" }) {
  if (!slide) return null;

  const title = slide.title[lang];
  const content = slide.content[lang];

  if (slide.type === "intro" || slide.type === "context") {
    return (
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-slate-900 mb-8 leading-tight">{title}</h2>
        <div className="text-xl leading-relaxed text-slate-700 whitespace-pre-line">{content}</div>
      </div>
    );
  }

  if (slide.type === "options" && slide.options) {
    return (
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">{title}</h2>
        <p className="text-lg text-slate-600 mb-8">{content}</p>
        <div className="grid gap-4">
          {slide.options.map((opt, i) => (
            <Card key={opt.id} className="border-2 border-slate-200 hover:border-blue-300 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0"
                    style={{ backgroundColor: OPTION_COLORS[i] }}
                  >
                    {opt.id}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">{opt.label[lang]}</h3>
                    <p className="text-base text-slate-600">{opt.description[lang]}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (slide.type === "options-detail" && slide.options) {
    return (
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">{title}</h2>
        <p className="text-lg text-slate-600 mb-6">{content}</p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-slate-100">
                <th className="border border-slate-300 px-4 py-3 text-left font-semibold text-slate-800 w-1/4">
                  {lang === "en" ? "Option" : "选项"}
                </th>
                <th className="border border-slate-300 px-4 py-3 text-left font-semibold text-green-700 w-[37.5%]">
                  {lang === "en" ? "Pros" : "优势"}
                </th>
                <th className="border border-slate-300 px-4 py-3 text-left font-semibold text-red-700 w-[37.5%]">
                  {lang === "en" ? "Cons" : "劣势"}
                </th>
              </tr>
            </thead>
            <tbody>
              {slide.options.map((opt, i) => (
                <tr key={opt.id} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                  <td className="border border-slate-300 px-4 py-3 align-top">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className="w-7 h-7 rounded-full flex items-center justify-center text-white font-bold text-xs shrink-0"
                        style={{ backgroundColor: OPTION_COLORS[i] }}
                      >
                        {opt.id}
                      </span>
                      <span className="font-semibold text-slate-800">{opt.label[lang]}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{opt.description[lang]}</p>
                  </td>
                  <td className="border border-slate-300 px-4 py-3 align-top text-green-800 bg-green-50/50">
                    {opt.pros?.[lang]}
                  </td>
                  <td className="border border-slate-300 px-4 py-3 align-top text-red-800 bg-red-50/50">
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

  if (slide.type === "reveal") {
    return (
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-6">{title}</h2>
        <div className="prose prose-lg max-w-none text-slate-700 whitespace-pre-line leading-relaxed">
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
