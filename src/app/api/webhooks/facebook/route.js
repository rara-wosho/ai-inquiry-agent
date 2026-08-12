import { runFarmAI } from "@/lib/ai/gemini";
import { sendFacebookMessage } from "@/lib/facebook/messenger";
import { NextResponse } from "next/server";

export async function GET(request) {
    const searchParams = request.nextUrl.searchParams;

    const mode = searchParams.get("hub.mode");
    const token = searchParams.get("hub.verify_token");
    const challenge = searchParams.get("hub.challenge");

    if (mode === "subscribe" && token === process.env.META_VERIFY_TOKEN) {
        console.log("✅ Facebook webhook verified");

        return new NextResponse(challenge);
    }

    console.log("❌ Facebook webhook verification failed");

    return new NextResponse("Forbidden", {
        status: 403,
    });
}

// export async function POST(request) {
//     const body = await request.json();

//     console.log("Facebook Webhook Event:", JSON.stringify(body, null, 2));

//     return NextResponse.json({
//         success: true,
//     });
// }
export async function POST(request) {
    const body = await request.json();

    // console.log("📩 Facebook Webhook Event:", JSON.stringify(body, null, 2));

    for (const entry of body.entry ?? []) {
        for (const event of entry.messaging ?? []) {
            const senderId = event.sender?.id;
            const messageText = event.message?.text;

            if (!senderId || !messageText) {
                continue;
            }

            console.log("👤 Sender:", senderId);
            console.log("💬 Message:", messageText);

            // const botReply = await runFarmAI(messageText);

            const { success, message } = await sendFacebookMessage(
                senderId,
                "Hello phoe. ",
            );

            if (!success) {
                console.error(message || "Something went wrong.");
            }
        }
    }

    return NextResponse.json({
        success: true,
    });
}
