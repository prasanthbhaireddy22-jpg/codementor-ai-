"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Code2, Bug, BookOpen, Clock, Zap, Target } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { name: "Code Reviews", value: "12", icon: Code2, color: "text-blue-500", bg: "bg-blue-500/10" },
  { name: "Bugs Fixed", value: "34", icon: Bug, color: "text-red-500", bg: "bg-red-500/10" },
  { name: "Concepts Learned", value: "8", icon: BookOpen, color: "text-green-500", bg: "bg-green-500/10" },
  { name: "Time Saved", value: "14h", icon: Clock, color: "text-purple-500", bg: "bg-purple-500/10" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, Developer</h1>
        <p className="text-muted-foreground mt-2">Here is your coding activity and AI insights.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="glass-panel border-border/50">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className={`p-4 rounded-xl ${stat.bg}`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.name}</p>
                    <h3 className="text-2xl font-bold">{stat.value}</h3>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card className="glass-panel border-border/50 h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-500" />
                Recent AI Insights
              </CardTitle>
              <CardDescription>Your latest code reviews and bug detections</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-secondary/30 border border-border/50 flex items-start gap-4">
                <Code2 className="w-5 h-5 mt-0.5 text-blue-500" />
                <div>
                  <h4 className="font-medium">React useEffect Optimization</h4>
                  <p className="text-sm text-muted-foreground mt-1">Suggested adding a cleanup function to prevent memory leaks.</p>
                  <span className="text-xs text-muted-foreground mt-2 block">2 hours ago</span>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-secondary/30 border border-border/50 flex items-start gap-4">
                <Bug className="w-5 h-5 mt-0.5 text-red-500" />
                <div>
                  <h4 className="font-medium">Null Reference Exception</h4>
                  <p className="text-sm text-muted-foreground mt-1">Identified potential null pointer in user authentication flow.</p>
                  <span className="text-xs text-muted-foreground mt-2 block">5 hours ago</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Card className="glass-panel border-border/50 h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-green-500" />
                Learning Progress
              </CardTitle>
              <CardDescription>Topics you are currently mastering</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Next.js App Router</span>
                  <span className="text-muted-foreground">75%</span>
                </div>
                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: "75%" }} />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">TypeScript Advanced Types</span>
                  <span className="text-muted-foreground">40%</span>
                </div>
                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: "40%" }} />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">System Design</span>
                  <span className="text-muted-foreground">15%</span>
                </div>
                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: "15%" }} />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
