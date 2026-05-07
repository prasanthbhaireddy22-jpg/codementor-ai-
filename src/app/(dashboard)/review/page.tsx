"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Code2, Play, Loader2, AlertTriangle, Info } from "lucide-react";
import { CodeEditor } from "@/components/editor/CodeEditor";
import { auth } from "@/lib/firebase/config";

export default function CodeReviewPage() {
  const [code, setCode] = useState(
    "// Paste your code here\nfunction example() {\n  console.log('Hello world');\n}"
  );
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<any>(null);

  const analyzeCode = async () => {
    setLoading(true);
    setFeedback(null);

    try {
      const token = await auth.currentUser?.getIdToken();

      const res = await fetch("/api/ai/review", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ code })
      });

      const data = await res.json();
      setFeedback(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Code Review</h1>
        <p className="text-muted-foreground mt-2">
          Paste your code below to get AI-powered optimizations and best practices.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[600px]">
        {/* LEFT PANEL */}
        <Card className="glass-panel border-border/50 flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Code2 className="w-5 h-5 text-primary" />
              Source Code
            </CardTitle>
            <CardDescription>Enter the code you want to review</CardDescription>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col gap-4">
            <div className="flex-1 rounded-md overflow-hidden">
              <CodeEditor value={code} onChange={(v) => setCode(v || "")} />
            </div>

            <Button
              className="w-full gap-2"
              onClick={analyzeCode}
              disabled={loading || !code}
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Play className="w-4 h-4" />
              )}
              {loading ? "Analyzing..." : "Analyze Code"}
            </Button>
          </CardContent>
        </Card>

        {/* RIGHT PANEL */}
        <Card className="glass-panel border-border/50 flex flex-col">
          <CardHeader>
            <CardTitle className="text-lg">AI Feedback</CardTitle>
            <CardDescription>Review suggestions will appear here</CardDescription>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col border-t border-border/10 overflow-y-auto pt-6">
            {!loading && !feedback && (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-secondary/50 flex items-center justify-center">
                  <Code2 className="w-6 h-6 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground">
                  Run analysis to see feedback
                </p>
              </div>
            )}

            {loading && (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                <p className="text-muted-foreground animate-pulse">
                  AI is reviewing your code...
                </p>
              </div>
            )}

            {feedback && (
              <div className="space-y-6">
                {/* SCORE */}
                <div className="flex items-center gap-4 bg-secondary/30 p-4 rounded-lg border border-border/50">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50 text-primary font-bold text-xl">
                    {feedback.score}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Code Score</h3>
                    <p className="text-sm text-muted-foreground">
                      {feedback.summary}
                    </p>
                  </div>
                </div>

                {/* SUGGESTIONS */}
                <div className="space-y-4">
                  <h4 className="font-medium text-lg">Suggestions</h4>

                  {feedback.suggestions?.map((s: any, i: number) => (
                    <div
                      key={i}
                      className="p-4 rounded-lg border border-border/50 bg-background/50 space-y-2"
                    >
                      <div className="flex items-center gap-2">
                        {s.type === "optimization" && (
                          <AlertTriangle className="w-4 h-4 text-yellow-500" />
                        )}
                        {s.type === "style" && (
                          <Info className="w-4 h-4 text-blue-500" />
                        )}
                        {s.type === "security" && (
                          <AlertTriangle className="w-4 h-4 text-red-500" />
                        )}

                        <span className="font-semibold">{s.title}</span>

                        <span className="text-xs px-2 py-1 bg-secondary rounded-full ml-auto text-muted-foreground">
                          Line {s.line}
                        </span>
                      </div>

                      <p className="text-sm text-muted-foreground">
                        {s.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}