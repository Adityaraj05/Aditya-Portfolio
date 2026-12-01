import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import styled from "styled-components";
import { Section, Reveal, Chips, Stagger, StaggerItem, Scramble } from "./ui";
import { mediaQueries } from "./Themes";
import { experience } from "../data/profile";

// Vertical timeline: a rail on the left with a dot per role.
export const Timeline = styled.ol`
  list-style: none;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding-left: 2.25rem;

  &::before {
    content: "";
    position: absolute;
    left: 0.45rem;
    top: 0.5rem;
    bottom: 0.5rem;
    width: 2px;
    background: ${(p) => p.theme.border};
  }

  > li { position: relative; }
  > li::before { z-index: 2; }
  > li::before {
    content: "";
    position: absolute;
    left: -2.25rem;
    top: 1.85rem;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: ${(p) => p.theme.surface};
    border: 4px solid ${(p) => p.theme.accent};
    box-shadow: 0 0 0 4px ${(p) => p.theme.accentTint};
  }

  ${mediaQueries(30)`padding-left: 1.75rem; > li::before { left: -1.75rem; } &::before { left: 0.45rem; }`}
`;

export const Entry = styled.article`
  padding: 1.75rem;
  border-radius: 18px;
  background: ${(p) => p.theme.surface};
  border: 1px solid ${(p) => p.theme.border};
  box-shadow: ${(p) => p.theme.shadow};

  ${mediaQueries(30)`padding: 1.3rem;`}
`;

export const EntryHead = styled.header`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.4rem 1rem;

  h3 {
    font-size: 1.2rem;
    font-weight: 700;
    line-height: 1.3;
    color: ${(p) => p.theme.navy};
  }
  p {
    width: 100%;
    order: 3;
    font-size: 0.95rem;
    font-weight: 500;
    color: ${(p) => p.theme.accent};
  }
  time {
    padding: 0.25rem 0.7rem;
    border-radius: 999px;
    background: ${(p) => p.theme.bgAlt};
    border: 1px solid ${(p) => p.theme.border};
    font-size: 0.8rem;
    font-weight: 500;
    color: ${(p) => p.theme.textMuted};
    white-space: nowrap;
  }
`;

// Accent line that fills the rail as you scroll through the timeline.
const RailWrap = styled.div`
  position: relative;
`;

const RailFill = styled(motion.span)`
  position: absolute;
  z-index: 1;
  left: 0.45rem;
  top: 0.5rem;
  bottom: 0.5rem;
  width: 2px;
  border-radius: 2px;
  background: linear-gradient(${(p) => p.theme.accent}, #6366f1);
  transform-origin: top;
  pointer-events: none;
`;

/** Timeline whose rail fills with scroll progress. */
export const ScrollTimeline = ({ children }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  return (
    <RailWrap ref={ref}>
      <RailFill style={{ scaleY }} aria-hidden="true" />
      <Timeline>{children}</Timeline>
    </RailWrap>
  );
};

const Points = styled(Stagger)`
  list-style: none;
  margin: 1rem 0 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;

  li {
    position: relative;
    padding-left: 1.2rem;
    color: ${(p) => p.theme.textMuted};
    font-size: 0.98rem;

    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 0.62em;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: ${(p) => p.theme.borderStrong};
    }
  }
`;

const Experience = () => (
  <Section
    id="experience"
    eyebrow="Experience"
    title="Where I've shipped"
    lead="From NLP models as an intern to production LLM systems serving agency clients."
  >
    <ScrollTimeline>
      {experience.map((job, i) => (
        <li key={job.company}>
          <Reveal from="right" delay={i * 0.05}>
            <Entry>
              <EntryHead>
                <h3>
                  <Scramble text={job.role} />
                </h3>
                <time>{job.period}</time>
                <p>
                  {job.company} · {job.location}
                </p>
              </EntryHead>
              <Points gap={0.09}>
                {job.points.map((pt) => (
                  <StaggerItem key={pt.slice(0, 24)}>{pt}</StaggerItem>
                ))}
              </Points>
              <Chips aria-label="Stack" items={job.stack} />
            </Entry>
          </Reveal>
        </li>
      ))}
    </ScrollTimeline>
  </Section>
);

export default Experience;
