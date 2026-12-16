'use client'

import Link from "next/link";
import { useActiveSection } from "../hooks/useActiveSection";
import { useState, useMemo, useEffect, useCallback, useRef } from "react";
import { ArrowDown, Menu, Moon, Sun } from "lucide-react";
import { useTheme } from "../hooks/useTheme";
import DrawerMenu from "./DrawerMenu";
import { navItems } from "../data/navigation";
import { introData } from "../data/intro";

export default function Navbar() {
    // scroll-spy
    const sectionIds = useMemo(
        () => navItems.map(i => i.href.slice(1)),
        []
    );
    const activeId = useActiveSection(sectionIds);
    // hamburger menu states
    const [menuOpen, setMenuOpen] = useState(false);
    const toggleMenu = () => setMenuOpen(prev => !prev);
    // useCallback keeps the same function between renders, so the
    // DrawerMenu's keyboard listener isn't re-added on every render.
    const closeMenu = useCallback(() => setMenuOpen(false), []);
    const menuButtonRef = useRef<HTMLButtonElement>(null);
    const wasMenuOpenRef = useRef(false);

    const { toggle: toggleTheme } = useTheme();

    // true after scrolling a little. React only re-renders when the value
    // changes (at 8px), not on every scroll event.
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const updateScrolled = () => setScrolled(window.scrollY > 8);
        updateScrolled(); // e.g. after a reload halfway down the page
        window.addEventListener("scroll", updateScrolled, { passive: true });
        return () => window.removeEventListener("scroll", updateScrolled);
    }, []);

    // When the menu closes, give focus back to the hamburger button so
    // keyboard users continue from where they were.
    // (Escape and the focus trap are handled inside DrawerMenu.)
    useEffect(() => {
        if (wasMenuOpenRef.current && !menuOpen) {
            menuButtonRef.current?.focus({ preventScroll: true });
        }
        wasMenuOpenRef.current = menuOpen;
    }, [menuOpen]);

    // Block scrolling when menu is open
    useEffect(() => {
        if (menuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }

        return () => {
            document.body.style.overflow = "";
        }
    }, [menuOpen]);

    return (
        <header className="fixed top-0 w-full z-30">
            {/* Transparent at the top of the page (the hero grid shows through);
                background + thick bottom line after scrolling. */}
            <nav
                className={`border-b-2 transition-colors duration-300 ${
                    scrolled
                        ? "border-rule bg-surface/80 backdrop-blur-md"
                        : "border-transparent bg-transparent"
                }`}
            >
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
                    <Link href="#intro" className="group inline-flex items-center">
                        <span className="font-bold text-xl text-text">Sertan Erdogan</span>
                    </Link>
                    {/* Desktop Nav */}
                    <ul className="hidden md:flex items-center gap-6">
                        {navItems.map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className={`relative text-sm font-medium transition-colors ${
                                        activeId === item.href.slice(1)
                                        ? "text-accent"
                                        : "text-muted hover:text-accent hover:opacity-80"
                                        }`}
                                >
                                    {item.label}
                                    <span
                                        className={`
                                        absolute -bottom-1 left-0 h-0.5 bg-accent transition-all duration-300
                                        ${activeId === item.href.slice(1) ? "w-full" : "w-0"}
                                        `}
                                    />
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <div className="flex items-center gap-4">
                        {/* CV download, with the hard offset shadow (lifts on hover).
                            On small phones it's in the mobile menu instead (no room here). */}
                        <a
                            href={introData.cvCta.href}
                            download
                            aria-label="Download CV"
                            className="
                                hidden sm:inline-flex items-center gap-1.5 rounded-md border border-border
                                bg-secondary px-3 py-1.5 text-sm font-medium text-text shadow-offset-sm
                                transition-[translate,box-shadow,color] duration-150
                                hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-offset hover:text-accent
                                active:translate-x-0 active:translate-y-0 active:shadow-none
                                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent
                            "
                        >
                            {introData.cvCta.label}
                            <ArrowDown size={14} aria-hidden="true" />
                        </a>
                        {/* Theme toggle */}
                        <button
                            type="button"
                            aria-label="Toggle theme"
                            onClick={toggleTheme}
                            className="rounded-md border border-border p-2 text-text hover:bg-border/40 transition cursor-pointer"
                        >
                            {/* Both icons are rendered; CSS shows the right one for the current theme */}
                            <Moon size={18} className="dark:hidden" />
                            <Sun size={18} className="hidden dark:block" />
                        </button>
                        {/* Hamburger Menu */}
                        <button
                            ref={menuButtonRef}
                            type="button"
                            aria-label="Toggle menu"
                            aria-expanded={menuOpen}
                            aria-controls="mobile-menu"
                            onClick={toggleMenu}
                            className="rounded-md border border-border p-2 text-text hover:bg-border/40 md:hidden transition cursor-pointer"
                        >
                            <Menu size={20} />
                        </button>
                    </div>
                </div>
            </nav>
            {/* drawer menu */}
            <DrawerMenu
                open={menuOpen}
                onClose={closeMenu}
                items={navItems}
                activeId={activeId}
            />
        </header>
    );
} 