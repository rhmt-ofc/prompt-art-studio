import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  getProfile, getTodayRecord, saveTodayRecord, getRecords,
  type DailyRecord,
} from "@/lib/storage";
import { BookOpen, Moon, Star, Sparkles, Trophy, Target } from "lucide-react";
import AppLayout from "@/components/AppLayout";

const PUASA_OPTIONS = [
  { value: "ramadhan" as const, label: "Ramadhan", emoji: "🌙" },
  { value: "sunnah" as const, label: "Sunnah", emoji: "⭐" },
  { value: "tidak_uzur" as const, label: "Tidak (Uzur)", emoji: "💛" },
  { value: "tidak_lainnya" as const, label: "Tidak (Lainnya)", emoji: "📝" },
];

const SHOLAT_LIST = [
  { key: "subuh" as const, label: "Subuh" },
  { key: "dzuhur" as const, label: "Dzuhur" },
  { key: "ashar" as const, label: "Ashar" },
  { key: "maghrib" as const, label: "Maghrib" },
  { key: "isya" as const, label: "Isya" },
];

const motivasiList = [
  "Sesungguhnya bersama kesulitan ada kemudahan. (QS. Al-Insyirah: 6)",
  "Barang siapa berpuasa Ramadhan karena iman dan mengharap pahala, diampuni dosanya yang telah lalu. (HR. Bukhari)",
  "Sebaik-baik manusia adalah yang paling bermanfaat bagi manusia lain. (HR. Ahmad)",
  "Dan mohonlah pertolongan dengan sabar dan sholat. (QS. Al-Baqarah: 45)",
  "Bacalah Al-Quran, sesungguhnya ia akan datang pada hari kiamat sebagai penolong bagi yang membacanya. (HR. Muslim)",
];

