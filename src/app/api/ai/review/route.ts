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

    const prompt = `You are an expert software engineer. Review the following code.
Return a JSON object with this exact structure:
{
  "score": number (0-100),
  "summary": "Brief overall summary",
  "suggestions": [
    {
      "type": "optimization" | "style" | "security",
      "title": "Short title",
      "description": "Detailed explanation",
      "line": number (approximate line number of issue)
    }
  ]
}

Code to review:
\`\`\`
${code}
\`\`\``;

    const result = await geminiModel.generateContent(prompt);
    const responseText = result.response.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    const data = JSON.parse(responseText);

    // Save to Firestore
    await adminDb.collection("users").doc(decodedToken.uid).collection("history").add({
      type: "review",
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
