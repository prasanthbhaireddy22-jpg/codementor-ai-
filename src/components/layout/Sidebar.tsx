"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Code2,
  LayoutDashboard,
  Bug,
  BookOpen,
  Lightbulb,
  Map,
  Settings,
  LogOut,
} from "lucide-react";
import { motion } from "framer-motion";

const sidebarLinks = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Code Review", href: "/review", icon: Code2 },
  { name: "Bug Detection", href: "/detect-bugs", icon: Bug },
  { name: "Code Explanation", href: "/explain", icon: BookOpen },
  { name: "Project Ideas", href: "/ideas", icon: Lightbulb },
  { name: "Learning Roadmap", href: "/roadmap", icon: Map },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-screen hidden md:flex flex-col bg-background/50 backdrop-blur-xl border-r border-border fixed left-0 top-0 z-40">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Code2 className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-xl tracking-tight">CodeMentor AI</span>
        </Link>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {sidebarLinks.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;

          return (
            <Link key={link.href} href={link.href}>
              <div
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative",
                  isActive
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 bg-primary rounded-lg -z-10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <Icon className={cn("w-5 h-5", isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground")} />
                <span className="font-medium text-sm">{link.name}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border/50">
        <div className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-lg cursor-pointer transition-colors">
          <Settings className="w-5 h-5" />
          <span className="font-medium text-sm">Settings</span>
        </div>
        <div className="flex items-center gap-3 px-3 py-2 mt-1 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg cursor-pointer transition-colors">
          <LogOut className="w-5 h-5" />
          <span className="font-medium text-sm">Logout</span>
        </div>
      </div>
    </aside>
  );
}
