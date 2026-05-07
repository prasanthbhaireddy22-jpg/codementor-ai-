import { NextResponse } from "next/server";
import { verifyAuth } from "@/lib/auth-middleware";
import { geminiModel } from "@/lib/vertexai";
import { adminDb } from "@/lib/firebase/admin";

export async function POST(req: Request) {
  try {
    const decodedToken = await verifyAuth(req);
    const { topic, knowledge } = await req.json();
    
    if (!topic || !knowledge) {
      return NextResponse.json({ error: "Topic and knowledge level are required" }, { status: 400 });
    }

    const prompt = `You are an expert curriculum designer. Create a learning roadmap for someone who wants to learn "${topic}". Their current knowledge is: "${knowledge}".
Return a JSON object with this exact structure:
{
  "title": "Name of the Mastery Roadmap",
  "estimatedTime": "e.g. 3-4 Months",
  "phases": [
    {
      "phase": "Phase Name (e.g. Phase 1: Fundamentals)",
      "description": "Short description of this phase's goal",
      "topics": ["Topic 1", "Topic 2", "Topic 3"]
    }
  ]
}
Make sure to return exactly 3 phases.`;

    const result = await geminiModel.generateContent(prompt);
    const responseText = result.response.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    const data = JSON.parse(responseText);

    await adminDb.collection("users").doc(decodedToken.uid).collection("history").add({
      type: "roadmap",
      params: { topic, knowledge },
      result: data,
      createdAt: new Date().toISOString()
    });

    return NextResponse.json(data);
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: error.message === "Unauthorized" ? 401 : 500 });
  }
}
