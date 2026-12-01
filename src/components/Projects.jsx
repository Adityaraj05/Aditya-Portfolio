import { motion } from "motion/react";
import styled from "styled-components";
import { Section, Reveal, Chips, Scramble } from "./ui";
import { mediaQueries } from "./Themes";
import { ArrowUpRight } from "./Icons";
import { projects } from "../data/profile";

// One tint per card header, cycled.
const TINTS = [
  { bg: "linear-gradient(135deg, #eff6ff, #dbeafe)", fg: "#1d4ed8" },
  { bg: "linear-gradient(135deg, #f5f3ff, #ede9fe)", fg: "#6d28d9" },
  { bg: "linear-gradient(135deg, #ecfdf5, #d1fae5)", fg: "#047857" },
  { bg: "linear-gradient(135deg, #fff7ed, #ffedd5)", fg: "#c2410c" },
  { bg: "linear-gradient(135deg, #f0f9ff, #e0f2fe)", fg: "#0369a1" },
];

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 1.5rem;

  /* 3 featured projects on top (2 cols each), 2 below (3 cols each) */
  & > *:nth-child(-n + 3) { grid-column: span 2; }
  & > *:nth-child(n + 4) { grid-column: span 3; }

  ${mediaQueries(60)`
    grid-template-columns: repeat(2, minmax(0, 1fr));
    & > *:nth-child(n) { grid-column: span 1; }
  `}
  ${mediaQueries(40)`grid-template-columns: 1fr;`}
`;

const Card = styled.article`
  height: 100%;
  display: flex;
  flex-direction: column;
  border-radius: 20px;
  overflow: hidden;
  background: ${(p) => p.theme.surface};
  border: 1px solid ${(p) => p.theme.border};
  box-shadow: ${(p) => p.theme.shadow};
  transition: box-shadow 0.25s ease, transform 0.25s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: ${(p) => p.theme.shadowLg};
  }
`;

const Header = styled.header`
  position: relative;
  min-height: 7.5rem;
  padding: 1.25rem 1.5rem;
  background: ${(p) => p.$tint.bg};
  overflow: hidden;

  span {
    display: inline-block;
    padding: 0.3rem 0.75rem;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.75);
    font-size: 0.75rem;
    font-weight: 600;
    color: ${(p) => p.$tint.fg};
  }

  b {
    position: absolute;
    right: 1rem;
    bottom: -1.4rem;
    font-size: 6.5rem;
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.05em;
    color: ${(p) => p.$tint.fg};
    user-select: none;
  }
`;

const Body = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: 1.5rem;

  ${mediaQueries(30)`padding: 1.25rem;`}
`;

const Type = styled.p`
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${(p) => p.theme.textFaint};
`;

const Name = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.25;
  color: ${(p) => p.theme.navy};
`;

const Summary = styled.p`
  color: ${(p) => p.theme.textMuted};
  font-size: 0.95rem;
`;

const Outcome = styled.p`
  display: flex;
  gap: 0.55rem;
  font-size: 0.92rem;
  font-weight: 500;
  color: ${(p) => p.theme.navy};

  &::before {
    content: "✓";
    flex-shrink: 0;
    display: grid;
    place-items: center;
    width: 1.3rem;
    height: 1.3rem;
    margin-top: 0.1rem;
    border-radius: 50%;
    background: #dcfce7;
    color: #15803d;
    font-size: 0.72rem;
    font-weight: 700;
  }
`;

const Footer = styled.div`
  margin-top: auto;
  padding-top: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  padding-top: 1rem;
  border-top: 1px solid ${(p) => p.theme.border};
  font-size: 0.88rem;
`;

const LinkOut = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-weight: 600;
  color: ${(p) => p.theme.accent};
  text-decoration: none;
  &:hover { text-decoration: underline; }
`;

const Private = styled.span`
  color: ${(p) => p.theme.textFaint};
`;

const Projects = () => (
  <Section
    id="projects"
    eyebrow="Selected work"
    title="Projects with measurable outcomes"
    lead="Client systems running in production, plus open-source builds you can read."
  >
    <Grid>
      {projects.map((p, i) => (
        <Reveal key={p.name} from="scale" delay={(i % 3) * 0.12} style={{ height: "100%" }}>
          <Card>
            <Header $tint={TINTS[i % TINTS.length]}>
              <span>{p.category}</span>
              <motion.b
                aria-hidden="true"
                initial={{ x: 60, opacity: 0 }}
                whileInView={{ x: 0, opacity: 0.12 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.25 + (i % 3) * 0.12, ease: "easeOut" }}
              >
                {String(i + 1).padStart(2, "0")}
              </motion.b>
            </Header>
            <Body>
              <Type>{p.type}</Type>
              <Name>
                <Scramble text={p.name} delay={(i % 3) * 0.12} />
              </Name>
              <Summary>{p.summary}</Summary>
              <Outcome>{p.outcome}</Outcome>
              <Footer>
                <Chips aria-label="Stack" items={p.stack} />
                <Links>
                  {p.links.length > 0 ? (
                    p.links.map((l) => (
                      <LinkOut key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                        {l.label} <ArrowUpRight aria-hidden="true" />
                      </LinkOut>
                    ))
                  ) : (
                    <Private>Client work · code private</Private>
                  )}
                </Links>
              </Footer>
            </Body>
          </Card>
        </Reveal>
      ))}
    </Grid>
  </Section>
);

export default Projects;
