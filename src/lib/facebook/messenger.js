export async function sendFacebookMessage(recipientId, message) {
    const pageId = process.env.META_PAGE_ID;
    const accessToken = process.env.META_PAGE_ACCESS_TOKEN;

    if (!pageId || !accessToken) {
        return {
            success: false,
            message: "META_PAGE_ID or META_PAGE_ACCESS_TOKEN is missing",
        };
    }

    const response = await fetch(
        `https://graph.facebook.com/v26.0/${pageId}/messages`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                recipient: {
                    id: recipientId,
                },
                messaging_type: "RESPONSE",
                message: {
                    text: message,
                },
                access_token: accessToken,
            }),
        },
    );

    const data = await response.json();

    if (!response.ok) {
        console.error("Facebook Send API error:", data);

        return {
            success: false,
            message: data?.error?.message || "Failed to send Facebook message",
        };
    }

    return { success: true, data };
}
