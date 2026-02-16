import AppLayout from "@/components/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Shield, Flame, BookOpen, Star } from "lucide-react";

const phases = [
  {
    title: "Rahmat",
    days: "Hari 1–10",
    icon: Heart,
    description: "Sepuluh hari pertama Ramadhan adalah hari-hari penuh rahmat Allah. Perbanyak doa dan ibadah untuk meraih kasih sayang-Nya.",
    color: "text-pink-400",
    bgColor: "bg-pink-400/10",
  },
  {
    title: "Maghfirah",
    days: "Hari 11–20",
    icon: Shield,
    description: "Sepuluh hari kedua adalah waktu ampunan. Perbanyak istighfar dan taubat kepada Allah atas segala dosa yang telah lalu.",
    color: "text-blue-400",
    bgColor: "bg-blue-400/10",
  },
  {
    title: "Pembebasan dari Api Neraka",
    days: "Hari 21–30",
    icon: Flame,
    description: "Sepuluh hari terakhir adalah pembebasan dari api neraka. Tingkatkan ibadah, cari Lailatul Qadr di malam-malam ganjil.",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
];

const specialDays = [
  { day: 17, title: "Nuzulul Qur'an", icon: BookOpen, desc: "Hari turunnya Al-Qur'an pertama kali kepada Nabi Muhammad SAW." },
  { day: 21, title: "Malam Ganjil", icon: Star, desc: "Malam yang mungkin menjadi Lailatul Qadr." },
  { day: 23, title: "Malam Ganjil", icon: Star, desc: "Malam yang mungkin menjadi Lailatul Qadr." },
  { day: 25, title: "Malam Ganjil", icon: Star, desc: "Malam yang mungkin menjadi Lailatul Qadr." },
  { day: 27, title: "Malam Ganjil", icon: Star, desc: "Paling utama sebagai Lailatul Qadr menurut mayoritas ulama." },
  { day: 29, title: "Malam Ganjil", icon: Star, desc: "Malam yang mungkin menjadi Lailatul Qadr." },
];

const FaseRamadhan = () => {
  return (
    <AppLayout>
      <div className="py-4 space-y-4">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Flame className="w-5 h-5 text-accent" /> Fase Ramadhan
        </h2>

        {phases.map((phase) => (
          <Card key={phase.title} className="border-border card-shadow">
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-10 h-10 rounded-full ${phase.bgColor} flex items-center justify-center`}>
                  <phase.icon className={`w-5 h-5 ${phase.color}`} />
                </div>
                <div>
                  <h3 className={`font-bold text-lg ${phase.color}`}>{phase.title}</h3>
                  <p className="text-xs text-muted-foreground">{phase.days}</p>
                </div>
              </div>
              <p className="text-sm text-foreground/80 leading-relaxed">{phase.description}</p>
            </CardContent>
          </Card>
        ))}

        <h3 className="text-lg font-bold text-foreground mt-6 flex items-center gap-2">
          <Star className="w-4 h-4 text-accent" /> Hari-Hari Istimewa
        </h3>

        <div className="space-y-2">
          {specialDays.map((sd) => (
            <Card key={sd.day} className="border-border card-shadow">
              <CardContent className="p-4 flex items-start gap-3">
                <Badge className="bg-accent/10 text-accent border-accent/30 shrink-0" variant="outline">
                  Hari {sd.day}
                </Badge>
                <div>
                  <h4 className="font-bold text-foreground text-sm">{sd.title}</h4>
                  <p className="text-xs text-muted-foreground">{sd.desc}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};

export default FaseRamadhan;
