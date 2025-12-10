import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { text, targetLang } = req.body;

  if (!text || !targetLang) return res.status(400).json({ error: "Missing parameters" });

  try {
  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo", // change from gpt-4
    messages: [
      { role: "system", content: "Translate medical conversations accurately." },
      { role: "user", content: `Translate to ${targetLang}: ${text}` }
    ],
    temperature: 0.3,
  });


    res.status(200).json({ translatedText: response.choices[0].message.content });
  } catch (error) {
    console.error("OpenAI API Error:", error.message); // Log the error
    res.status(500).json({ error: error.message });
  }
}
