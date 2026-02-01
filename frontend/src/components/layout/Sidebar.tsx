"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const Sidebar = () => {
  const pathname = usePathname();

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: "dashboard" },
    { name: "Roadmap", href: "/roadmap", icon: "map" },
    { name: "Resume", href: "/resume", icon: "description" },
    { name: "Interview", href: "/interviews", icon: "chat" },
  ];

  return (
    <aside className="w-64 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-background-dark flex flex-col fixed h-full">
      <div className="p-6 flex flex-col h-full">
        <div className="flex items-center gap-3 mb-10">
          <div className="size-10 bg-primary rounded-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined">analytics</span>
          </div>
          <div>
            <h1 className="text-[#111218] dark:text-white text-base font-bold leading-tight">SkillBridge AI</h1>
            <p className="text-muted text-xs font-normal">Career Growth Engine</p>
          </div>
        </div>
        <nav className="flex flex-col gap-2 flex-1">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                pathname === item.href
                  ? "bg-primary/10 text-primary"
                  : "text-muted hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              <span className={`material-symbols-outlined ${pathname === item.href ? "fill-[1]" : ""}`}>
                {item.icon}
              </span>
              <p className={`text-sm ${pathname === item.href ? "font-semibold" : "font-medium"}`}>
                {item.name}
              </p>
            </Link>
          ))}
        </nav>
        <div className="mt-auto border-t border-gray-100 dark:border-gray-800 pt-6">
          <div className="flex items-center gap-3 px-3">
            <div className="size-10 rounded-full bg-gray-200" />
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-bold truncate">User Profile</p>
              <p className="text-xs text-muted truncate">Professional Account</p>
            </div>
            <span className="material-symbols-outlined text-gray-400 text-sm cursor-pointer hover:text-primary">settings</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