const Dashboard = () => {
  const profile = getProfile();
  const [record, setRecord] = useState<DailyRecord>(getTodayRecord());
  const [motivasi] = useState(() => motivasiList[Math.floor(Math.random() * motivasiList.length)]);
  const [showComplete, setShowComplete] = useState(false);

  const saveRecord = useCallback((updated: DailyRecord) => {
    setRecord(updated);
    saveTodayRecord(updated);
    // Check if all 5 sholat complete
    if (Object.values(updated.sholat).filter(Boolean).length === 5) {
      setShowComplete(true);
      setTimeout(() => setShowComplete(false), 2500);
    }
  }, []);

  const sholatCount = Object.values(record.sholat).filter(Boolean).length;

  // Ramadhan day calculation
  const ramadhanStart = new Date(2026, 1, 18);
  const today = new Date();
  const diffDays = Math.floor((today.getTime() - ramadhanStart.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  const currentDay = Math.max(1, Math.min(30, diffDays));
  const sisaHari = Math.max(0, 30 - currentDay);
  const progressPct = Math.round((currentDay / 30) * 100);

  const tanggalStr = today.toLocaleDateString("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  // Weekly consistency (last 7 records)
  const records = getRecords();
  const last7 = records.slice(-7);
  const weeklyPct = last7.length > 0
    ? Math.round((last7.reduce((s, r) => s + Object.values(r.sholat).filter(Boolean).length, 0) / (last7.length * 5)) * 100)
    : 0;

  return (
    <AppLayout>
      <div className="py-4 space-y-4">
        {/* Sholat complete celebration */}
        <AnimatePresence>
          {showComplete && (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
            >
              <div className="text-center">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.6 }}
                >
                  <Trophy className="w-20 h-20 text-accent mx-auto" />
                </motion.div>
                <p className="text-2xl font-extrabold text-accent mt-2">Masya Allah!</p>
                <p className="text-sm text-foreground/80">5/5 Sholat Lengkap ✨</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Welcome + Ramadhan Day */}
        <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.4 }}>
          <Card className="bg-gradient-to-br from-primary to-green-deep border-border card-shadow overflow-hidden">
            <CardContent className="p-5">
              <h2 className="text-xl font-bold text-accent mb-1">
                Assalamu'alaikum, {profile?.nama}! 👋
              </h2>
              <p className="text-sm text-muted-foreground mb-1">{tanggalStr}</p>
              <p className="text-lg font-extrabold text-accent mb-3">🌙 Ramadhan Hari ke-{currentDay}</p>

              {/* Progress bar */}
              <div className="space-y-1 mb-3">
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>Hari {currentDay}/30</span>
                  <span>{sisaHari} hari menuju Idul Fitri</span>
                </div>
                <Progress value={progressPct} className="h-2 bg-secondary/50 [&>div]:bg-accent" />
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="border-accent/30 text-accent bg-accent/10">
                  <Moon className="w-3 h-3 mr-1" />
                  {record.puasa.status ? "Puasa ✓" : "Puasa —"}
                </Badge>
                <Badge variant="outline" className="border-accent/30 text-accent bg-accent/10">
                  <Star className="w-3 h-3 mr-1" />
                  Sholat {sholatCount}/5
                </Badge>
                <Badge variant="outline" className="border-accent/30 text-accent bg-accent/10">
                  <BookOpen className="w-3 h-3 mr-1" />
                  Ngaji {record.quran.halaman} hal
                </Badge>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Weekly Consistency */}
        <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.05 }}>
          <Card className="border-border card-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-foreground flex items-center gap-2">
                  <Target className="w-4 h-4 text-accent" /> Konsistensi Mingguan
                </span>
                <span className="text-sm font-bold text-accent">{weeklyPct}%</span>
              </div>
              <Progress value={weeklyPct} className="h-1.5 bg-secondary [&>div]:bg-accent" />
            </CardContent>
          </Card>
        </motion.div>

        {/* Section Puasa */}
        <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
          <Card className="border-border card-shadow">
            <CardContent className="p-5">
              <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
                <Moon className="w-4 h-4 text-accent" /> Status Puasa Hari Ini
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {PUASA_OPTIONS.map((opt) => (
                  <Button
                    key={opt.value}
                    variant={record.puasa.status === opt.value ? "default" : "outline"}
                    className={`h-auto py-3 text-sm ${
                      record.puasa.status === opt.value
                        ? "bg-accent text-accent-foreground hover:bg-accent/90"
                        : "border-border text-foreground hover:bg-secondary"
                    }`}
                    onClick={() => {
                      saveRecord({ ...record, puasa: { ...record.puasa, status: opt.value } });
                    }}
                  >
                    <span className="mr-1">{opt.emoji}</span> {opt.label}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Section Sholat */}
        <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
          <Card className="border-border card-shadow">
            <CardContent className="p-5">
              <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
                <Star className="w-4 h-4 text-accent" /> Sholat Wajib
              </h3>
              <div className="space-y-3">
                {SHOLAT_LIST.map((s) => (
                  <div key={s.key} className="flex items-center justify-between py-2 px-3 rounded-xl bg-secondary/50">
                    <span className="font-medium text-foreground">{s.label}</span>
                    <Switch
                      checked={record.sholat[s.key]}
                      onCheckedChange={(checked) => {
                        saveRecord({ ...record, sholat: { ...record.sholat, [s.key]: checked } });
                      }}
                      className="data-[state=checked]:bg-accent"
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quran Counter */}
        <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}>
          <Card className="border-border card-shadow">
            <CardContent className="p-5">
              <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-accent" /> Halaman Al-Quran
              </h3>
              <div className="flex items-center gap-4">
                <Button variant="outline" size="icon" className="border-border" onClick={() => {
                  if (record.quran.halaman > 0) saveRecord({ ...record, quran: { halaman: record.quran.halaman - 1 } });
                }}>−</Button>
                <span className="text-3xl font-extrabold text-accent min-w-[3ch] text-center">{record.quran.halaman}</span>
                <Button variant="outline" size="icon" className="border-border" onClick={() => {
                  saveRecord({ ...record, quran: { halaman: record.quran.halaman + 1 } });
                }}>+</Button>
                <span className="text-sm text-muted-foreground">halaman</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Motivasi */}
        <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}>
          <Card className="border-accent/20 card-shadow bg-accent/5">
            <CardContent className="p-5">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <p className="text-sm text-foreground/90 italic font-arabic text-base leading-relaxed">
                  "{motivasi}"
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </AppLayout>
  );
};

export default Dashboard;
