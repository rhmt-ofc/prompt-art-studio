import { useState, useEffect, useCallback } from "react";
import AppLayout from "@/components/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { getRecords, setRecords, type DailyRecord } from "@/lib/storage";
import { BookMarked, ChevronLeft, ChevronRight, Save } from "lucide-react";

const CatatanRamadhan = () => {
  const [selectedDay, setSelectedDay] = useState(1);
  const [catatan, setCatatan] = useState("");
  const [saved, setSaved] = useState(true);

  // Map day 1-30 to a date key (Ramadhan 2026 starts ~Feb 18)
  const getDayKey = (day: number) => {
    const start = new Date(2026, 1, 18); // Feb 18, 2026
    start.setDate(start.getDate() + day - 1);
    return `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, "0")}-${String(start.getDate()).padStart(2, "0")}`;
  };

  useEffect(() => {
    const key = getDayKey(selectedDay);
    const records = getRecords();
    const rec = records.find((r) => r.tanggal === key);
    setCatatan(rec?.catatan || "");
    setSaved(true);
  }, [selectedDay]);

  const handleSave = useCallback(() => {
    const key = getDayKey(selectedDay);
    const records = getRecords();
    const idx = records.findIndex((r) => r.tanggal === key);
    if (idx >= 0) {
      records[idx] = { ...records[idx], catatan };
    } else {
      records.push({
        tanggal: key,
        puasa: { status: null },
        sholat: { subuh: false, dzuhur: false, ashar: false, maghrib: false, isya: false },
        quran: { halaman: 0 },
        catatan,
      });
    }
    setRecords(records);
    setSaved(true);
  }, [selectedDay, catatan]);

  // Auto-save after 2s of inactivity
  useEffect(() => {
    if (saved) return;
    const t = setTimeout(handleSave, 2000);
    return () => clearTimeout(t);
  }, [catatan, saved, handleSave]);

  return (
    <AppLayout>
      <div className="py-4 space-y-4">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <BookMarked className="w-5 h-5 text-accent" /> Catatan Ramadhan
        </h2>

        {/* Day Navigation */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            size="icon"
            className="border-border"
            disabled={selectedDay <= 1}
            onClick={() => setSelectedDay((d) => d - 1)}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <span className="text-lg font-bold text-accent">Hari ke-{selectedDay}</span>
          <Button
            variant="outline"
            size="icon"
            className="border-border"
            disabled={selectedDay >= 30}
            onClick={() => setSelectedDay((d) => d + 1)}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Day chips */}
        <div className="flex flex-wrap gap-1.5">
          {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`w-8 h-8 rounded-full text-xs font-bold transition-colors ${
                selectedDay === day
                  ? "bg-accent text-accent-foreground"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80"
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        <Card className="border-border card-shadow">
          <CardContent className="p-4">
            <Textarea
              value={catatan}
              onChange={(e) => {
                setCatatan(e.target.value);
                setSaved(false);
              }}
              placeholder="Tulis refleksi ibadah hari ini..."
              className="min-h-[300px] bg-secondary border-border text-foreground resize-none"
            />
            <div className="flex items-center justify-between mt-3">
              <span className="text-xs text-muted-foreground">
                {saved ? "✓ Tersimpan" : "● Belum disimpan"}
              </span>
              <Button
                size="sm"
                onClick={handleSave}
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <Save className="w-3 h-3 mr-1" /> Simpan
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default CatatanRamadhan;
