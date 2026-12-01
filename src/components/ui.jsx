// Shared layout primitives used by every section.
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import styled from "styled-components";
import { mediaQueries } from "./Themes";

export const Container = styled.div`
  width: 100%;
  max-width: 72rem;
  margin: 0 auto;
  padding: 0 2rem;

  ${mediaQueries(40)`padding: 0 1.25rem;`}
`;

const SectionWrap = styled.section`
  position: relative;
  overflow-x: clip; /* keep sideways slide-ins from widening the page */
  padding: 6rem 0;
  background: ${(p) => (p.$alt ? p.theme.bgAltGlass : "transparent")};
  border-top: 1px solid ${(p) => p.theme.border};

  /* "+" registration marks where the section rule meets the layout guides */
  &::before,
  &::after {
    content: "";
    position: absolute;
    top: -6px;
    width: 11px;
    height: 11px;
    background:
      linear-gradient(${(p) => p.theme.textFaint}, ${(p) => p.theme.textFaint}) center / 1px 100% no-repeat,
      linear-gradient(${(p) => p.theme.textFaint}, ${(p) => p.theme.textFaint}) center / 100% 1px no-repeat;
    pointer-events: none;
  }
  &::before { left: calc(50% - ${(p) => p.theme.guide} - 5px); }
  &::after { left: calc(50% + ${(p) => p.theme.guide} - 5px); }

  ${mediaQueries(76)`&::before, &::after { display: none; }`}

  ${mediaQueries(40)`padding: 4.25rem 0;`}
`;

export const Eyebrow = styled.p`
  font-family: ${(p) => p.theme.fontHeading};
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${(p) => p.theme.accent};
  margin-bottom: 0.85rem;

  &::before {
    content: "";
    width: 1.5rem;
    height: 2px;
    border-radius: 2px;
    background: currentColor;
  }
`;

const Heading = styled.h2`
  font-family: ${(p) => p.theme.fontHeading};
  font-size: clamp(1.85rem, 1.2rem + 1.8vw, 2.75rem);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.025em;
  color: ${(p) => p.theme.navy};
  max-width: 26ch;
`;

const Lead = styled.p`
  margin-top: 0.9rem;
  max-width: 60ch;
  color: ${(p) => p.theme.textMuted};
`;

const Head = styled.div`
  margin-bottom: 3rem;
  ${mediaQueries(40)`margin-bottom: 2.25rem;`}
`;

const OFFSETS = {
  up: { y: 32 },
  left: { x: -48 },
  right: { x: 48 },
  scale: { scale: 0.92, y: 16 },
};

/** Animate in once when scrolled into view. `from`: up | left | right | scale. */
export const Reveal = ({ children, delay = 0, from = "up", ...rest }) => (
  <motion.div
    initial={{ opacity: 0, ...OFFSETS[from] }}
    whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    {...rest}
  >
    {children}
  </motion.div>
);

/** Parent that reveals its <StaggerItem> children one after another. */
const staggerParent = (gap) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap } },
});
const staggerChild = {
  hidden: { opacity: 0, y: 14, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
};

export const Stagger = ({ as = "ul", gap = 0.05, children, ...rest }) => {
  const Tag = motion[as];
  return (
    <Tag initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }} variants={staggerParent(gap)} {...rest}>
      {children}
    </Tag>
  );
};

export const StaggerItem = ({ as = "li", children, ...rest }) => {
  const Tag = motion[as];
  return (
    <Tag variants={staggerChild} {...rest}>
      {children}
    </Tag>
  );
};

export const Section = ({ id, eyebrow, title, lead, alt = false, children }) => (
  <SectionWrap id={id} aria-labelledby={`${id}-title`} $alt={alt}>
    <Container>
      <Reveal>
        <Head>
          <Eyebrow>
            <Scramble text={eyebrow} duration={600} />
          </Eyebrow>
          <Heading id={`${id}-title`}>
            <Scramble text={title} delay={0.1} />
          </Heading>
          {lead && <Lead>{lead}</Lead>}
        </Head>
      </Reveal>
      {children}
    </Container>
  </SectionWrap>
);

