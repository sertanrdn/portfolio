'use server'

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(input: string) {
    return input
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Shown when sending fails on our side. Technical details stay in the server log.
const GENERIC_ERROR_MESSAGE = "Something went wrong. Please try again later.";

type ContactResult = { success: true } | { success: false; error: string };

export async function sendContactEmail(formData: {
    name: string;
    email: string;
    message: string;
    // Honeypot: a field hidden from people. Only bots fill it in.
    website?: string;
}): Promise<ContactResult> {
    try {
        // Pretend it worked so the bot doesn't learn it was caught,
        // but don't send any email.
        if (formData.website) {
            console.warn("Contact form: honeypot filled in, message ignored");
            return { success: true };
        }

        const name = formData.name.trim();
        const email = formData.email.trim();
        const message = formData.message.trim();

        if (!name || !email || !message) {
            return { success: false, error: "Name or email or message should not be empty" };
        }

        if (name.length > 100) {
            return { success: false, error: "Name must be 100 characters or fewer" };
        }

        if (message.length > 2000) {
            return { success: false, error: "Message must be 2000 characters or fewer" };
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (
            !emailRegex.test(email) || 
            /[\r\n]/.test(email) || 
            email.length > 254
        ) {
            return { success: false, error: "Invalid email" };
        }

        // Resend does not throw on failure: it returns an `error` object instead.
        const { error } = await resend.emails.send({
            from: `Portfolio Contact <${process.env.RESEND_FROM_EMAIL}>`,
            to: process.env.CONTACT_RECEIVER_EMAIL!,
            subject: `Portfolio Contact — ${name.replace(/[\r\n]/g, "")}`,
            replyTo: email,
            html: `
                <div style="font-family: Arial, sans-serif; background:#f9fafb; padding:24px;">
                    <div style="max-width:600px; margin:auto; background:white; border-radius:8px; padding:24px;">
                        <h2 style="margin-top:0;">📩 New Contact Message</h2>
                        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
                        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
                        <hr style="margin:24px 0;" />
                        <p style="white-space:pre-line;">${escapeHtml(message)}</p>
                        <hr style="margin:24px 0;" />
                        <p style="font-size:12px; color:#6b7280;">
                            Sent from your portfolio contact form.
                        </p>
                    </div>
                </div>
            `,
        });

        if (error) {
            console.error("Resend error:", error.name, error.message);
            return { success: false, error: GENERIC_ERROR_MESSAGE };
        }

        return { success: true };
    } catch (error: unknown) {
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        console.error("Contact email error:", errorMessage);
        return { success: false, error: GENERIC_ERROR_MESSAGE };
    }
}