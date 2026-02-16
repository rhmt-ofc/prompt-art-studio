import AppLayout from "@/components/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { getRecords } from "@/lib/storage";
import { BarChart3, TrendingUp, PieChart as PieIcon, Award } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer,
} from "recharts";

const COLORS = ["hsl(45,90%,55%)", "hsl(200,70%,50%)", "hsl(40,80%,60%)", "hsl(0,60%,50%)"];

const Statistik = () => {
  const records = getRecords();

  // Bar chart: sholat per day (mapped to Ramadhan day 1-30)
  const sholatData = Array.from({ length: 30 }, (_, i) => {
    const start = new Date(2026, 1, 18);
    start.setDate(start.getDate() + i);
    const key = `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, "0")}-${String(start.getDate()).padStart(2, "0")}`;
    const rec = records.find((r) => r.tanggal === key);
    const count = rec ? Object.values(rec.sholat).filter(Boolean).length : 0;
    return { day: i + 1, sholat: count };
  });

  // Line chart: quran pages per day
  const quranData = sholatData.map((d) => {
    const start = new Date(2026, 1, 18);
    start.setDate(start.getDate() + d.day - 1);
    const key = `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, "0")}-${String(start.getDate()).padStart(2, "0")}`;
    const rec = records.find((r) => r.tanggal === key);
    return { day: d.day, halaman: rec?.quran.halaman || 0 };
  });

  // Pie chart: fasting status
  const puasaCounts = { ramadhan: 0, sunnah: 0, tidak_uzur: 0, tidak_lainnya: 0 };
  records.forEach((r) => {
    if (r.puasa.status && r.puasa.status in puasaCounts) {
      puasaCounts[r.puasa.status as keyof typeof puasaCounts]++;
    }
  });
  const pieData = [
    { name: "Ramadhan", value: puasaCounts.ramadhan },
    { name: "Sunnah", value: puasaCounts.sunnah },
    { name: "Tidak (Uzur)", value: puasaCounts.tidak_uzur },
    { name: "Tidak (Lainnya)", value: puasaCounts.tidak_lainnya },
  ].filter((d) => d.value > 0);

  // Summary stats
  const totalPuasa = puasaCounts.ramadhan + puasaCounts.sunnah;
  const totalHalaman = records.reduce((sum, r) => sum + r.quran.halaman, 0);
  const avgSholat = records.length > 0
    ? (records.reduce((sum, r) => sum + Object.values(r.sholat).filter(Boolean).length, 0) / records.length).toFixed(1)
    : "0";
  const fullSholatDays = records.filter((r) => Object.values(r.sholat).filter(Boolean).length === 5).length;
  const fullSholatPct = records.length > 0 ? Math.round((fullSholatDays / records.length) * 100) : 0;

  // Most productive day
  const bestDay = records.reduce(
    (best, r) => {
      const score = Object.values(r.sholat).filter(Boolean).length + r.quran.halaman + (r.puasa.status === "ramadhan" ? 2 : 0);
      return score > best.score ? { date: r.tanggal, score } : best;
    },
    { date: "-", score: 0 }
  );

  return (
    <AppLayout>
      <div className="py-4 space-y-4">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-accent" /> Statistik
        </h2>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Total Puasa", value: `${totalPuasa} hari` },
            { label: "Total Ngaji", value: `${totalHalaman} hal` },
            { label: "Rata-rata Sholat", value: `${avgSholat}/5` },
            { label: "Sholat Lengkap", value: `${fullSholatPct}%` },
          ].map((s) => (
            <Card key={s.label} className="border-border card-shadow">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-extrabold text-accent">{s.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {bestDay.date !== "-" && (
          <Card className="border-accent/20 card-shadow bg-accent/5">
            <CardContent className="p-4 flex items-center gap-3">
              <Award className="w-6 h-6 text-accent" />
              <div>
                <p className="font-bold text-foreground text-sm">Hari Paling Produktif</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(bestDay.date).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" })}
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Bar Chart: Sholat */}
        <Card className="border-border card-shadow">
          <CardContent className="p-4">
            <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-accent" /> Sholat Harian
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={sholatData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(152,20%,18%)" />
                <XAxis dataKey="day" tick={{ fill: "hsl(150,10%,55%)", fontSize: 10 }} />
                <YAxis domain={[0, 5]} tick={{ fill: "hsl(150,10%,55%)", fontSize: 10 }} />
                <Tooltip contentStyle={{ background: "hsl(152,28%,12%)", border: "1px solid hsl(152,20%,18%)", color: "hsl(45,20%,92%)" }} />
                <Bar dataKey="sholat" fill="hsl(45,90%,55%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Line Chart: Quran */}
        <Card className="border-border card-shadow">
          <CardContent className="p-4">
            <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-accent" /> Tren Ngaji
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={quranData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(152,20%,18%)" />
                <XAxis dataKey="day" tick={{ fill: "hsl(150,10%,55%)", fontSize: 10 }} />
                <YAxis tick={{ fill: "hsl(150,10%,55%)", fontSize: 10 }} />
                <Tooltip contentStyle={{ background: "hsl(152,28%,12%)", border: "1px solid hsl(152,20%,18%)", color: "hsl(45,20%,92%)" }} />
                <Line type="monotone" dataKey="halaman" stroke="hsl(45,90%,55%)" strokeWidth={2} dot={{ fill: "hsl(45,90%,55%)" }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Pie Chart: Puasa */}
        {pieData.length > 0 && (
          <Card className="border-border card-shadow">
            <CardContent className="p-4">
              <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
                <PieIcon className="w-4 h-4 text-accent" /> Status Puasa
              </h3>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "hsl(152,28%,12%)", border: "1px solid hsl(152,20%,18%)", color: "hsl(45,20%,92%)" }} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  );
};

export default Statistik;
