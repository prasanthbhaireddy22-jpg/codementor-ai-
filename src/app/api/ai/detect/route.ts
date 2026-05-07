import { NextResponse } from "next/server";
import { verifyAuth } from "@/lib/auth-middleware";
import { geminiModel } from "@/lib/vertexai";
import { adminDb } from "@/lib/firebase/admin";

export async function POST(req: Request) {
  try {
    const decodedToken = await verifyAuth(req);
    const { code } = await req.json();
    
    if (!code) {
      return NextResponse.json({ error: "Code is required" }, { status: 400 });
    }

    const prompt = `You are an expert security researcher and debugger. Scan the following code for bugs, logic errors, and security vulnerabilities.
Return a JSON object with this exact structure:
{
  "status": "issues_found" | "clean",
  "totalIssues": number,
  "bugs": [
    {
      "severity": "high" | "medium" | "low",
      "title": "Short bug title",
      "description": "Detailed explanation of the issue",
      "fix": "How to fix it (code snippet if possible)",
      "line": number
    }
  ]
}

Code to scan:
\`\`\`
${code}
\`\`\``;

    const result = await geminiModel.generateContent(prompt);
    const responseText = result.response.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    const data = JSON.parse(responseText);

    await adminDb.collection("users").doc(decodedToken.uid).collection("history").add({
      type: "detect_bugs",
      code,
      result: data,
      createdAt: new Date().toISOString()
    });

    return NextResponse.json(data);
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: error.message === "Unauthorized" ? 401 : 500 });
  }
}
