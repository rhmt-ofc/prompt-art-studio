import AppLayout from "@/components/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getRecords } from "@/lib/storage";
import { History, Moon, Star, BookOpen } from "lucide-react";

const Riwayat = () => {
  const records = getRecords().sort((a, b) => b.tanggal.localeCompare(a.tanggal));

  return (
    <AppLayout>
      <div className="py-4 space-y-4">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <History className="w-5 h-5 text-accent" /> Riwayat Ibadah
        </h2>

        {records.length === 0 ? (
          <Card className="border-border card-shadow">
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground">Belum ada catatan ibadah</p>
            </CardContent>
          </Card>
        ) : (
          records.map((r) => {
            const sholatCount = Object.values(r.sholat).filter(Boolean).length;
            const d = new Date(r.tanggal);
            const dateStr = d.toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short" });

            return (
              <Card key={r.tanggal} className="border-border card-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-foreground">{dateStr}</span>
                    {r.puasa.status && (
                      <Badge className="bg-accent/10 text-accent border-accent/30" variant="outline">
                        <Moon className="w-3 h-3 mr-1" />
                        {r.puasa.status === "ramadhan" ? "Puasa" : r.puasa.status}
                      </Badge>
                    )}
                  </div>
                  <div className="flex gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><Star className="w-3 h-3" /> {sholatCount}/5</span>
                    <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" /> {r.quran.halaman} hal</span>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </AppLayout>
  );
};

export default Riwayat;
