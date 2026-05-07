import { NextResponse } from "next/server";
import { verifyAuth } from "@/lib/auth-middleware";
import { geminiModel } from "@/lib/vertexai";
import { adminDb } from "@/lib/firebase/admin";

export async function POST(req: Request) {
  try {
    const decodedToken = await verifyAuth(req);
    const { language, level, domain } = await req.json();
    
    if (!language || !level || !domain) {
      return NextResponse.json({ error: "Language, level, and domain are required" }, { status: 400 });
    }

    const prompt = `You are a creative technical mentor. Generate exactly 2 distinct project ideas for a ${level} developer who wants to build something in the ${domain} domain using ${language}.
Return a JSON object with this exact structure:
{
  "ideas": [
    {
      "title": "Project Title",
      "difficulty": "Beginner | Intermediate | Advanced",
      "description": "2-3 sentence overview of the project",
      "features": ["Feature 1", "Feature 2", "Feature 3"],
      "techStack": ["Language", "Framework", "Tool"]
    }
  ]
}`;

    const result = await geminiModel.generateContent(prompt);
    const responseText = result.response.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    const data = JSON.parse(responseText);

    await adminDb.collection("users").doc(decodedToken.uid).collection("history").add({
      type: "ideas",
      params: { language, level, domain },
      result: data,
      createdAt: new Date().toISOString()
    });

    return NextResponse.json(data);
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: error.message === "Unauthorized" ? 401 : 500 });
  }
}
