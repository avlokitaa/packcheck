import React from "react";
import { Home, History, ScanLine, Bell, User } from "lucide-react";

export function BottomNav({ activeScreen, onNavigate, unreadCount = 0 }) {
  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "history", label: "History", icon: History },
    { id: "scan", label: "Scan", icon: ScanLine, isCenter: true },
    { id: "alerts", label: "Alerts", icon: Bell, badge: unreadCount },
    { id: "profile", label: "Profile", icon: User }
  ];

  return (
    <div className="bg-white border-t border-stone-200 px-3 pt-1.5 pb-4 flex items-end justify-around relative z-20">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeScreen === item.id;

        if (item.isCenter) {
          return (
            <button
              key={item.id}
              onClick={() => onNavigate("scan")}
              className="flex flex-col items-center -mt-6 group"
            >
              <div className="w-13 h-13 p-3.5 rounded-full bg-[#C8F135] border-2 border-[#141413] shadow-md flex items-center justify-center group-hover:scale-105 transition-transform">
                <Icon className="w-6 h-6 text-[#141413] stroke-[2.2]" />
              </div>
              <span className="text-[10px] font-semibold text-stone-700 mt-1">Scan</span>
            </button>
          );
        }

        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`relative flex flex-col items-center py-1 px-2 ${
              isActive ? "text-[#141413] font-bold" : "text-stone-400 font-medium"
            }`}
          >
            <Icon className="w-5 h-5" />
            {item.badge > 0 && (
              <span className="absolute top-0.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />
            )}
            <span className="text-[10px] mt-1">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}