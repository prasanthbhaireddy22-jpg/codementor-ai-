"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Lightbulb, Send, Loader2, Code, ChevronRight } from "lucide-react";
import { auth } from "@/lib/firebase/config";

export default function ProjectIdeasPage() {
  const [language, setLanguage] = useState("");
  const [level, setLevel] = useState("");
  const [domain, setDomain] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any>(null);

  const generateIdeas = async () => {
    setLoading(true);
    setResults(null);

    try {
      const token = await auth.currentUser?.getIdToken();

      const res = await fetch("/api/ai/ideas", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ language, level, domain })
      });

      const data = await res.json();
      setResults(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Project Ideas</h1>
        <p className="text-muted-foreground mt-2">
          Generate tailored project ideas to practice your skills.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Card className="glass-panel border-border/50">
            <CardHeader>
              <CardTitle className="text-lg">Preferences</CardTitle>
              <CardDescription>Tell us what you want to build</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Programming Language</label>
                <Input
                  placeholder="e.g. Python, TypeScript"
                  className="bg-secondary/50"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Skill Level</label>
                <Input
                  placeholder="e.g. Beginner, Intermediate"
                  className="bg-secondary/50"
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Domain</label>
                <Input
                  placeholder="e.g. Web3, AI, E-commerce"
                  className="bg-secondary/50"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                />
              </div>

              <Button
                className="w-full gap-2 mt-2"
                onClick={generateIdeas}
                disabled={loading || !language || !level || !domain}
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                {loading ? "Generating..." : "Generate Ideas"}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="glass-panel border-border/50 h-full min-h-[400px] flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg">Generated Ideas</CardTitle>
              <CardDescription>Your custom project suggestions</CardDescription>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col border-t border-border/10 overflow-y-auto pt-6">
              {!loading && !results && (
                <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 py-12">
                  <Lightbulb className="w-6 h-6 text-yellow-500" />
                  <p className="text-muted-foreground">
                    Fill out the preferences to generate ideas.
                  </p>
                </div>
              )}

              {loading && (
                <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-yellow-500" />
                  <p className="text-muted-foreground animate-pulse">
                    Brainstorming projects...
                  </p>
                </div>
              )}

              {results && (
                <div className="space-y-6">
                  {results.ideas?.map((idea: any, i: number) => (
                    <div
                      key={i}
                      className="p-6 rounded-xl border border-border/50 bg-background/50 space-y-4 hover:border-primary/50 transition-colors"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-xl font-bold">{idea.title}</h3>
                          <span className="inline-block mt-2 px-2 py-1 bg-secondary rounded text-xs uppercase">
                            {idea.difficulty}
                          </span>
                        </div>
                      </div>

                      <p className="text-muted-foreground text-sm">
                        {idea.description}
                      </p>

                      <div>
                        <h4 className="text-sm font-semibold mb-2">
                          Key Features:
                        </h4>
                        <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                          {idea.features?.map((f: string, j: number) => (
                            <li key={j}>{f}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex gap-2 flex-wrap pt-2 border-t border-border/30">
                        {idea.techStack?.map((tech: string, j: number) => (
                          <span
                            key={j}
                            className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}