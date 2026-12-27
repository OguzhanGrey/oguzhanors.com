import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { escapeHtml, parseContact } from "@/lib/contact";
import { rateLimit } from "@/lib/rate-limit";
import { site } from "@/lib/profile";

const MAX_BODY_BYTES = 16 * 1024;

function fail(error: string, status: number) {
    return NextResponse.json({ error }, { status });
}

export async function POST(req: Request) {
    // A JSON body forces a CORS preflight, so other sites cannot post here from a visitor's browser.
    if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
        return fail("Unsupported content type", 415);
    }
    if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) {
        return fail("Message is too long", 413);
    }

    const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
    if (!rateLimit(ip, 5, 15 * 60 * 1000)) {
        return fail("Too many requests. Please try again later.", 429);
    }

    let body: unknown;
    try {
        const raw = await req.text();
        if (raw.length > MAX_BODY_BYTES) return fail("Message is too long", 413);
        body = JSON.parse(raw);
    } catch {
        return fail("Invalid request", 400);
    }
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return fail("Invalid request", 400);
    }

    const fields = body as Record<string, unknown>;
    if (fields._honeypot) {
        return NextResponse.json({ success: true });
    }

    const result = parseContact(fields);
    if (!result.ok) return fail(result.error, 400);
    const { name, email, message } = result.data;

    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO_EMAIL } = process.env;
    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
        console.error("Contact API: SMTP settings are missing");
        return fail("The form is not available right now. Please write by email.", 500);
    }

    try {
        const port = Number(SMTP_PORT) || 587;
        const transporter = nodemailer.createTransport({
            host: SMTP_HOST,
            port,
            secure: port === 465,
            requireTLS: true,
            auth: { user: SMTP_USER, pass: SMTP_PASS },
            disableFileAccess: true,
            disableUrlAccess: true,
        });

        await transporter.sendMail({
            from: { name: "Portfolio Contact", address: SMTP_USER },
            to: CONTACT_TO_EMAIL || site.email,
            replyTo: { name, address: email },
            subject: `New message from ${name}`,
            text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
            html: `
                <div style="font-family:sans-serif;color:#18181b;">
                    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
                    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
                    <hr />
                    <p style="white-space:pre-wrap;">${escapeHtml(message)}</p>
                </div>
            `,
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Contact API: sending failed", error instanceof Error ? error.message : "unknown error");
        return fail("The message could not be sent. Please write by email.", 500);
    }
}
