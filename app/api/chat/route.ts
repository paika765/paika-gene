import { NextRequest, NextResponse } from "next/server";
import { InferenceClient } from "@huggingface/inference";

const hf = new InferenceClient(process.env.HUGGINGFACE_API_KEY!);

const MODEL = "deepseek-ai/DeepSeek-V3.1";

export const POST = async (req: NextRequest) => {
  try {
    const { messages } = await req.json();

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "No messages provided" }, { status: 400 });
    }

    const result = await hf.chatCompletion({
      model: MODEL, 
      messages,
      max_tokens: 12800,
    });

    const firstChoice = result.choices?.[0];
    const outputText = firstChoice?.message?.content ?? "No response generated";


    return NextResponse.json({ output: outputText });
  } catch (error) {
    console.error("HF API Error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
};