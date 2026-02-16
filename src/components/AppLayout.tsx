import { ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Flame, LayoutDashboard, History, Plus, Wrench, User } from "lucide-react";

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

const AppLayout = ({ children, onFabClick }: AppLayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-card/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-lg mx-auto flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-2">
            <Flame className="w-6 h-6 text-accent animate-lantern-glow" />
            <span className="font-extrabold text-lg text-accent">Ramadhan Lantern</span>
          </div>
          <span className="text-xs text-muted-foreground">🌙</span>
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
                  isActive
                    ? "text-accent"
                    : "text-muted-foreground hover:text-foreground"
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
