import { NextResponse, NextRequest } from "next/server";
import {
    generateWAMessageFromContent,
    proto,
    prepareWAMessageMedia,
} from "@whiskeysockets/baileys";
import { waManager } from "@/modules/whatsapp/manager";
import { getAuthenticatedUser, canAccessSession } from "@/lib/api-auth";
import { fireSentWebhook } from "@/lib/webhook";

type ButtonIn = { id?: string; title?: string; text?: string; displayText?: string };

/**
 * POST /api/messages/{sessionId}/{jid}/buttons
 * Send Meta-like quick-reply buttons via Baileys nativeFlow (best-effort).
 * Falls back to a numbered text list if interactive send fails.
 *
 * Body: {
 *   text: string,
 *   buttons: [{ id, title }],  // max 3
 *   footer?: string,
 *   headerImageUrl?: string
 * }
 */
export async function POST(
    request: NextRequest,
    { params }: { params: Promise<{ sessionId: string; jid: string }> }
) {
    try {
        const { sessionId, jid: rawJid } = await params;
        const jid = decodeURIComponent(rawJid);

        const user = await getAuthenticatedUser(request);
        if (!user) {
            return NextResponse.json(
                { status: false, message: "Unauthorized", error: "Unauthorized" },
                { status: 401 }
            );
        }

        const body = await request.json();
        const text = String(body?.text || body?.body || "").trim();
        const footer = body?.footer ? String(body.footer) : undefined;
        const headerImageUrl = body?.headerImageUrl
            ? String(body.headerImageUrl)
            : undefined;
        const rawButtons: ButtonIn[] = Array.isArray(body?.buttons) ? body.buttons : [];

        const buttons = rawButtons
            .map((b, i) => {
                const id = String(b?.id || `btn_${i + 1}`).trim();
                const title = String(
                    b?.title || b?.text || b?.displayText || id
                ).trim();
                return { id, title };
            })
            .filter((b) => b.id && b.title)
            .slice(0, 3);

        if (!text || buttons.length === 0) {
            return NextResponse.json(
                {
                    status: false,
                    message: "text and buttons (1-3) are required",
                    error: "text and buttons (1-3) are required",
                },
                { status: 400 }
            );
        }

        const canAccess = await canAccessSession(user.id, user.role, sessionId);
        if (!canAccess) {
            return NextResponse.json(
                {
                    status: false,
                    message: "Forbidden - Cannot access this session",
                    error: "Forbidden - Cannot access this session",
                },
                { status: 403 }
            );
        }

        const instance = waManager.getInstance(sessionId);
        if (!instance?.socket) {
            return NextResponse.json(
                { status: false, message: "Session not ready", error: "Session not ready" },
                { status: 503 }
            );
        }

        const sock = instance.socket;

        // Prefer nativeFlow quick_reply (tappable). Fall back to numbered list.
        try {
            let header: any = undefined;
            if (headerImageUrl) {
                try {
                    const media = await prepareWAMessageMedia(
                        { image: { url: headerImageUrl } },
                        { upload: sock.waUploadToServer }
                    );
                    header = proto.Message.InteractiveMessage.Header.create({
                        title: "",
                        hasMediaAttachment: true,
                        imageMessage: media.imageMessage,
                    });
                } catch (mediaErr: any) {
                    console.warn("Buttons header image failed, continuing without:", mediaErr?.message);
                }
            }

            const interactiveMsg = proto.Message.InteractiveMessage.create({
                body: proto.Message.InteractiveMessage.Body.create({ text }),
                footer: footer
                    ? proto.Message.InteractiveMessage.Footer.create({ text: footer })
                    : undefined,
                header,
                nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                    buttons: buttons.map((b) => ({
                        name: "quick_reply",
                        buttonParamsJson: JSON.stringify({
                            display_text: b.title.slice(0, 20),
                            id: b.id,
                        }),
                    })),
                }),
            });

            const userJid = sock.user?.id || jid;
            const fullMsg = generateWAMessageFromContent(
                jid,
                { viewOnceMessage: { message: { interactiveMessage: interactiveMsg } } },
                { userJid }
            );

            await sock.relayMessage(jid, fullMsg.message!, {
                messageId: fullMsg.key.id!,
            });

            fireSentWebhook(
                sessionId,
                jid,
                { type: "buttons", text },
                { key: fullMsg.key }
            ).catch(() => {});

            return NextResponse.json({
                status: true,
                message: "Buttons sent",
                mode: "native_flow",
                data: { key: fullMsg.key },
            });
        } catch (interactiveErr: any) {
            console.warn(
                "Native flow buttons failed, falling back to list text:",
                interactiveErr?.message || interactiveErr
            );
        }

        // Fallback: numbered text list removed — callers prefer poll or plain text.
        // Keep a minimal non-interactive send so API never hard-fails if interactive is blocked.
        const sendResult = await sock.sendMessage(jid, {
            text: `${text}${footer ? `\n\n_${footer}_` : ""}`,
        });
        fireSentWebhook(sessionId, jid, { type: "buttons_plain", text }, sendResult).catch(
            () => {}
        );

        return NextResponse.json({
            status: true,
            message: "Interactive buttons unavailable; sent plain text",
            mode: "plain_fallback",
            data: sendResult,
        });
    } catch (error: any) {
        console.error("Send buttons error:", error);
        return NextResponse.json(
            {
                status: false,
                message: "Failed to send buttons",
                error: error?.message || "Failed to send buttons",
            },
            { status: 500 }
        );
    }
}
