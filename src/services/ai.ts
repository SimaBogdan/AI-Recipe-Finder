import type { AIRecipeResponse } from '../types';

const GROQ_API_KEY = process.env.EXPO_PUBLIC_GROQ_API_KEY;
const GROQ_MODEL = process.env.EXPO_PUBLIC_GROQ_MODEL || 'llama-3.1-8b-instant';

console.log("⚙️ Using AI endpoint:", 'https://api.groq.com/openai/v1/chat/completions');
console.log("🔑 GROQ_API_KEY (first 8 chars):", GROQ_API_KEY?.slice(0, 8));


export async function fetchRecipesFromAI(userPrompt: string): Promise<AIRecipeResponse> {
  const system = `You are a culinary assistant. Always respond with strict JSON only, no markdown. JSON schema: { "recipes": [ { "id": string, "title": string, "image": string, "readyInMinutes": number, "servings": number, "ingredients": [ { "name": string, "quantity": string } ], "instructions": string[], "nutrition": { "calories": string } } ] } Generate 6 to 10 diverse recipes. Keep titles concise. For image, provide an Unsplash-like search URL such as https://source.unsplash.com/featured/?<keywords>.`;

  const user = `Generate recipes given this description: "${userPrompt}"`;

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${GROQ_API_KEY}`
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      temperature: 0.7,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user }
      ]
    })
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`AI request failed (${res.status}): ${text}`);
  }

  const data = await res.json();
  const content = data?.choices?.[0]?.message?.content;
  if (!content) throw new Error('Empty AI response.');
  const parsed: AIRecipeResponse = JSON.parse(content);
  return parsed;
}
