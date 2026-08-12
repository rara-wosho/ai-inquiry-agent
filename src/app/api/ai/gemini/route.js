import { runFarmAI } from "@/lib/ai/gemini";
import { NextResponse } from "next/server";

export async function POST(request) {
    try {
        const { message } = await request.json();

        if (!message) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Message is required",
                },
                { status: 400 },
            );
        }

        const reply = await runFarmAI(message);

        return NextResponse.json({
            success: true,
            reply,
        });
    } catch (error) {
        console.error("Gemini error:", error);

        return NextResponse.json(
            {
                success: false,
                error: "AI request failed",
            },
            { status: 500 },
        );
    }
}
