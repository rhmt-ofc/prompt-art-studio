import AppLayout from "@/components/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Info, MessageCircle, Flame } from "lucide-react";
import devPhoto from "@/assets/developer-photo.png";

const About = () => {
  return (
    <AppLayout>
      <div className="py-4 space-y-6">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Info className="w-5 h-5 text-accent" /> Tentang Developer
        </h2>

        {/* Developer Card */}
        <div className="flex flex-col items-center">
          <div className="w-28 h-28 rounded-full border-4 border-accent gold-glow overflow-hidden mb-4">
            <img src={devPhoto} alt="R_hmt ofc" className="w-full h-full object-cover" />
          </div>

          <h3 className="text-2xl font-extrabold text-foreground">R_hmt ofc</h3>
          <p className="text-muted-foreground text-sm mt-1">Mobile Web Developer</p>
          <p className="text-muted-foreground text-xs">Creator of Ramadhan Lantern</p>
          <p className="text-muted-foreground text-xs">v1.0.0 – 2026</p>
        </div>

        {/* Bio */}
        <Card className="border-border card-shadow">
          <CardContent className="p-5">
            <p className="text-sm text-foreground/80 leading-relaxed">
              R_hmt ofc adalah seorang pelajar MA yang memiliki passion di bidang informatika sebagai Mobile Web Developer yang berfokus pada pengembangan aplikasi web ringan, offline-first, dan berorientasi pada pengalaman pengguna minimalis. Ramadhan Lantern dibuat sebagai jurnal ibadah digital untuk membantu konsistensi dan refleksi selama bulan Ramadhan tanpa sistem kompetisi dan tanpa gamifikasi.
            </p>
          </CardContent>
        </Card>

        {/* App Info */}
        <Card className="border-border card-shadow">
          <CardContent className="p-5 text-center space-y-3">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Flame className="w-6 h-6 text-accent animate-lantern-glow" />
              <span className="text-xl font-bold text-accent">Ramadhan Lantern</span>
            </div>
            <p className="text-sm text-muted-foreground">Catatan Ibadah Harian Ramadhan</p>
            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <span className="px-2 py-1 rounded-full bg-secondary text-secondary-foreground font-medium">v1.0.0</span>
              <span>© 2026</span>
            </div>
          </CardContent>
        </Card>

        {/* Join Channel */}
        <a
          href="https://whatsapp.com/channel/0029VbBjyjlJ93wa6hwSWa0p"
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          <Button className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 font-bold text-base rounded-xl gold-glow">
            <MessageCircle className="w-5 h-5 mr-2" />
            Join WhatsApp Channel
          </Button>
        </a>
      </div>
    </AppLayout>
  );
};

export default About;
