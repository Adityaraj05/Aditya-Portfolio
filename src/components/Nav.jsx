import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import styled from "styled-components";
import { mediaQueries } from "./Themes";
import { profile } from "../data/profile";

const LINKS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "writing", label: "Writing" },
];

const Progress = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, ${(p) => p.theme.accent}, #6366f1);
  transform-origin: 0 50%;
  z-index: 60;
`;

const Bar = styled.header`
  position: fixed;
  top: 1rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 50;
  width: min(64rem, calc(100% - 2rem));
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.5rem 0.5rem 0.5rem 0.6rem;
  border-radius: 999px;
  font-family: ${(p) => p.theme.fontHeading};
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(14px) saturate(160%);
  -webkit-backdrop-filter: blur(14px) saturate(160%);
  border: 1px solid ${(p) => p.theme.border};
  box-shadow: ${(p) => (p.$scrolled ? p.theme.shadowLg : p.theme.shadow)};
  transition: box-shadow 0.3s ease;
`;

const Brand = styled.a`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.98rem;
  color: ${(p) => p.theme.navy};

  span:first-child {
    display: grid;
    place-items: center;
    width: 2.4rem;
    height: 2.4rem;
    border-radius: 50%;
    background: ${(p) => p.theme.navy};
    color: #fff;
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.04em;
  }

  ${mediaQueries(26)`span:last-child { display: none; }`}
`;

const Links = styled.nav`
  display: flex;
  gap: 0.2rem;

  a {
    padding: 0.5rem 0.95rem;
    border-radius: 999px;
    font-size: 0.9rem;
    font-weight: 500;
    color: ${(p) => p.theme.textMuted};
    text-decoration: none;
    transition: color 0.2s ease, background 0.2s ease;

    &:hover { color: ${(p) => p.theme.navy}; }

    &[aria-current="true"] {
      color: ${(p) => p.theme.navy};
      background: ${(p) => p.theme.bgAlt};
      box-shadow: inset 0 0 0 1px ${(p) => p.theme.border};
    }
  }

  ${mediaQueries(60)`display: none;`}
`;

const Cta = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.62rem 1.15rem;
  border-radius: 999px;
  background: ${(p) => p.theme.navy};
  color: #fff;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.2s ease;

  &:hover { background: #1e293b; }
`;

/**
 * Active section = the last one whose top has passed 40% of the viewport.
 * At the very bottom of the page the last section wins (short sections like
 * Writing never reach the middle otherwise); above the first section, none.
 */
const useActiveSection = (ids) => {
  const [active, setActive] = useState(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      if (atBottom) current = ids[ids.length - 1];
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids]);

  return active;
};

const IDS = LINKS.map((l) => l.id);

const Nav = () => {
  const { scrollYProgress, scrollY } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(IDS);

  useEffect(() => scrollY.on("change", (y) => setScrolled(y > 24)), [scrollY]);

  return (
    <>
      <Progress style={{ scaleX }} aria-hidden="true" />
      <Bar $scrolled={scrolled}>
        <Brand href="#top" aria-label={`${profile.name}, back to top`}>
          <span>{profile.initials}</span>
          <span>{profile.name}</span>
        </Brand>

        <Links aria-label="Sections">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} aria-current={active === l.id ? "true" : undefined}>
              {l.label}
            </a>
          ))}
        </Links>

        <Cta href="#contact">Contact →</Cta>
      </Bar>
    </>
  );
};

export default Nav;
