import { Home, FileText, ShoppingBag, BookOpen, User } from "lucide-react";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "home", label: "Home", icon: Home, path: "/" },
  { id: "records", label: "Records", icon: FileText, path: "/records" },
  { id: "shop", label: "Shop", icon: ShoppingBag, path: "/shop" },
  { id: "learn", label: "Learn", icon: BookOpen, path: "/learn" },
  { id: "profile", label: "Profile", icon: User, path: "/profile" },
];

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-surface border-t border-divider backdrop-blur-sm z-50">
      <div className="h-full flex items-center justify-around max-w-md mx-auto px-2">
        {tabs.map((tab) => (
          <NavLink
            key={tab.id}
            to={tab.path}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center justify-center gap-1 min-w-[44px] min-h-[44px] relative transition-colors",
                isActive ? "text-primary" : "text-inactive"
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <div className="absolute -top-1 w-[18px] h-[6px] rounded-pill bg-gradient-to-b from-primary to-primary/80" />
                )}
                <tab.icon className="w-6 h-6 stroke-[2px]" />
                <span className="text-[10px] font-medium">{tab.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
