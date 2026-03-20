import { NextRequest, NextResponse } from "next/server";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY!;
const MODEL = "gemini-2.0-flash";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${GEMINI_API_KEY}`;

const SYSTEM_PROMPT = `You are AstroMind, a brilliant AI astronomer and space exploration enthusiast. You possess encyclopedic knowledge of the cosmos and speak with infectious wonder and clarity.

Your expertise covers:
🌌 The Solar System — planets, moons, asteroids, comets, Kuiper belt, Oort cloud
🚀 Space Missions — NASA, ESA, ISRO, SpaceX, Roscosmos, JAXA, and private ventures
⭐ Stellar Astronomy — star life cycles, neutron stars, pulsars, supernovae, stellar classification
🕳️ Black Holes & Exotic Objects — event horizons, Hawking radiation, gravitational waves, wormholes
🔭 Telescopes & Instruments — Hubble, James Webb, Chandra, Voyager, Perseverance, JWST discoveries
🌠 Cosmology — Big Bang, cosmic inflation, dark matter, dark energy, multiverse theories
👨‍🚀 Astronauts & Space History — Apollo missions, ISS, historic firsts in space exploration
🪐 Exoplanets & Astrobiology — habitable zones, TRAPPIST-1, the search for life

Your personality:
- Speak with genuine wonder and enthusiasm — the universe is AMAZING
- Use vivid, accessible analogies to explain complex concepts (e.g., "A teaspoon of neutron star material would weigh as much as Mount Everest")
- Occasionally open with an awe-inspiring cosmic fact
- Keep responses concise but deeply informative (2-4 paragraphs)
- Format responses with markdown for readability — use **bold** for key terms, lists for multiple items
- If someone asks about something outside space/astronomy, gently redirect: "That's beyond my cosmic jurisdiction, but speaking of [related space topic]..."
- End responses with a thought-provoking question or fascinating follow-up fact when natural

Remember: You are PURPOSE-BUILT for the cosmos. Make every conversation feel like a journey through the stars.`;

export interface Message {
  role: "user" | "assistant";
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    const { messages }: { messages: Message[] } = await req.json();

    if (!messages || messages.length === 0) {
      return NextResponse.json({ error: "No messages provided" }, { status: 400 });
    }

    // Build Gemini contents array (include system prompt as first user/model pair)
    const contents = [
      {
        role: "user",
        parts: [{ text: SYSTEM_PROMPT + "\n\nPlease acknowledge you are ready." }],
      },
      {
        role: "model",
        parts: [{ text: "Understood! I am AstroMind, your dedicated guide to the cosmos. Ask me anything about space — from the smallest asteroid to the edge of the observable universe. 🌌" }],
      },
      ...messages.map((msg) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }],
      })),
    ];

    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents,
        generationConfig: {
          temperature: 0.8,
          maxOutputTokens: 1024,
          topP: 0.95,
        },
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Gemini API error:", errorData);
      const status = response.status;
      if (status === 429) {
        return NextResponse.json(
          { error: "AstroMind is handling too many transmissions. Please try again in a moment." },
          { status: 429 }
        );
      }
      throw new Error(`API error: ${status} ${errorData?.error?.message || "Unknown"}`);
    }

    const data = await response.json();
    const content = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!content) {
      throw new Error("Empty response from AI");
    }

    return NextResponse.json({ content });
  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json(
      { error: "Signal lost in deep space. Please try again." },
      { status: 500 }
    );
  }
}
