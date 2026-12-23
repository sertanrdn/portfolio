import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { navItems } from "../data/navigation";
import { socialLinks } from "../data/socialLinks";
import Reveal from "./Reveal";

// Small mono label above each link list (same style as the Skills cards).
const columnLabel = "mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent";

export default function Footer() {
    return (
        // Thick top line: the same "rule" line as the hero bottom and the navbar
        <footer className="relative border-t-2 border-rule">
            {/* The footer content fades in as one block; the top line stays still */}
            <Reveal className="mx-auto max-w-6xl px-6 py-14">
                <div className="grid gap-10 md:grid-cols-3">
                    <div>
                        <p className="font-heading text-lg font-bold text-text">
                            Sertan Erdogan
                        </p>
                        <p className="mt-1 max-w-xs text-sm text-muted leading-relaxed">
                            Full-stack developer who builds tools people enjoy using.
                        </p>
                    </div>
                    <nav aria-label="Footer">
                        <p className={columnLabel}>Sections</p>
                        <ul className="space-y-3">
                            {navItems.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-sm font-medium text-muted transition-colors hover:text-accent"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div>
                        <p className={columnLabel}>Elsewhere</p>
                        <ul className="space-y-3">
                            {socialLinks.map((link) => {
                                // Web links open in a new tab; "mailto:" opens the mail app instead.
                                const isWebLink = link.href.startsWith("http");

                                return (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        {...(isWebLink && { target: "_blank", rel: "noopener noreferrer" })}
                                        className="inline-flex items-center gap-3 text-sm text-muted transition-colors hover:text-accent"
                                    >
                                        {/* Decoration only: the visible text is the link name */}
                                        <Image
                                            src={link.icon}
                                            alt=""
                                            width={20}
                                            height={20}
                                            className={link.invertOnDark ? "dark:invert" : ""}
                                        />
                                        <span>{link.label}</span>
                                        {isWebLink && (
                                            <>
                                                <ArrowUpRight size={14} aria-hidden="true" />
                                                <span className="sr-only">(opens in a new tab)</span>
                                            </>
                                        )}
                                    </a>
                                </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
                <div className="mt-14 border-t border-border pt-6 font-mono text-xs text-muted">
                    © {new Date().getFullYear()} Sertan Erdogan. All rights reserved.
                </div>
            </Reveal>
        </footer>
    );
}
