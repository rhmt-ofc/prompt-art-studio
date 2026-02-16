import AppLayout from "@/components/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Wrench, Clock, Sparkles } from "lucide-react";

const motivasiList = [
  "Sesungguhnya bersama kesulitan ada kemudahan. (QS. Al-Insyirah: 6)",
  "Barang siapa berpuasa Ramadhan karena iman dan mengharap pahala, diampuni dosanya yang telah lalu. (HR. Bukhari)",
  "Sebaik-baik manusia adalah yang paling bermanfaat bagi manusia lain. (HR. Ahmad)",
];

const Tools = () => {
  const motivasi = motivasiList[Math.floor(Math.random() * motivasiList.length)];

  return (
    <AppLayout>
      <div className="py-4 space-y-4">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Wrench className="w-5 h-5 text-accent" /> Tools
        </h2>

        <Card className="border-border card-shadow">
          <CardContent className="p-5">
            <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-accent" /> Jadwal Sholat
            </h3>
            <p className="text-sm text-muted-foreground">
              Jadwal sholat akan tersedia setelah integrasi API Aladhan di fase berikutnya.
            </p>
          </CardContent>
        </Card>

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
      </div>
    </AppLayout>
  );
};

export default Tools;
