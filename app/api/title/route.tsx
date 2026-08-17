import { NextResponse } from "next/server";

const apiKey = process.env.OPENROUTER_API_KEY || process.env.OPENAI_API_KEY;
const baseUrl = process.env.OPENAI_BASE_URL || "https://openrouter.ai/api/v1";

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json(
        { title: "Untitled Document" },
        { status: 400 }
      );
    }

    if (!apiKey) {
      return NextResponse.json(
        { title: "Untitled Document" },
        { status: 500 }
      );
    }

    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "Arabic Document Writer",
      },
      body: JSON.stringify({
        model: "openrouter/free",
        messages: [
          {
            role: "system",
            content: "أعد عنوان قصير فقط (2-6 كلمات) بدون شرح أو علامات تنصيص.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
      }),
    });

    const data = await res.json();

    const title =
      data?.choices?.[0]?.message?.content?.trim() ||
      "Untitled Document";

    return NextResponse.json({ title });
  } catch (error) {
    console.error("TITLE API ERROR:", error);

    return NextResponse.json(
      { title: "Untitled Document" },
      { status: 500 }
    );
  }
}