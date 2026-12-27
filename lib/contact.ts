export type ContactMessage = { name: string; email: string; message: string };

type Result =
    | { ok: true; data: ContactMessage }
    | { ok: false; error: string };

// Only plain addresses: no spaces, quotes, brackets, commas or line breaks.
const EMAIL = /^[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/;

export function escapeHtml(value: string) {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

export function parseContact(body: Record<string, unknown>): Result {
    const { name, email, message } = body;

    if (typeof name !== "string" || !name.trim()) return { ok: false, error: "Name is required" };
    if (name.length > 100) return { ok: false, error: "Name is too long" };

    if (typeof email !== "string" || email.length > 254 || !EMAIL.test(email.trim())) {
        return { ok: false, error: "Valid email is required" };
    }

    if (typeof message !== "string" || !message.trim()) return { ok: false, error: "Message is required" };
    if (message.length > 2000) return { ok: false, error: "Message must be under 2000 characters" };

    return {
        ok: true,
        data: {
            // The name goes into the subject line, so it must stay on one line.
            name: name.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").trim(),
            email: email.trim(),
            message: message.trim(),
        },
    };
}
