import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { getProfile, setProfile, clearAllData, type RamadhanProfile } from "@/lib/storage";
import { User, Info, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const Profil = () => {
  const profile = getProfile();
  const [nama, setNama] = useState(profile?.nama || "");
  const [bio, setBio] = useState(profile?.bio || "");
  const [resetInput, setResetInput] = useState("");
  const { toast } = useToast();

  const handleSave = () => {
    const trimmed = nama.trim();
    if (!trimmed) return;
    const updated: RamadhanProfile = {
      ...(profile || { createdAt: new Date().toISOString() }),
      nama: trimmed,
      bio: bio.trim(),
    };
    setProfile(updated);
    toast({ title: "Profil disimpan ✓" });
  };

  const handleReset = () => {
    if (resetInput !== "RESET") return;
    clearAllData();
    window.location.reload();
  };

  const initials = (profile?.nama || "?").slice(0, 2).toUpperCase();

  return (
    <AppLayout>
      <div className="py-4 space-y-4">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <User className="w-5 h-5 text-accent" /> Profil
        </h2>

        {/* Avatar */}
        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center">
            <span className="text-2xl font-bold text-accent">{initials}</span>
          </div>
        </div>

        <Card className="border-border card-shadow">
          <CardContent className="p-5 space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">Nama</label>
              <Input value={nama} onChange={(e) => setNama(e.target.value)} maxLength={50} className="bg-secondary border-border" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">Bio</label>
              <Input value={bio} onChange={(e) => setBio(e.target.value)} maxLength={100} placeholder="Hamba Allah..." className="bg-secondary border-border" />
            </div>
            <Button onClick={handleSave} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              Simpan Profil
            </Button>
          </CardContent>
        </Card>

        {/* About */}
        <Card className="border-border card-shadow">
          <CardContent className="p-5">
            <h3 className="font-bold text-foreground mb-2 flex items-center gap-2">
              <Info className="w-4 h-4 text-accent" /> Tentang Aplikasi
            </h3>
            <p className="text-sm text-muted-foreground">
              <strong className="text-accent">Ramadhan Lantern</strong> v1.0.0
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Rahmat Dev — Mobile Web Developer © 2026
            </p>
          </CardContent>
        </Card>

        {/* Reset */}
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline" className="w-full border-destructive/30 text-destructive hover:bg-destructive/10">
              <Trash2 className="w-4 h-4 mr-2" /> Reset Semua Data
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent className="bg-card border-border max-w-sm">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-foreground">Reset Data?</AlertDialogTitle>
              <AlertDialogDescription>
                Semua data akan dihapus. Ketik <strong>RESET</strong> untuk konfirmasi.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <Input
              value={resetInput}
              onChange={(e) => setResetInput(e.target.value)}
              placeholder='Ketik "RESET"'
              className="bg-secondary border-border"
            />
            <AlertDialogFooter>
              <AlertDialogCancel className="border-border">Batal</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleReset}
                disabled={resetInput !== "RESET"}
                className="bg-destructive text-destructive-foreground"
              >
                Hapus Semua
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AppLayout>
  );
};

export default Profil;