export const Card = styled.div`
  background: ${(p) => p.theme.surface};
  border: 1px solid ${(p) => p.theme.border};
  border-radius: 18px;
  padding: 1.75rem;
  box-shadow: ${(p) => p.theme.shadow};
  transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease;

  &:hover {
    border-color: ${(p) => p.theme.borderStrong};
    box-shadow: ${(p) => p.theme.shadowLg};
    transform: translateY(-2px);
  }

  ${mediaQueries(30)`padding: 1.35rem;`}
`;

const ChipList = styled(Stagger)`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;

  li {
    font-size: 0.8rem;
    font-weight: 500;
    line-height: 1.4;
    padding: 0.28rem 0.7rem;
    border-radius: 999px;
    color: ${(p) => p.theme.textMuted};
    background: ${(p) => p.theme.bgAlt};
    border: 1px solid ${(p) => p.theme.border};
  }
`;

export const Button = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem 1.4rem;
  border-radius: 12px;
  font-family: ${(p) => p.theme.fontHeading};
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  white-space: nowrap;
  transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;

  svg { width: 17px; height: 17px; }

  ${(p) =>
    p.$variant === "ghost"
      ? `
    color: ${p.theme.navy};
    background: ${p.theme.surface};
    border: 1px solid ${p.theme.borderStrong};
    &:hover { border-color: ${p.theme.navy}; transform: translateY(-1px); }
  `
      : `
    color: #fff;
    background: ${p.theme.navy};
    border: 1px solid ${p.theme.navy};
    box-shadow: 0 8px 20px rgba(15, 23, 42, 0.18);
    &:hover { background: #1e293b; transform: translateY(-1px); box-shadow: 0 12px 26px rgba(15, 23, 42, 0.24); }
  `}
`;

/** Tag list whose chips pop in one by one. Pass `items`. */
export const Chips = ({ items, ...rest }) => (
  <ChipList gap={0.035} {...rest}>
    {items.map((item) => (
      <StaggerItem key={item}>{item}</StaggerItem>
    ))}
  </ChipList>
);

/* ---------- scramble reveal ---------- */

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#%&*+<>/";

const DIGITS = "0123456789";

/**
 * Keep the first `settled` characters and randomise the rest. Spaces stay put;
 * in digit mode only digits change, so "99.5%" keeps its "." and "%".
 */
const shuffle = (text, settled, digits = false) => {
  let out = "";
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const keep = i < settled || ch === " " || (digits && !/[0-9]/.test(ch));
    const pool = digits ? DIGITS : GLYPHS;
    out += keep ? ch : pool[(Math.random() * pool.length) | 0];
  }
  return out;
};

const ScrambleWrap = styled.span`
  position: relative;
  display: inline-block;

  /* The real text keeps the layout fixed while the overlay shuffles */
  > .final { opacity: ${(p) => (p.$done ? 1 : 0)}; }
  > .live {
    position: absolute;
    inset: 0;
    display: ${(p) => (p.$done ? "none" : "block")};
  }
`;

/**
 * Text that shuffles through random characters when it scrolls into view,
 * then settles left to right into the real string. Screen readers get the
 * real text only.
 */
export const Scramble = ({ text, delay = 0, duration = 900, digits = false }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [live, setLive] = useState(() => (reduce ? text : shuffle(text, 0, digits)));
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!inView) return undefined;
    if (reduce) {
      setDone(true);
      return undefined;
    }
    const start = Date.now() + delay * 1000;
    const id = setInterval(() => {
      const p = Math.min(1, Math.max(0, Date.now() - start) / duration);
      setLive(shuffle(text, Math.floor(p * text.length), digits));
      if (p === 1) {
        clearInterval(id);
        setDone(true);
      }
    }, 40);
    return () => clearInterval(id);
  }, [inView, reduce, text, delay, duration, digits]);

  return (
    <ScrambleWrap ref={ref} $done={done}>
      <span className="final">{text}</span>
      <span className="live" aria-hidden="true">
        {live}
      </span>
    </ScrambleWrap>
  );
};
