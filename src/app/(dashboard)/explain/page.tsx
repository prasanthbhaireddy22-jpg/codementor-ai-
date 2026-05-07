"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Sparkles, Loader2, ArrowRight } from "lucide-react";
import { CodeEditor } from "@/components/editor/CodeEditor";
import { auth } from "@/lib/firebase/config";

export default function CodeExplanationPage() {
  const [code, setCode] = useState(
    "// Paste complex code here\nfunction login(email, password) {\n  const user = db.users.find({ email });\n  if (!user) throw new Error('Invalid Credentials');\n  const isValid = hash(password) === user.hash;\n  return isValid ? generateToken() : null;\n}"
  );

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const explainCode = async () => {
    setLoading(true);
    setResult(null);

    try {
      const token = await auth.currentUser?.getIdToken();

      const res = await fetch("/api/ai/explain", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ code })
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
        <h1 className="text-3xl font-bold tracking-tight">Code Explanation</h1>
        <p className="text-muted-foreground mt-2">
          Get complex code broken down into simple, beginner-friendly language.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[600px]">
        {/* LEFT */}
        <Card className="glass-panel border-border/50 flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <BookOpen className="w-5 h-5 text-green-500" />
              Confusing Code
            </CardTitle>
            <CardDescription>Paste code you don't understand</CardDescription>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col gap-4">
            <div className="flex-1 rounded-md overflow-hidden">
              <CodeEditor value={code} onChange={(v) => setCode(v || "")} />
            </div>

            <Button
              className="w-full gap-2 bg-green-600 hover:bg-green-700 text-white"
              onClick={explainCode}
              disabled={loading || !code}
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              {loading ? "Analyzing..." : "Explain Code"}
            </Button>
          </CardContent>
        </Card>

        {/* RIGHT */}
        <Card className="glass-panel border-border/50 flex flex-col">
          <CardHeader>
            <CardTitle className="text-lg">Explanation</CardTitle>
            <CardDescription>Line-by-line breakdown will appear here</CardDescription>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col border-t border-border/10 overflow-y-auto pt-6">
            {!loading && !result && (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-secondary/50 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground">Ask AI to explain your code.</p>
              </div>
            )}

            {loading && (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3">
                <Loader2 className="w-8 h-8 animate-spin text-green-500" />
                <p className="text-muted-foreground animate-pulse">
                  Generating explanation...
                </p>
              </div>
            )}

            {result && (
              <div className="space-y-6">
                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <h3 className="font-semibold text-green-500 mb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" /> High-Level Summary
                  </h3>
                  <p className="text-foreground/90 leading-relaxed">
                    {result.summary}
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-semibold text-lg border-b border-border/50 pb-2">
                    Step-by-Step Breakdown
                  </h3>

                  {result.steps?.map((step: string, i: number) => (
                    <div key={i} className="flex gap-3 text-sm text-muted-foreground">
                      <ArrowRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <p>{step}</p>
                    </div>
                  ))}
                </div>

                <div className="p-3 bg-secondary/30 border border-border/50 rounded-lg text-sm flex items-center justify-between">
                  <span className="text-muted-foreground font-medium">
                    Estimated Complexity:
                  </span>
                  <span className="font-mono text-primary">
                    {result.complexity}
                  </span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}