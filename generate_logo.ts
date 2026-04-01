import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

async function generateLogo() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-image",
    contents: [
      {
        text: "A professional, high-quality logo for 'Dolphin Care SERVICES'. The logo features a sleek blue dolphin jumping in a way that its body forms the left half of a heart shape. The right half of the heart is formed by a graceful, flowing teal-green wave. The text 'Dolphin Care' is written in a sophisticated serif font below the icon, with 'SERVICES' in a clean sans-serif font spaced out underneath. White background, clean lines, professional healthcare aesthetic.",
      },
    ],
    config: {
      imageConfig: {
        aspectRatio: "1:1",
      },
    },
  });

  const part = response.candidates?.[0]?.content?.parts.find((p) => p.inlineData);
  if (part?.inlineData) {
    console.log("data:image/png;base64," + part.inlineData.data);
  }
}

generateLogo();
