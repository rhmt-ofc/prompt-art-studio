import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  getProfile,
  getTodayRecord,
  saveTodayRecord,
  type DailyRecord,
} from "@/lib/storage";
import { BookOpen, Moon, Star, Sparkles } from "lucide-react";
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

  const saveRecord = useCallback((updated: DailyRecord) => {
    setRecord(updated);
    saveTodayRecord(updated);
  }, []);

  const sholatCount = Object.values(record.sholat).filter(Boolean).length;

  const today = new Date();
  const tanggalStr = today.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <AppLayout>
      <div className="py-4 space-y-4">
        {/* Welcome Card */}
        <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.4 }}>
          <Card className="bg-gradient-to-br from-primary to-green-deep border-border card-shadow overflow-hidden">
            <CardContent className="p-5">
              <h2 className="text-xl font-bold text-accent mb-1">
                Assalamu'alaikum, {profile?.nama}! 👋
              </h2>
              <p className="text-sm text-muted-foreground mb-3">{tanggalStr}</p>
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
                      saveRecord({
                        ...record,
                        puasa: { ...record.puasa, status: opt.value },
                      });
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
                  <div
                    key={s.key}
                    className="flex items-center justify-between py-2 px-3 rounded-xl bg-secondary/50"
                  >
                    <span className="font-medium text-foreground">{s.label}</span>
                    <Switch
                      checked={record.sholat[s.key]}
                      onCheckedChange={(checked) => {
                        saveRecord({
                          ...record,
                          sholat: { ...record.sholat, [s.key]: checked },
                        });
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
                <Button
                  variant="outline"
                  size="icon"
                  className="border-border"
                  onClick={() => {
                    if (record.quran.halaman > 0) {
                      saveRecord({ ...record, quran: { halaman: record.quran.halaman - 1 } });
                    }
                  }}
                >
                  −
                </Button>
                <span className="text-3xl font-extrabold text-accent min-w-[3ch] text-center">
                  {record.quran.halaman}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  className="border-border"
                  onClick={() => {
                    saveRecord({ ...record, quran: { halaman: record.quran.halaman + 1 } });
                  }}
                >
                  +
                </Button>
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
