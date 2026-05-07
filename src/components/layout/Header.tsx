"use client";

import { Bell, Search, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="h-16 border-b border-border bg-background/50 backdrop-blur-xl sticky top-0 z-30 flex items-center justify-between px-6">
      <div className="w-96 flex items-center relative">
        <Search className="w-4 h-4 text-muted-foreground absolute left-3" />
        <Input 
          placeholder="Search documentation, projects..." 
          className="pl-9 bg-secondary/50 border-none focus-visible:ring-1"
        />
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground rounded-full">
          <Bell className="w-5 h-5" />
        </Button>
        <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center cursor-pointer">
          <User className="w-4 h-4 text-primary" />
        </div>
      </div>
    </header>
  );
}
