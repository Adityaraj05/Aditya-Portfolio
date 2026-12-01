import styled from "styled-components";
import { Section, Reveal } from "./ui";
import { mediaQueries } from "./Themes";
import { ArrowUpRight } from "./Icons";
import { writing, profile } from "../data/profile";

const Grid = styled.ul`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;

  ${mediaQueries(60)`grid-template-columns: 1fr;`}
`;

const Item = styled.li`
  a,
  .static {
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
    padding: 1.5rem;
    border-radius: 18px;
    background: ${(p) => p.theme.surface};
    border: 1px solid ${(p) => p.theme.border};
    box-shadow: ${(p) => p.theme.shadow};
    text-decoration: none;
    transition: box-shadow 0.25s ease, transform 0.25s ease, border-color 0.25s ease;
  }

  a:hover {
    transform: translateY(-2px);
    border-color: ${(p) => p.theme.borderStrong};
    box-shadow: ${(p) => p.theme.shadowLg};
  }
  a:hover h3 { color: ${(p) => p.theme.accent}; }
`;

const Meta = styled.p`
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  font-size: 0.8rem;
  color: ${(p) => p.theme.textFaint};

  span:first-child {
    padding: 0.2rem 0.6rem;
    border-radius: 999px;
    background: ${(p) => p.theme.accentTint};
    color: ${(p) => p.theme.accent};
    font-weight: 600;
  }
`;

const Title = styled.h3`
  font-size: 1.08rem;
  font-weight: 700;
  line-height: 1.4;
  color: ${(p) => p.theme.navy};
  transition: color 0.2s ease;
`;

const Source = styled.span`
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.88rem;
  font-weight: 600;
  color: ${(p) => p.theme.textMuted};
`;

const More = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-top: 1.75rem;
  font-weight: 600;
  color: ${(p) => p.theme.accent};
  text-decoration: none;
  &:hover { text-decoration: underline; }
`;

const Writing = () => (
  <Section id="writing" eyebrow="Writing" title="Articles & research">
    <Grid>
      {writing.map((w, i) => {
        const content = (
          <>
            <Meta>
              <span>{w.kind}</span>
              <span>{w.date}</span>
            </Meta>
            <Title>{w.title}</Title>
            <Source>
              {w.href ? "Read on " : ""}
              {w.source}
              {w.href && <ArrowUpRight aria-hidden="true" />}
            </Source>
          </>
        );
        return (
          <Item key={w.title}>
            <Reveal from={["left", "up", "right"][i % 3]} delay={i * 0.1} style={{ height: "100%" }}>
              {w.href ? (
                <a href={w.href} target="_blank" rel="noopener noreferrer">
                  {content}
                </a>
              ) : (
                <div className="static">{content}</div>
              )}
            </Reveal>
          </Item>
        );
      })}
    </Grid>
    <More href={profile.links.medium} target="_blank" rel="noopener noreferrer">
      All articles on Medium <ArrowUpRight aria-hidden="true" />
    </More>
  </Section>
);

export default Writing;
