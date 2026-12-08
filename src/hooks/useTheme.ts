// The starting theme is set before the page renders by the inline script in
// app/layout.tsx (it adds the "dark" class to <html>). This hook only
// switches the theme when the user clicks the toggle button.
//
// There is no React state here on purpose: the icons in the Navbar are shown
// or hidden with CSS (`dark:` classes), so the server and the browser always
// render the same HTML and there is no hydration mismatch.
export function useTheme() {
    const toggle = () => {
        const isDark = document.documentElement.classList.toggle("dark");

        try {
            localStorage.setItem("theme", isDark ? "dark" : "light");
        } catch {
            // Storage can be blocked (e.g. private mode). The theme still
            // switches; it just won't be remembered on the next visit.
        }
    };

    return { toggle };
}
