import { ReactNode, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Flame, LayoutDashboard, History, Plus, Wrench, User, Menu,
  Moon, Sun, Trash2, Info, MessageCircle, BookMarked, CalendarDays,
  BarChart3, Heart, Map,
} from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

interface AppLayoutProps {
  children: ReactNode;
  onFabClick?: () => void;
}

const navItems = [
  { path: "/", icon: LayoutDashboard, label: "Dashboard" },
  { path: "/riwayat", icon: History, label: "Riwayat" },
  { path: "__fab__", icon: Plus, label: "" },
  { path: "/tools", icon: Wrench, label: "Tools" },
  { path: "/profil", icon: User, label: "Profil" },
];

const drawerMenuItems = [
  { path: "/", icon: LayoutDashboard, label: "Dashboard" },
  { path: "/riwayat", icon: History, label: "Riwayat" },
  { path: "/tools", icon: Wrench, label: "Tools" },
  { path: "/profil", icon: User, label: "Profil" },
];

const drawerExtraItems = [
  { path: "/catatan", icon: BookMarked, label: "Catatan Ramadhan" },
  { path: "/kalender", icon: CalendarDays, label: "Kalender Ramadhan" },
  { path: "/statistik", icon: BarChart3, label: "Statistik" },
  { path: "/fase", icon: Heart, label: "Fase Ramadhan" },
  { path: "/ringkasan", icon: Map, label: "Ringkasan Perjalanan" },
  { path: "/about", icon: Info, label: "Tentang Developer" },
];

const AppLayout = ({ children, onFabClick }: AppLayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const handleNavigate = (path: string) => {
    navigate(path);
    setDrawerOpen(false);
  };

  const renderMenuItem = (item: typeof drawerMenuItems[0]) => {
    const isActive = location.pathname === item.path;
    return (
      <button
        key={item.path}
        onClick={() => handleNavigate(item.path)}
        className={`flex items-center gap-3 px-5 py-3 text-sm font-medium transition-colors ${
          isActive ? "text-accent bg-accent/10" : "text-foreground hover:bg-secondary"
        }`}
      >
        <item.icon className="w-4 h-4" />
        {item.label}
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-card/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-lg mx-auto flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-2">
            <Flame className="w-6 h-6 text-accent animate-lantern-glow" />
            <span className="font-extrabold text-lg text-accent">Ramadhan Lantern</span>
          </div>
          <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
            <SheetTrigger asChild>
              <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
                <Menu className="w-5 h-5 text-foreground" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-card border-border w-72 p-0 overflow-y-auto">
              <SheetHeader className="p-5 pb-3">
                <SheetTitle className="text-accent flex items-center gap-2">
                  <Flame className="w-5 h-5" /> Menu
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col">
                {drawerMenuItems.map(renderMenuItem)}
                <Separator className="my-2 bg-border" />
                <p className="px-5 py-2 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Fitur Lainnya</p>
                {drawerExtraItems.map(renderMenuItem)}
                <Separator className="my-2 bg-border" />

                {/* Dark Mode */}
                <div className="flex items-center justify-between px-5 py-3">
                  <div className="flex items-center gap-3 text-sm font-medium text-foreground">
                    {darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                    Mode Gelap
                  </div>
                  <Switch checked={darkMode} onCheckedChange={setDarkMode} className="data-[state=checked]:bg-accent" />
                </div>

                {/* Reset */}
                <button
                  onClick={() => handleNavigate("/profil")}
                  className="flex items-center gap-3 px-5 py-3 text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Reset Data
                </button>

                <Separator className="my-2 bg-border" />

                <a
                  href="https://whatsapp.com/channel/0029VbBjyjlJ93wa6hwSWa0p"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-5 py-3 text-sm font-medium text-accent hover:bg-accent/10 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Join Saluran Developer
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-14 pb-20 max-w-lg mx-auto w-full px-4">
        {children}
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-card/90 backdrop-blur-lg border-t border-border">
        <div className="max-w-lg mx-auto flex items-center justify-around h-16 px-2">
          {navItems.map((item) => {
            if (item.path === "__fab__") {
              return (
                <button
                  key="fab"
                  onClick={onFabClick}
                  className="flex items-center justify-center w-12 h-12 -mt-6 rounded-full bg-accent text-accent-foreground shadow-lg gold-glow hover:scale-105 transition-transform"
                >
                  <Plus className="w-6 h-6" />
                </button>
              );
            }
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-colors ${
                  isActive ? "text-accent" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default AppLayout;
