import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { getRecords, type DailyRecord } from "@/lib/storage";
import { CalendarDays, Moon, Star, BookOpen } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

const KalenderRamadhan = () => {
  const records = getRecords();
  const [selectedRecord, setSelectedRecord] = useState<DailyRecord | null>(null);

  const getDayKey = (day: number) => {
    const start = new Date(2026, 1, 18);
    start.setDate(start.getDate() + day - 1);
    return `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, "0")}-${String(start.getDate()).padStart(2, "0")}`;
  };

  const getColor = (day: number): string => {
    const key = getDayKey(day);
    const rec = records.find((r) => r.tanggal === key);
    if (!rec) return "bg-muted text-muted-foreground";
    const count = Object.values(rec.sholat).filter(Boolean).length;
    if (count === 5) return "bg-green-600 text-white";
    if (count > 0) return "bg-yellow-600 text-white";
    return "bg-muted text-muted-foreground";
  };

  const handleClick = (day: number) => {
    const key = getDayKey(day);
    const rec = records.find((r) => r.tanggal === key);
    if (rec) setSelectedRecord(rec);
  };

  return (
    <AppLayout>
      <div className="py-4 space-y-4">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-accent" /> Kalender Ramadhan
        </h2>

        {/* Legend */}
        <div className="flex gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-green-600 inline-block" /> Lengkap</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-yellow-600 inline-block" /> Sebagian</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-muted inline-block" /> Kosong</span>
        </div>

        {/* Grid */}
        <Card className="border-border card-shadow">
          <CardContent className="p-4">
            <div className="grid grid-cols-6 gap-2">
              {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => (
                <button
                  key={day}
                  onClick={() => handleClick(day)}
                  className={`aspect-square rounded-xl flex items-center justify-center text-sm font-bold transition-transform hover:scale-105 ${getColor(day)}`}
                >
                  {day}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Detail Dialog */}
        <Dialog open={!!selectedRecord} onOpenChange={() => setSelectedRecord(null)}>
          <DialogContent className="bg-card border-border max-w-sm">
            <DialogHeader>
              <DialogTitle className="text-accent">
                {selectedRecord && new Date(selectedRecord.tanggal).toLocaleDateString("id-ID", {
                  weekday: "long", day: "numeric", month: "long",
                })}
              </DialogTitle>
            </DialogHeader>
            {selectedRecord && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Moon className="w-4 h-4 text-accent" />
                  <span className="text-foreground text-sm">
                    Puasa: {selectedRecord.puasa.status || "Belum diisi"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-accent" />
                  <span className="text-foreground text-sm">
                    Sholat: {Object.values(selectedRecord.sholat).filter(Boolean).length}/5
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {Object.entries(selectedRecord.sholat).map(([k, v]) => (
                    <Badge key={k} variant="outline" className={v ? "border-green-500 text-green-400" : "border-border text-muted-foreground"}>
                      {k}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-accent" />
                  <span className="text-foreground text-sm">
                    Quran: {selectedRecord.quran.halaman} halaman
                  </span>
                </div>
                {selectedRecord.catatan && (
                  <p className="text-sm text-muted-foreground italic">"{selectedRecord.catatan}"</p>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
};

export default KalenderRamadhan;
