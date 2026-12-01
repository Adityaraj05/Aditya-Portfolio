import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import styled, { keyframes } from "styled-components";

import { Container, Button } from "./ui";
import { mediaQueries } from "./Themes";
import { DownloadIcon, ArrowRight } from "./Icons";
import SocialLinks from "./SocialLinks";
import { profile, codeCard } from "../data/profile";
import resume from "../assets/Aditya_Resume.pdf";

const Wrap = styled.section`
  position: relative;
  isolation: isolate;
  padding: 9.5rem 0 6rem;

  /* One soft pool of light behind the code card, fading out before the next section */
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background:
      radial-gradient(42rem 30rem at 78% 42%, rgba(37, 99, 235, 0.09), transparent 70%),
      radial-gradient(28rem 20rem at 62% 70%, rgba(99, 102, 241, 0.06), transparent 70%);
    pointer-events: none;
  }

  ${mediaQueries(40)`padding: 7.5rem 0 4rem;`}
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 4rem;
  align-items: center;

  ${mediaQueries(60)`
    grid-template-columns: minmax(0, 1fr);
    gap: 3.5rem;
  `}
`;

const Pill = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.4rem 0.9rem 0.4rem 0.75rem;
  border-radius: 999px;
  background: ${(p) => p.theme.surface};
  border: 1px solid ${(p) => p.theme.border};
  box-shadow: ${(p) => p.theme.shadow};
  font-size: 0.85rem;
  font-weight: 500;
  color: ${(p) => p.theme.textMuted};

  i {
    position: relative;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${(p) => p.theme.accent};
  }
  i::after {
    content: "";
    position: absolute;
    inset: -4px;
    border-radius: 50%;
    background: ${(p) => p.theme.accent};
    opacity: 0.25;
    animation: ${keyframes`0%{transform:scale(.6);opacity:.35}100%{transform:scale(1.8);opacity:0}`} 1.8s ease-out infinite;
  }
`;

const Name = styled.h1`
  font-size: clamp(2.9rem, 1.8rem + 4.4vw, 5.25rem);
  font-weight: 800;
  line-height: 1.02;
  letter-spacing: -0.035em;
  color: ${(p) => p.theme.navy};
  margin: 1.4rem 0 1.4rem;

  span {
    display: block;
    color: ${(p) => p.theme.textFaint};
  }
`;

const Intro = styled.p`
  max-width: 54ch;
  font-size: 1.08rem;
  color: ${(p) => p.theme.textMuted};
`;

const Ctas = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin-top: 2.25rem;
`;

const Socials = styled.div`
  margin-top: 2rem;
`;

/* ---------- code editor card ---------- */

const Stage = styled(motion.div)`
  position: relative;
  padding: 1.5rem 0;
  ${mediaQueries(40)`padding: 1rem 0 2.5rem;`}
`;

const Editor = styled.div`
  position: relative;
  border-radius: 18px;
  background: #0b1220;
  border: 1px solid #1e293b;
  box-shadow: 0 40px 80px rgba(15, 23, 42, 0.28), 0 0 0 6px rgba(255, 255, 255, 0.6);
  overflow: hidden;
`;

const EditorTop = styled.div`
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.85rem 1rem;
  background: #111a2e;
  border-bottom: 1px solid #1e293b;

  b {
    width: 11px;
    height: 11px;
    border-radius: 50%;
  }
  b:nth-child(1) { background: #f87171; }
  b:nth-child(2) { background: #fbbf24; }
  b:nth-child(3) { background: #34d399; }

  span {
    margin-left: 0.75rem;
    padding: 0.2rem 0.7rem;
    border-radius: 6px;
    background: #0b1220;
    font-family: ${(p) => p.theme.fontMono};
    font-size: 0.75rem;
    color: #94a3b8;
  }
`;

const Code = styled.pre`
  margin: 0;
  padding: 1.1rem 1.1rem 1.4rem 0;
  font-family: ${(p) => p.theme.fontMono};
  font-size: 0.82rem;
  line-height: 1.75;
  color: #cbd5e1;
  overflow-x: auto;
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }
  min-height: 23rem;

  ${mediaQueries(30)`font-size: 0.72rem; min-height: 20rem;`}

  div { display: flex; white-space: pre; }
  em {
    flex: 0 0 2.6rem;
    padding-right: 1rem;
    text-align: right;
    font-style: normal;
    color: #475569;
    user-select: none;
  }
  .kw { color: #c084fc; }
  .key { color: #7dd3fc; }
  .str { color: #86efac; }
  .op { color: #cbd5e1; }
`;

