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

    const prompt = `You are a patient programming teacher. Explain the following code clearly for a beginner.
Return a JSON object with this exact structure:
{
  "summary": "A 1-2 sentence high level summary of what the code does",
  "steps": [
    "Line 1-X: Explanation",
    "Line Y-Z: Explanation"
  ],
  "complexity": "Estimated Time and Space complexity (e.g. O(N) Time, O(1) Space)"
}

Code to explain:
\`\`\`
${code}
\`\`\``;

    const result = await geminiModel.generateContent(prompt);
    const responseText = result.response.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    const data = JSON.parse(responseText);

    await adminDb.collection("users").doc(decodedToken.uid).collection("history").add({
      type: "explain",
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
