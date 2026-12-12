import About from "./components/About";
import CompetitiveProgramming from "./components/CompetitiveProgramming";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Footer from "./components/Footer";
import GitHubSection from "./components/GitHubSection";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Skills from "./components/Skills";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-lg bg-white px-4 py-2 text-sm font-medium text-ink-950 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      {/* Decorative background behind the top of the page */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[56rem] overflow-hidden">
        <div className="bg-grid absolute inset-0" />
        <div className="absolute -top-40 left-[8%] size-[32rem] rounded-full bg-violet/[0.13] blur-[120px]" />
        <div className="absolute top-24 right-[-6rem] size-[26rem] rounded-full bg-cyan/[0.08] blur-[120px]" />
      </div>

      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <CompetitiveProgramming />
        <Education />
        <GitHubSection />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
