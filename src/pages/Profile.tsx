import { ChevronRight, PawPrint, MapPin, Settings, Wallet } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";

const menuItems = [
  { id: "pets", label: "My pets", icon: PawPrint, path: "/pets" },
  { id: "addresses", label: "Addresses", icon: MapPin, path: "/addresses" },
  { id: "settings", label: "Settings", icon: Settings, path: "/settings" },
  { id: "wallet", label: "Wallet", icon: Wallet, path: "/wallet" },
];

export default function Profile() {
  return (
    <AppLayout>
      <div className="px-gutter py-6 space-y-section">
        {/* Profile Header */}
        <div className="flex items-center gap-4">
          <div className="w-18 h-18 rounded-full bg-gradient-to-b from-primary/20 to-primary/10 border-2 border-primary flex items-center justify-center">
            <span className="text-3xl">👤</span>
          </div>
          <div>
            <h1 className="text-xl font-bold">John Doe</h1>
            <p className="text-sm text-muted">john.doe@email.com</p>
          </div>
        </div>

        {/* Menu Items */}
        <div className="divide-y divide-divider border-t border-b border-divider">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className="w-full flex items-center gap-4 py-4 hover:bg-muted/50 transition-colors"
            >
              <item.icon className="w-6 h-6 text-text-muted" />
              <span className="flex-1 text-left font-medium">{item.label}</span>
              <ChevronRight className="w-5 h-5 text-text-inactive" />
            </button>
          ))}
        </div>

        {/* App Info */}
        <div className="text-center text-xs text-muted">
          <p>PetPulse v1.0.0</p>
          <p className="mt-1">Made with ❤️ for pet parents</p>
        </div>
      </div>
    </AppLayout>
  );
}
