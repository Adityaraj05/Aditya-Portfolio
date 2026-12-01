import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { ThemeProvider } from "styled-components";

import GlobalStyle from "./globalStyles";
import { theme } from "./components/Themes";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Writing from "./components/Writing";
import Contact from "./components/Contact";
import BackToTop from "./components/BackToTop";

// Old multi-page URLs (shared links, search results) now jump to the matching section.
const LEGACY_PATHS = {
  "/about": "about",
  "/work": "projects",
  "/skills": "skills",
  "/blog": "writing",
};

function useLegacyRedirect() {
  useEffect(() => {
    const section = LEGACY_PATHS[window.location.pathname];
    if (section) {
      window.history.replaceState(null, "", `/#${section}`);
      document.getElementById(section)?.scrollIntoView();
    } else if (window.location.pathname !== "/") {
      window.history.replaceState(null, "", "/");
    }
  }, []);
}

function App() {
  useLegacyRedirect();

  return (
    <ThemeProvider theme={theme}>
      <MotionConfig reducedMotion="user">
        <GlobalStyle />
        <Nav />
        <main>
          <Hero />
          <About />
          <Experience />
          <Education />
          <Projects />
          <Skills />
          <Writing />
        </main>
        <Contact />
        <BackToTop />
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
