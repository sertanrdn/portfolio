'use client'

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { sendContactEmail } from "../actions/contact";

type FormStatus = "idle" | "loading" | "success" | "error";

// Shared styles for the labels and fields.
const labelClass = "font-mono text-xs uppercase tracking-[0.2em] text-muted";
const fieldClass = `
    rounded-md border border-border bg-surface px-4 py-3 text-sm text-text
    placeholder:text-muted transition-colors
    focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/40
    disabled:opacity-50 disabled:cursor-not-allowed
`;

// Shown when the request never reaches the server (e.g. no internet).
const NETWORK_ERROR_MESSAGE =
    "We couldn’t send your message. Please check your internet connection and try again in a moment.";

// Fade for the success/error message (in when it appears, out when it leaves).
const messageFade = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.2 },
};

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
            {/* Name + Email side by side on desktop, stacked on mobile */}
            <div className="grid gap-6 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                    <label htmlFor="name" className={labelClass}>
                        Name
                    </label>
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        id="name"
                        type="text"
                        autoComplete="name"
                        disabled={isLoading}
                        placeholder="Your full name"
                        className={fieldClass}
                        required
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="email" className={labelClass}>
                        Email
                    </label>
                    <input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        id="email"
                        type="email"
                        autoComplete="email"
                        disabled={isLoading}
                        placeholder="your.email@example.com"
                        className={fieldClass}
                        required
                    />
                </div>
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="message" className={labelClass}>
                    Message
                </label>
                <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    id="message"
                    rows={6}
                    disabled={isLoading}
                    placeholder="Your message..."
                    className={`resize-none ${fieldClass}`}
                    required
                />
            </div>

            {/* AnimatePresence keeps a message on the page until its fade-out
                has finished; without it, React would remove it at once. */}
            <AnimatePresence>
                {status === "success" && (
                    <motion.p
                        key="success"
                        {...messageFade}
                        className="text-sm text-accent"
                        role="status"
                        aria-live="polite"
                    >
                        Message sent successfully!
                    </motion.p>
                )}

                {/* Darker red in light mode, lighter red in dark mode: readable in both */}
                {status === "error" && (
                    <motion.p
                        key="error"
                        {...messageFade}
                        className="text-sm text-red-700 dark:text-red-400"
                        role="alert"
                        aria-live="assertive"
                    >
                        {errorMessage}
                    </motion.p>
                )}
            </AnimatePresence>

            {/* Main button style (same as "See the work"): hard offset shadow, lifts on hover */}
            <div className="pt-2">
                <button
                    type="submit"
                    disabled={isLoading}
                    className="
                        inline-flex items-center justify-center rounded-md bg-primary px-6 py-3
                        font-medium text-primary-fg shadow-offset cursor-pointer
                        transition-[translate,box-shadow] duration-150
                        hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-offset-lg
                        active:translate-x-0 active:translate-y-0 active:shadow-offset-sm
                        disabled:opacity-50 disabled:cursor-not-allowed
                        disabled:translate-x-0 disabled:translate-y-0 disabled:shadow-offset
                        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent
                        focus-visible:ring-offset-2 focus-visible:ring-offset-bg
                    "
                >
                    {isLoading ? "Sending..." : "Send message"}
                </button>
            </div>
        </form>
    );
}
