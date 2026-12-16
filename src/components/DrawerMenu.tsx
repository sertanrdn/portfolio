'use client'

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowDown, X } from "lucide-react";
import { introData } from "../data/intro";

interface DrawerMenuProps {
    open: boolean;
    onClose: () => void;
    items: { label: string; href: string }[];
    activeId: string | null;
}

export default function DrawerMenu({ open, onClose, items, activeId }: DrawerMenuProps) {
    const panelRef = useRef<HTMLDivElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);

    // When the menu opens, move keyboard focus into it.
    useEffect(() => {
        if (open) {
            closeButtonRef.current?.focus();
        }
    }, [open]);

    // While open: Escape closes the menu, and Tab / Shift+Tab stay inside it.
    useEffect(() => {
        if (!open) return;

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                onClose();
                return;
            }
            if (e.key !== "Tab" || !panelRef.current) return;

            const focusable = panelRef.current.querySelectorAll<HTMLElement>(
                "a[href], button:not([disabled])"
            );
            if (focusable.length === 0) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            const active = document.activeElement;
            const focusIsInside = panelRef.current.contains(active);

            if (e.shiftKey && (active === first || !focusIsInside)) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && (active === last || !focusIsInside)) {
                e.preventDefault();
                first.focus();
            }
        };

        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [open, onClose]);

    return (
        // `inert` when closed: the hidden links can't be clicked, tabbed to,
        // or read by screen readers.
        <div
            inert={!open}
            className={`fixed inset-0 z-50 md:hidden
                ${open ? "pointer-events-auto" : "pointer-events-none"}
            `}
        >
            {/* Backdrop */}
            <div 
                className={`absolute inset-0 bg-bg/60 backdrop-blur-sm
                    transition-opacity duration-800
                    ${open ? "opacity-100" : "opacity-0"}
                `}
                onClick={onClose}
            />
            {/* Menu */}
            <div
                ref={panelRef}
                id="mobile-menu"
                role="dialog"
                aria-modal="true"
                aria-label="Mobile navigation menu"
                className={`relative h-full flex flex-col transform 
                    transition-all duration-800 ease-[cubic-bezier(.22,1,.36,1)]
                    ${open ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"}
                `}
            >
            <div className="flex items-center justify-end p-4">
                <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={onClose}
                    aria-label="Close menu"
                    className="rounded-md p-2 text-muted hover:bg-border/20 transition cursor-pointer"
                >
                    <X size={24} />
                </button>
            </div>    
                {/* navigation links */}
                <nav className="flex-1 flex flex-col items-center justify-center gap-6">
                    {items.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`
                                block rounded-md px-3 py-2 text-base font-medium
                                transition-colors
                                ${activeId === item.href.slice(1)
                                    ? "text-accent bg-accent/10"
                                    : "text-muted hover:text-accent hover:bg-accent/5"
                                }`}
                            onClick={onClose}
                        >
                            {item.label}
                        </Link>
                    ))}
                    {/* CV download (on small phones the navbar has no room for it) */}
                    <a
                        href={introData.cvCta.href}
                        download
                        aria-label="Download CV"
                        onClick={onClose}
                        className="
                            mt-4 inline-flex items-center gap-2 rounded-md border border-border
                            bg-secondary px-5 py-2 text-base font-medium text-text shadow-offset-sm
                            transition-colors hover:text-accent
                        "
                    >
                        {introData.cvCta.label}
                        <ArrowDown size={16} aria-hidden="true" />
                    </a>
                </nav>
            </div>
        </div>
    );
}