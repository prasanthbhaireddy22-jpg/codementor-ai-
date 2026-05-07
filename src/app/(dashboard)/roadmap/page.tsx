"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Map, Rocket, Loader2, CheckCircle2 } from "lucide-react";
import { auth } from "@/lib/firebase/config";

export default function LearningRoadmapPage() {
  const [topic, setTopic] = useState("");
  const [knowledge, setKnowledge] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const generateRoadmap = async () => {
    setLoading(true);
    setResult(null);

    try {
      const token = await auth.currentUser?.getIdToken();

      const res = await fetch("/api/ai/roadmap", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ topic, knowledge })
      });

      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Learning Roadmap</h1>
        <p className="text-muted-foreground mt-2">
          Get a step-by-step guide to master any technology.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Card className="glass-panel border-border/50">
            <CardHeader>
              <CardTitle className="text-lg">Topic Selection</CardTitle>
              <CardDescription>What do you want to learn?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Technology / Topic</label>
                <Input
                  placeholder="e.g. Next.js App Router"
                  className="bg-secondary/50"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Current Knowledge</label>
                <Input
                  placeholder="e.g. Know React basics"
                  className="bg-secondary/50"
                  value={knowledge}
                  onChange={(e) => setKnowledge(e.target.value)}
                />
              </div>

              <Button
                className="w-full gap-2 mt-2 bg-purple-600 hover:bg-purple-700 text-white"
                onClick={generateRoadmap}
                disabled={loading || !topic || !knowledge}
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Rocket className="w-4 h-4" />
                )}
                {loading ? "Generating..." : "Generate Roadmap"}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="glass-panel border-border/50 h-full min-h-[400px] flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg">Your Roadmap</CardTitle>
              <CardDescription>
                Structured path from beginner to expert
              </CardDescription>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col border-t border-border/10 overflow-y-auto pt-6">
              {!loading && !result && (
                <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 py-12">
                  <Map className="w-6 h-6 text-purple-500" />
                  <p className="text-muted-foreground">
                    Your custom learning path will appear here.
                  </p>
                </div>
              )}

              {loading && (
                <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
                  <p className="text-muted-foreground animate-pulse">
                    Charting your path...
                  </p>
                </div>
              )}

              {result && (
                <div className="space-y-8">
                  <div className="text-center space-y-2">
                    <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-blue-500">
                      {result.title}
                    </h2>
                    <span className="inline-block px-3 py-1 bg-secondary rounded-full text-sm">
                      Estimated time: {result.estimatedTime}
                    </span>
                  </div>

                  <div className="space-y-6">
                    {result.phases?.map((phase: any, i: number) => (
                      <div
                        key={i}
                        className="p-4 rounded-xl border border-border/50 bg-background/80"
                      >
                        <h3 className="font-bold text-lg text-purple-400">
                          {phase.phase}
                        </h3>

                        <p className="text-sm text-muted-foreground mt-1 mb-3">
                          {phase.description}
                        </p>

                        <ul className="space-y-2">
                          {phase.topics?.map((t: string, j: number) => (
                            <li key={j} className="text-sm flex items-start gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5" />
                              <span>{t}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}