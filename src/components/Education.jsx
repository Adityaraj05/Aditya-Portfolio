import styled from "styled-components";
import { Section, Reveal, Stagger, StaggerItem } from "./ui";
import { mediaQueries } from "./Themes";
import { ScrollTimeline, Entry, EntryHead } from "./Experience";
import { education, certifications } from "../data/profile";

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 2.5rem;
  align-items: start;

  ${mediaQueries(56)`grid-template-columns: 1fr;`}
`;

const Sub = styled.h3`
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${(p) => p.theme.textFaint};
  margin-bottom: 1.25rem;
`;

const Score = styled.p`
  display: inline-block;
  margin-top: 1rem;
  padding: 0.35rem 0.8rem;
  border-radius: 10px;
  background: ${(p) => p.theme.accentTint};
  font-size: 0.88rem;
  font-weight: 600;
  color: ${(p) => p.theme.accent};
`;

const Certs = styled(Stagger)`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding: 1rem 1.2rem;
    border-radius: 14px;
    background: ${(p) => p.theme.surface};
    border: 1px solid ${(p) => p.theme.border};
    box-shadow: ${(p) => p.theme.shadow};
  }
  strong {
    font-size: 0.95rem;
    font-weight: 600;
    line-height: 1.4;
    color: ${(p) => p.theme.navy};
  }
  span {
    flex-shrink: 0;
    font-size: 0.8rem;
    color: ${(p) => p.theme.textMuted};
  }

  ${mediaQueries(30)`li { flex-direction: column; align-items: flex-start; gap: 0.25rem; }`}
`;

const Education = () => (
  <Section id="education" eyebrow="Education" title="Degree & certifications" alt>
    <Grid>
      <Reveal from="left">
        <Sub>Education</Sub>
        <ScrollTimeline>
          {education.map((e) => (
            <li key={e.degree}>
              <Entry>
                <EntryHead>
                  <h3>{e.degree}</h3>
                  <time>{e.period}</time>
                  <p>
                    {e.school} · {e.detail}
                  </p>
                </EntryHead>
                <Score>{e.score}</Score>
              </Entry>
            </li>
          ))}
        </ScrollTimeline>
      </Reveal>
      <Reveal from="right" delay={0.1}>
        <Sub>Certifications</Sub>
        <Certs gap={0.1}>
          {certifications.map((c) => (
            <StaggerItem key={c.name}>
              <strong>{c.name}</strong>
              <span>{c.detail}</span>
            </StaggerItem>
          ))}
        </Certs>
      </Reveal>
    </Grid>
  </Section>
);

export default Education;
