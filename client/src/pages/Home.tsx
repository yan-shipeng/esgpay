import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage, labels } from "@/contexts/LanguageContext";
import { Globe, Monitor, Smartphone } from "lucide-react";
import { useLocation } from "wouter";

export default function Home() {
  const [, navigate] = useLocation();
  const { lang, toggleLang, t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex flex-col">
      {/* Header */}
      <header className="px-6 py-4 flex justify-end">
        <Button variant="ghost" size="sm" onClick={toggleLang} className="text-white/70 hover:text-white hover:bg-white/10 gap-1">
          <Globe className="h-4 w-4" />
          {t(labels.language)}
        </Button>
      </header>

      {/* Main */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="text-center max-w-2xl">
          <h1 className="text-5xl font-bold text-white mb-3 tracking-tight">
            {t(labels.decisionPoint1)}
          </h1>
          <p className="text-xl text-blue-200 mb-2">
            {t(labels.esgLinkedPay)}
          </p>
          <p className="text-lg text-blue-300/80 mb-12">
            {t(labels.theBalanceQuestion)}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-lg mx-auto">
            <Card
              className="bg-white/10 border-white/20 hover:bg-white/15 transition-all cursor-pointer group"
              onClick={() => navigate("/teacher")}
            >
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500/30 transition-colors">
                  <Monitor className="h-8 w-8 text-blue-300" />
                </div>
                <h2 className="text-xl font-semibold text-white mb-1">
                  {t(labels.teacher)}
                </h2>
                <p className="text-sm text-blue-200/70">
                  {lang === "en" ? "Control panel & presentation" : "控制面板与演示"}
                </p>
              </CardContent>
            </Card>

            <Card
              className="bg-white/10 border-white/20 hover:bg-white/15 transition-all cursor-pointer group"
              onClick={() => navigate("/student")}
            >
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-green-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-green-500/30 transition-colors">
                  <Smartphone className="h-8 w-8 text-green-300" />
                </div>
                <h2 className="text-xl font-semibold text-white mb-1">
                  {t(labels.student)}
                </h2>
                <p className="text-sm text-green-200/70">
                  {lang === "en" ? "Join & vote on mobile" : "手机加入与投票"}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <footer className="px-6 py-4 text-center text-xs text-white/30">
        ESG-Linked Executive Compensation Case Study
      </footer>
    </div>
  );
}
