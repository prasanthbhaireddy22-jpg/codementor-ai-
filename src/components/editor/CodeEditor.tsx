"use client";

import Editor from "@monaco-editor/react";

interface CodeEditorProps {
  value: string;
  onChange: (value: string | undefined) => void;
  language?: string;
  readOnly?: boolean;
}

export function CodeEditor({ value, onChange, language = "javascript", readOnly = false }: CodeEditorProps) {
  return (
    <div className="w-full h-full min-h-[400px] rounded-md overflow-hidden border border-border/50">
      <Editor
        height="100%"
        language={language}
        theme="vs-dark"
        value={value}
        onChange={onChange}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          fontFamily: "var(--font-mono)",
          readOnly: readOnly,
          scrollBeyondLastLine: false,
          padding: { top: 16, bottom: 16 },
          smoothScrolling: true,
          cursorBlinking: "smooth",
          lineHeight: 1.6,
        }}
        loading={<div className="flex items-center justify-center h-full w-full bg-black/50 text-muted-foreground">Loading editor...</div>}
      />
    </div>
  );
}
