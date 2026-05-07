import { VertexAI } from '@google-cloud/vertexai';

const project =
  process.env.GOOGLE_CLOUD_PROJECT || 'codementor-ai-6fef9';

const location =
  process.env.GOOGLE_CLOUD_LOCATION || 'us-central1';

const vertexAI = new VertexAI({
  project,
  location,
});

export const geminiModel = vertexAI.getGenerativeModel({
  model: 'gemini-1.5-flash',
  generationConfig: {
    responseMimeType: 'application/json',
  },
});