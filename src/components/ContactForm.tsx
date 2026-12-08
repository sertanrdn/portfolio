'use client'

import { useState, useEffect, useRef } from "react";
import { sendContactEmail } from "../actions/contact";

type FormStatus = "idle" | "loading" | "success" | "error";

// Shown when the request never reaches the server (e.g. no internet).
const NETWORK_ERROR_MESSAGE =
    "We couldn’t send your message. Please check your internet connection and try again in a moment.";

export default function ContactForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [website, setWebsite] = useState(""); // honeypot, see below
    const [status, setStatus] = useState<FormStatus>("idle");
    const [errorMessage, setErrorMessage] = useState("");
    const resetTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    const isLoading = status === "loading";

    useEffect(() => {
        return () => {
            if (resetTimeoutRef.current) {
                clearTimeout(resetTimeoutRef.current);
            }
        }
    }, []);

    // Hide the success/error message again after 5 seconds.
    function scheduleReset() {
        if (resetTimeoutRef.current) {
            clearTimeout(resetTimeoutRef.current);
        }
        resetTimeoutRef.current = setTimeout(() => {
            setStatus("idle");
        }, 5000);
    }

    function showError(text: string) {
        setErrorMessage(text);
        setStatus("error");
        scheduleReset();
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setStatus("loading");

        try {
            const result = await sendContactEmail({ name, email, message, website });

            if (result.success) {
                setStatus("success");
                setName("");
                setEmail("");
                setMessage("");
                setWebsite("");
                scheduleReset();
            } else {
                // The server explains what went wrong (e.g. "Invalid email").
                showError(result.error);
            }
        } catch {
            // The request itself failed, so the server never answered.
            showError(NETWORK_ERROR_MESSAGE);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Honeypot: moved off-screen and skipped by keyboard and screen
                readers, so real visitors never fill it in. Spam bots usually
                fill in every field, which lets the server ignore them. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="website">Website</label>
                <input
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                />
            </div>
            <div className="flex flex-col gap-2">
                <label
                    htmlFor="name"
                    className="text-sm font-medium"
                >
                    Name
                </label>
                <input 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    id="name"
                    type="text"
                    disabled={isLoading}
                    placeholder="Your Full Name"
                    className="rounded-lg border border-border bg-surface px-4 py-2 text-sm
                        text-text placeholder:text-muted
                        focus:outline-none focus:border-accent
                        focus-visible:ring-2 focus-visible:ring-accent/40
                        disabled:opacity-50 disabled:cursor-not-allowed
                    "
                    required
                />
            </div>
            <div className="flex flex-col gap-2">
                <label
                    htmlFor="email"
                    className="text-sm font-medium"
                >
                    Email
                </label>
                <input 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    id="email"
                    type="email"
                    disabled={isLoading}
                    placeholder="your.email@example.com"
                    className="rounded-lg border border-border bg-surface px-4 py-2 text-sm
                        text-text placeholder:text-muted
                        focus:outline-none focus:border-accent
                        focus-visible:ring-2 focus-visible:ring-accent/40
                        disabled:opacity-50 disabled:cursor-not-allowed
                    "
                    required
                />
            </div>
            <div className="flex flex-col gap-2">
                <label
                    htmlFor="message"
                    className="text-sm font-medium"
                >
                    Message
                </label>
                <textarea 
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    id="message"
                    rows={5}
                    disabled={isLoading}
                    placeholder="Your message..."
                    className="resize-none rounded-lg border border-border bg-surface px-4 py-2 text-sm
                        text-text placeholder:text-muted
                        focus:outline-none focus:border-accent
                        focus-visible:ring-2 focus-visible:ring-accent/40
                        disabled:opacity-50 disabled:cursor-not-allowed
                    "
                    required
                />
            </div>
            {status === "success" && (
                <p 
                    className="text-sm text-green-600 text-center"
                    role="status"
                    aria-live="polite"
                >
                    Message sent successfully!
                </p>
            )}

            {status === "error" && (
                <p 
                    className="text-sm text-red-600 text-center"
                    role="alert"
                    aria-live="assertive"
                >
                    {errorMessage}
                </p>
            )}
            <div className="flex justify-center pt-4">
                <button
                    type="submit"
                    disabled={status === "loading"}
                    className="intro-cta-button inline-flex items-center 
                        justify-center rounded-lg border px-6 py-3 text-sm 
                        font-medium transition hover:shadow-md cursor-pointer
                        disabled:opacity-50 disabled:cursor-not-allowed
                        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent
                        focus-visible:ring-offset-2 focus-visible:ring-offset-bg
                    "
                >
                    {status === "loading" ? "Sending..." : "Send Message"}
                </button>
            </div>
        </form>
    );
}