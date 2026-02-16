import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { setProfile, type RamadhanProfile } from "@/lib/storage";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Flame } from "lucide-react";

interface OnboardingProps {
  onComplete: () => void;
}

const Onboarding = ({ onComplete }: OnboardingProps) => {
  const [nama, setNama] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    const trimmed = nama.trim();
    if (!trimmed) {
      setError("Masukkan nama kamu");
      return;
    }
    if (trimmed.length > 50) {
      setError("Nama maksimal 50 karakter");
      return;
    }
    const profile: RamadhanProfile = {
      nama: trimmed,
      createdAt: new Date().toISOString(),
      goals: { targetHalaman: 20, targetTarawih: 20 },
    };
    setProfile(profile);
    onComplete();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-background"
      >
        <div className="w-full max-w-sm px-6">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent/10 mb-6 animate-lantern-glow">
              <Flame className="w-10 h-10 text-accent" />
            </div>
            <h1 className="text-3xl font-extrabold text-accent mb-2">
              Ramadhan Lantern
            </h1>
            <p className="text-muted-foreground text-sm font-arabic text-lg">
              بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
            </p>
            <p className="text-muted-foreground text-sm mt-1">
              Catatan ibadah harian Ramadhan kamu
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="space-y-4"
          >
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Siapa nama kamu?
              </label>
              <Input
                value={nama}
                onChange={(e) => {
                  setNama(e.target.value);
                  setError("");
                }}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                placeholder="Masukkan nama..."
                className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-12 text-base"
                maxLength={50}
                autoFocus
              />
              {error && (
                <p className="text-destructive text-xs mt-1">{error}</p>
              )}
            </div>

            <Button
              onClick={handleSubmit}
              className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 font-bold text-base rounded-xl gold-glow"
            >
              Mulai Ramadhan 🌙
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Onboarding;
