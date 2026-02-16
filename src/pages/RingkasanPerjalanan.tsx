import AppLayout from "@/components/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { getRecords, getProfile } from "@/lib/storage";
import { Map, Moon, Star, BookOpen, Trophy, Target } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const RingkasanPerjalanan = () => {
  const records = getRecords();
  const profile = getProfile();

  // Calculate Ramadhan day
  const ramadhanStart = new Date(2026, 1, 18);
  const today = new Date();
  const diffDays = Math.floor((today.getTime() - ramadhanStart.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  const currentDay = Math.max(1, Math.min(30, diffDays));
  const sisaHari = Math.max(0, 30 - currentDay);

  const totalPuasa = records.filter((r) => r.puasa.status === "ramadhan" || r.puasa.status === "sunnah").length;
  const totalHalaman = records.reduce((s, r) => s + r.quran.halaman, 0);
  const totalSholat = records.reduce((s, r) => s + Object.values(r.sholat).filter(Boolean).length, 0);
  const totalPossible = records.length * 5;
  const sholatPct = totalPossible > 0 ? Math.round((totalSholat / totalPossible) * 100) : 0;

  // Weekly consistency (last 7 records)
  const last7 = records.slice(-7);
  const weeklyConsistency = last7.length > 0
    ? Math.round((last7.reduce((s, r) => s + Object.values(r.sholat).filter(Boolean).length, 0) / (last7.length * 5)) * 100)
    : 0;

  return (
    <AppLayout>
      <div className="py-4 space-y-4">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Map className="w-5 h-5 text-accent" /> Ringkasan Perjalanan
        </h2>

        {/* Progress Ring */}
        <Card className="border-border card-shadow">
          <CardContent className="p-6 flex flex-col items-center">
            <div className="relative w-32 h-32 mb-4">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="52" fill="none" stroke="hsl(152,20%,18%)" strokeWidth="10" />
                <circle
                  cx="60" cy="60" r="52" fill="none"
                  stroke="hsl(45,90%,55%)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={`${(currentDay / 30) * 327} 327`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-extrabold text-accent">{currentDay}</span>
                <span className="text-[10px] text-muted-foreground">dari 30</span>
              </div>
            </div>
            <h3 className="text-lg font-bold text-foreground">Perjalanan Ramadhan</h3>
            <p className="text-sm text-muted-foreground">{sisaHari} hari menuju Idul Fitri</p>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="border-border card-shadow">
            <CardContent className="p-4 text-center">
              <Moon className="w-5 h-5 text-accent mx-auto mb-1" />
              <p className="text-xl font-extrabold text-accent">{totalPuasa}</p>
              <p className="text-[10px] text-muted-foreground">Hari Puasa</p>
            </CardContent>
          </Card>
          <Card className="border-border card-shadow">
            <CardContent className="p-4 text-center">
              <BookOpen className="w-5 h-5 text-accent mx-auto mb-1" />
              <p className="text-xl font-extrabold text-accent">{totalHalaman}</p>
              <p className="text-[10px] text-muted-foreground">Halaman Quran</p>
            </CardContent>
          </Card>
        </div>

        {/* Sholat Consistency */}
        <Card className="border-border card-shadow">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-foreground flex items-center gap-2">
                <Star className="w-4 h-4 text-accent" /> Konsistensi Sholat
              </span>
              <span className="text-sm font-bold text-accent">{sholatPct}%</span>
            </div>
            <Progress value={sholatPct} className="h-2 bg-secondary [&>div]:bg-accent" />
          </CardContent>
        </Card>

        {/* Weekly */}
        <Card className="border-border card-shadow">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-foreground flex items-center gap-2">
                <Target className="w-4 h-4 text-accent" /> Konsistensi Mingguan
              </span>
              <span className="text-sm font-bold text-accent">{weeklyConsistency}%</span>
            </div>
            <Progress value={weeklyConsistency} className="h-2 bg-secondary [&>div]:bg-accent" />

            {/* Mini week view */}
            <div className="flex justify-between">
              {last7.map((r, i) => {
                const count = Object.values(r.sholat).filter(Boolean).length;
                return (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      count === 5 ? "bg-green-600 text-white" : count > 0 ? "bg-yellow-600 text-white" : "bg-muted text-muted-foreground"
                    }`}>
                      {count}
                    </div>
                    <span className="text-[8px] text-muted-foreground">
                      {new Date(r.tanggal).toLocaleDateString("id-ID", { weekday: "short" }).slice(0, 2)}
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {profile?.goals && (
          <Card className="border-accent/20 card-shadow bg-accent/5">
            <CardContent className="p-4">
              <h3 className="font-bold text-foreground mb-2 flex items-center gap-2">
                <Trophy className="w-4 h-4 text-accent" /> Target
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-foreground">
                  <span>Halaman Quran</span>
                  <span className="text-accent font-bold">{totalHalaman} / {profile.goals.targetHalaman}</span>
                </div>
                <Progress value={Math.min(100, (totalHalaman / profile.goals.targetHalaman) * 100)} className="h-2 bg-secondary [&>div]:bg-accent" />
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  );
};

export default RingkasanPerjalanan;