const blink = keyframes`50% { opacity: 0; }`;
const Caret = styled.span`
  display: inline-block;
  width: 7px;
  height: 1.05em;
  margin-left: 1px;
  translate: 0 0.18em;
  background: #60a5fa;
  animation: ${blink} 1s steps(1) infinite;
`;

const float = keyframes`0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); }`;
const Badge = styled.span`
  position: absolute;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.5rem 0.85rem;
  border-radius: 12px;
  background: ${(p) => p.theme.surface};
  border: 1px solid ${(p) => p.theme.border};
  box-shadow: ${(p) => p.theme.shadowLg};
  font-size: 0.82rem;
  font-weight: 600;
  color: ${(p) => p.theme.navy};
  animation: ${float} 5s ease-in-out infinite;
  animation-delay: ${(p) => p.$delay}s;

  &::before {
    content: "";
    width: 8px;
    height: 8px;
    border-radius: 3px;
    background: ${(p) => p.$color};
  }
`;

const BADGE_POS = [
  { top: "-0.25rem", right: "-1rem", color: "#22c55e" },
  { top: "38%", left: "-2rem", color: "#2563eb" },
  { bottom: "0.25rem", right: "8%", color: "#f59e0b" },
  { bottom: "26%", right: "-2rem", color: "#a855f7" },
];

const BadgeLayer = styled.div`
  ${mediaQueries(40)`
    span:nth-child(2), span:nth-child(4) { display: none; }
  `}
  ${mediaQueries(30)`
    span { font-size: 0.75rem; }
    span:nth-child(1) { right: 0.25rem; }
  `}
`;

const TOTAL = codeCard.lines.reduce((n, line) => n + line.reduce((m, [, t]) => m + t.length, 0), 0);

/** Reveal the profile object character by character. */
const useTyping = (total, speed = 22) => {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(reduce ? total : 0);

  useEffect(() => {
    if (reduce) {
      setCount(total);
      return undefined;
    }
    setCount(0);
    let id;
    const start = setTimeout(() => {
      id = setInterval(() => {
        setCount((c) => {
          if (c >= total) {
            clearInterval(id);
            return c;
          }
          return c + 2;
        });
      }, speed);
    }, 500);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, [reduce, total, speed]);

  return Math.min(count, total);
};

const CodeCard = () => {
  const count = useTyping(TOTAL);

  // Slice tokens so only the first `count` characters render.
  const rendered = useMemo(() => {
    let left = count;
    let caretLine = 0;
    const out = codeCard.lines.map((line, i) => {
      const parts = [];
      for (const [cls, text] of line) {
        if (left <= 0) break;
        const shown = text.slice(0, left);
        left -= shown.length;
        parts.push(
          <span key={parts.length} className={cls}>
            {shown}
          </span>
        );
      }
      if (parts.length) caretLine = i;
      return parts;
    });
    return { out, caretLine };
  }, [count]);

  return (
    <Editor role="img" aria-label={`Code card describing ${profile.name}, ${profile.role}`}>
      <EditorTop>
        <b />
        <b />
        <b />
        <span>{codeCard.file}</span>
      </EditorTop>
      <Code aria-hidden="true">
        {rendered.out.map((parts, i) => (
          <div key={i}>
            <em>{i + 1}</em>
            <span>
              {parts}
              {i === rendered.caretLine && <Caret />}
            </span>
          </div>
        ))}
      </Code>
    </Editor>
  );
};

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" },
});

const Hero = () => (
  <Wrap id="top">
    <Container>
      <Grid>
        <motion.div {...fadeUp(0)}>
          <Pill>
            <i aria-hidden="true" /> Based in {profile.location}
          </Pill>
          <Name>
            {profile.name}
            <span>{profile.role}</span>
          </Name>
          <Intro>{profile.intro}</Intro>

          <Ctas>
            <Button href="#projects">
              View my work <ArrowRight />
            </Button>
            <Button $variant="ghost" href={resume} download="Aditya_Raj_Resume.pdf">
              <DownloadIcon /> Résumé
            </Button>
          </Ctas>

          <Socials>
            <SocialLinks />
          </Socials>
        </motion.div>

        <Stage {...fadeUp(0.15)}>
          <CodeCard />
          <BadgeLayer aria-hidden="true">
            {codeCard.badges.map((b, i) => {
              const { color, ...pos } = BADGE_POS[i % BADGE_POS.length];
              return (
                <Badge key={b} style={pos} $color={color} $delay={i * 0.7}>
                  {b}
                </Badge>
              );
            })}
          </BadgeLayer>
        </Stage>
      </Grid>
    </Container>
  </Wrap>
);

export default Hero;
