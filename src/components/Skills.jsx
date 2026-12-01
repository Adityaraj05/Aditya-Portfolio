import styled from "styled-components";
import { Section, Reveal, Card, Chips, Scramble } from "./ui";
import { mediaQueries } from "./Themes";
import { skills } from "../data/profile";

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;

  ${mediaQueries(60)`grid-template-columns: repeat(2, minmax(0, 1fr));`}
  ${mediaQueries(40)`grid-template-columns: 1fr;`}
`;

const Group = styled(Card)`
  height: 100%;

  header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1rem;
  }

  i {
    display: grid;
    place-items: center;
    width: 2.25rem;
    height: 2.25rem;
    border-radius: 10px;
    background: ${(p) => p.theme.accentTint};
    color: ${(p) => p.theme.accent};
    font-style: normal;
    font-size: 0.8rem;
    font-weight: 700;
  }

  h3 {
    font-size: 1.05rem;
    font-weight: 700;
    color: ${(p) => p.theme.navy};
  }
`;

const Skills = () => (
  <Section
    id="skills"
    eyebrow="Skills"
    title="The toolkit behind the work"
    lead="Weighted towards what an AI engineer ships with: agents, retrieval, evaluation and the APIs around them."
    alt
  >
    <Grid>
      {skills.map((s, i) => (
        <Reveal key={s.group} from="scale" delay={(i % 3) * 0.1} style={{ height: "100%" }}>
          <Group>
            <header>
              <i aria-hidden="true">{String(i + 1).padStart(2, "0")}</i>
              <h3>
                <Scramble text={s.group} delay={(i % 3) * 0.1} duration={700} />
              </h3>
            </header>
            <Chips items={s.items} />
          </Group>
        </Reveal>
      ))}
    </Grid>
  </Section>
);

export default Skills;
