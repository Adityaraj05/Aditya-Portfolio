import styled from "styled-components";
import { Section, Reveal, Stagger, StaggerItem, Scramble } from "./ui";
import { mediaQueries } from "./Themes";
import { about, stats, profile } from "../data/profile";
import photo from "../assets/Images/adiitya.webp";

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: 4rem;
  align-items: center;

  ${mediaQueries(56)`
    grid-template-columns: 1fr;
    gap: 3rem;
  `}
`;

const PhotoWrap = styled.figure`
  position: relative;
  max-width: 24rem;
  margin-bottom: 2rem;

  ${mediaQueries(56)`max-width: 20rem;`}
`;

const Photo = styled.div`
  aspect-ratio: 4 / 5;
  border-radius: 24px;
  overflow: hidden;
  background: linear-gradient(160deg, #dbeafe, #eef2ff);
  border: 1px solid ${(p) => p.theme.border};
  box-shadow: ${(p) => p.theme.shadowLg};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 20%;
  }
`;

const PhotoBadge = styled.figcaption`
  position: absolute;
  right: -1.5rem;
  bottom: -2rem;
  max-width: 15rem;
  padding: 0.9rem 1.1rem;
  border-radius: 16px;
  background: ${(p) => p.theme.surface};
  border: 1px solid ${(p) => p.theme.border};
  box-shadow: ${(p) => p.theme.shadowLg};

  small {
    display: block;
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${(p) => p.theme.accent};
  }
  strong {
    display: block;
    margin-top: 0.2rem;
    font-size: 0.95rem;
    line-height: 1.3;
    color: ${(p) => p.theme.navy};
  }
  span {
    display: block;
    margin-top: 0.15rem;
    font-size: 0.8rem;
    color: ${(p) => p.theme.textFaint};
  }

  ${mediaQueries(30)`right: -0.5rem;`}
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  font-size: 1.05rem;
  color: ${(p) => p.theme.textMuted};
`;

const Facts = styled(Stagger)`
  margin-top: 2rem;
  border-radius: 16px;
  border: 1px solid ${(p) => p.theme.border};
  background: ${(p) => p.theme.surface};
  overflow: hidden;

  div {
    display: grid;
    grid-template-columns: 7.5rem minmax(0, 1fr);
    gap: 1rem;
    padding: 0.85rem 1.25rem;
  }
  div + div { border-top: 1px solid ${(p) => p.theme.border}; }

  dt {
    font-size: 0.85rem;
    color: ${(p) => p.theme.textFaint};
  }
  dd {
    font-size: 0.95rem;
    font-weight: 600;
    color: ${(p) => p.theme.navy};
    overflow-wrap: anywhere;
  }
  a {
    color: ${(p) => p.theme.accent};
    text-decoration: none;
    &:hover { text-decoration: underline; }
  }

  ${mediaQueries(30)`div { grid-template-columns: 5.5rem minmax(0, 1fr); padding: 0.8rem 1rem; }`}
`;

const Stats = styled(Stagger)`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 4.5rem;

  ${mediaQueries(56)`grid-template-columns: repeat(2, minmax(0, 1fr));`}

  li {
    height: 100%;
    padding: 1.5rem;
    border-radius: 18px;
    background: ${(p) => p.theme.surface};
    border: 1px solid ${(p) => p.theme.border};
    box-shadow: ${(p) => p.theme.shadow};
  }
  strong {
    display: block;
    font-size: clamp(1.8rem, 1.4rem + 1vw, 2.3rem);
    font-weight: 800;
    letter-spacing: -0.03em;
    line-height: 1.1;
    font-variant-numeric: tabular-nums; /* equal-width digits so the shuffle doesn't wobble */
    color: ${(p) => p.theme.navy};
  }
  li > span {
    display: block;
    margin-top: 0.4rem;
    font-size: 0.88rem;
    line-height: 1.45;
    color: ${(p) => p.theme.textMuted};
  }

  ${mediaQueries(30)`li { padding: 1.15rem; }`}
`;

const About = () => (
  <Section id="about" eyebrow="About me" title={about.title} alt>
    <Grid>
      <Reveal from="left">
        <PhotoWrap>
          <Photo>
            <img src={photo} alt={`Portrait of ${profile.name}`} width={768} height={1052} loading="lazy" decoding="async" />
          </Photo>
          <PhotoBadge>
            <small>{about.badge.kicker}</small>
            <strong>{about.badge.title}</strong>
            <span>{about.badge.sub}</span>
          </PhotoBadge>
        </PhotoWrap>
      </Reveal>

      <Reveal from="right" delay={0.1}>
        <Body>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </Body>
        <Facts forwardedAs="dl" gap={0.08} aria-label="Quick facts">
          {about.facts.map((f) => (
            <StaggerItem as="div" key={f.label}>
              <dt>{f.label}</dt>
              <dd>
                {f.href ? (
                  <a href={f.href} {...(f.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {f.value}
                  </a>
                ) : (
                  f.value
                )}
              </dd>
            </StaggerItem>
          ))}
        </Facts>
      </Reveal>
    </Grid>

    <Stats gap={0.12} aria-label="Highlights">
      {stats.map((s, i) => (
        <StaggerItem key={s.label}>
          <strong>
            <Scramble text={s.value} digits duration={1300} delay={0.15 + i * 0.15} />
          </strong>
          <span>{s.label}</span>
        </StaggerItem>
      ))}
    </Stats>
  </Section>
);

export default About;
