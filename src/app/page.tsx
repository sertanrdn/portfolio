import About from "../components/About";
import Intro from "../components/Intro";
import Navbar from "../components/Navbar";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      {/* Skip link: hidden until focused with Tab, lets keyboard users jump past the navbar */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50
          focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium
          focus:text-text focus:shadow-md focus:outline-none focus:ring-2 focus:ring-accent"
      >
        Skip to content
      </a>
      {/* Navbar */}
      <Navbar />
      {/* tabIndex={-1} lets the skip link move focus here; pb-32 keeps the old gap above the footer.
          No top padding: the hero starts at the top, behind the transparent navbar. */}
      <main
        id="main-content"
        tabIndex={-1}
        className="pb-32 min-h-screen space-y-32 focus:outline-none"
      >
        {/* Intro */}
        <Intro />
        {/* About */}
        <About />
        {/* Projects */}
        <Projects />
        {/* Skills */}
        <Skills />
        {/* Contact */}
        <Contact />
      </main>
      {/* Footer */}
      <Footer />
    </>
  );
}
