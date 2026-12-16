'use client'

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

// Size of one grid cell in px. Must match .hero-grid in globals.css.
const GRID_CELL = 56;
// Drift speed of the grid in px per second.
const DRIFT_SPEED = 10;
// How much the cursor bends the drift direction (0 = not at all).
const CURSOR_STEER = 0.8;
// How quickly the grid turns to a new direction (higher = faster).
const TURN_RATE = 0.8;

// Hero background: a subtle grid that drifts slowly in a wandering direction,
// plus a soft accent glow. With a mouse, the glow follows the cursor and the
// cursor gently bends the drift direction.
// With "reduce motion" on, nothing moves.
// Styles: .hero-grid-mask, .hero-grid and .hero-glow in globals.css.
export default function HeroBackground() {
    const containerRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        const container = containerRef.current;
        const grid = gridRef.current;
        const glow = glowRef.current;
        if (!container || !grid || !glow) return;

        if (reduceMotion) {
            grid.style.transform = "";
            glow.style.transform = "";
            return;
        }

        // Only use the cursor with a real mouse/trackpad ("fine" pointer).
        const hasMouse = window.matchMedia("(pointer: fine)").matches;

        let pointer: { x: number; y: number } | null = null;
        const position = { x: 0, y: 0 };
        const velocity = { x: 0, y: 0 };
        let frame = 0;
        let lastTime = 0;
        const startTime = performance.now();

        const handlePointerMove = (event: PointerEvent) => {
            // Only save the position; the animation loop uses it in the next frame.
            pointer = { x: event.clientX, y: event.clientY };
        };

        const tick = (now: number) => {
            // Seconds since the last frame (capped, e.g. after the tab was hidden).
            const delta = lastTime ? Math.min((now - lastTime) / 1000, 0.1) : 0;
            lastTime = now;
            const seconds = (now - startTime) / 1000;
            const rect = container.getBoundingClientRect();

            // 1. Wandering direction: an angle that slowly turns by itself.
            const angle = seconds * 0.05 + Math.sin(seconds * 0.13) * 1.5;
            let targetX = Math.cos(angle);
            let targetY = Math.sin(angle);

            if (pointer) {
                // Cursor offset from the glow's default spot (center x, 40% y), in px.
                const offsetX = pointer.x - rect.left - rect.width * 0.5;
                const offsetY = pointer.y - rect.top - rect.height * 0.4;

                // 2. Bend the direction a little towards the cursor
                //    (stronger when the cursor is further from the center).
                targetX += clamp(offsetX / (rect.width * 0.5)) * CURSOR_STEER;
                targetY += clamp(offsetY / (rect.height * 0.5)) * CURSOR_STEER;

                // Move the glow to the cursor. Set directly (no React state),
                // so React doesn't re-render on every frame.
                glow.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
            }

            // 3. Turn smoothly towards the target direction, at a constant speed.
            const length = Math.hypot(targetX, targetY) || 1;
            const turn = 1 - Math.exp(-delta * TURN_RATE);
            velocity.x += ((targetX / length) * DRIFT_SPEED - velocity.x) * turn;
            velocity.y += ((targetY / length) * DRIFT_SPEED - velocity.y) * turn;

            // 4. Move the grid. After one full cell it jumps back; every cell
            //    looks the same, so the loop is seamless.
            position.x = (position.x + velocity.x * delta) % GRID_CELL;
            position.y = (position.y + velocity.y * delta) % GRID_CELL;
            grid.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;

            frame = requestAnimationFrame(tick);
        };

        const start = () => {
            if (frame) return;
            lastTime = 0;
            frame = requestAnimationFrame(tick);
        };

        const stop = () => {
            cancelAnimationFrame(frame);
            frame = 0;
        };

        // Only animate while the hero is on screen.
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) start();
            else stop();
        });
        observer.observe(container);

        if (hasMouse) {
            window.addEventListener("pointermove", handlePointerMove, { passive: true });
        }

        return () => {
            observer.disconnect();
            window.removeEventListener("pointermove", handlePointerMove);
            stop();
        };
    }, [reduceMotion]);

    return (
        <div
            ref={containerRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
            {/* The mask stays still; only the grid inside it moves. */}
            <div className="hero-grid-mask absolute inset-0">
                <div ref={gridRef} className="hero-grid" />
            </div>
            <div ref={glowRef} className="hero-glow" />
        </div>
    );
}

// Keeps a value between -1 and 1.
function clamp(value: number) {
    return Math.max(-1, Math.min(1, value));
}
