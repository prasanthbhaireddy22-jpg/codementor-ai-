"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Code2,
  Bug,
  BookOpen,
  Lightbulb,
  ArrowRight
} from "lucide-react";
import { motion } from "framer-motion";

// Safe icon (no dependency risk)
function SparklesIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  );
}

const features = [
  {
    title: "AI Code Review",
    description:
      "Get instant feedback on your code quality, performance, and best practices.",
    icon: Code2
  },
  {
    title: "Bug Detection",
    description:
      "Find and fix logic errors and syntax issues before they hit production.",
    icon: Bug
  },
  {
    title: "Code Explanation",
    description:
      "Understand complex codebases with simple, human-readable explanations.",
    icon: BookOpen
  },
  {
    title: "Project Ideas",
    description:
      "Generate tailored project ideas to practice and improve your skills.",
    icon: Lightbulb
  }
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/20 blur-[120px]" />

      {/* Header */}
      <header className="container mx-auto px-6 h-20 flex items-center justify-between border-b border-border/40">
        <div className="flex items-center gap-2">
          <Code2 className="w-6 h-6 text-primary" />
          <span className="font-bold text-xl">CodeMentor AI</span>
        </div>

        <div className="flex gap-4">
          <Link href="/login">
            <Button variant="ghost">Sign In</Button>
          </Link>
          <Link href="/signup">
            <Button>Get Started</Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <main className="relative z-10">
        <section className="container mx-auto px-6 pt-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
              <SparklesIcon className="w-4 h-4" />
              AI Powered Coding Assistant
            </div>

            <h1 className="text-5xl md:text-7xl font-bold">
              Code Smarter with AI
            </h1>

            <p className="text-muted-foreground text-lg">
              Improve your coding skills with AI-powered reviews, bug detection, and explanations.
            </p>

            <Link href="/signup">
              <Button size="lg" className="mt-4">
                Start Free <ArrowRight />
              </Button>
            </Link>
          </motion.div>
        </section>

        {/* Features */}
        <section className="container mx-auto px-6 py-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-6 border rounded-xl bg-background/50"
              >
                <f.icon className="w-6 h-6 mb-3 text-primary" />
                <h3 className="font-semibold">{f.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {f.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}