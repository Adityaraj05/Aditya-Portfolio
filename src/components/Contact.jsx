import styled from "styled-components";
import { Container, Reveal, Button, Scramble } from "./ui";
import { mediaQueries } from "./Themes";
import { MailIcon, DownloadIcon, LinkedInIcon } from "./Icons";
import SocialLinks from "./SocialLinks";
import { profile } from "../data/profile";
import resume from "../assets/Aditya_Resume.pdf";

const Wrap = styled.section`
  padding: 3rem 0 5.5rem; /* room so the back-to-top button never covers the footer icons */
`;

const Panel = styled.div`
  position: relative;
  overflow: hidden;
  text-align: center;
  padding: 4.5rem 2rem;
  border-radius: 28px;
  color: #fff;
  background:
    radial-gradient(40rem 20rem at 15% 0%, rgba(59, 130, 246, 0.35), transparent 65%),
    radial-gradient(30rem 20rem at 90% 100%, rgba(99, 102, 241, 0.3), transparent 65%),
    ${(p) => p.theme.navy};
  box-shadow: ${(p) => p.theme.shadowLg};

  ${mediaQueries(30)`padding: 3rem 1.25rem; border-radius: 22px;`}

  > p:first-child {
    display: inline-block;
    padding: 0.35rem 0.85rem;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.15);
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #bfdbfe;
  }

  h2 {
    margin: 1.1rem auto 1rem;
    max-width: 20ch;
    font-size: clamp(2rem, 1.3rem + 2.4vw, 3.2rem);
    font-weight: 800;
    line-height: 1.1;
    letter-spacing: -0.03em;
  }
`;

const Lead = styled.p`
  max-width: 50ch;
  margin: 0 auto;
  color: #cbd5e1;
`;

const Ctas = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 2.25rem;

  a:first-child {
    background: #fff;
    color: ${(p) => p.theme.navy};
    border-color: #fff;
    &:hover { background: #e2e8f0; }
  }
  a + a {
    background: transparent;
    color: #fff;
    border-color: rgba(255, 255, 255, 0.3);
    &:hover { border-color: #fff; }
  }

  ${mediaQueries(30)`a:first-child { white-space: normal; overflow-wrap: anywhere; }`}
`;

const Footer = styled.footer`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 2.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid ${(p) => p.theme.border};
  font-size: 0.88rem;
  color: ${(p) => p.theme.textFaint};

  align-items: center;
`;

const Contact = () => (
  <Wrap id="contact" aria-labelledby="contact-title">
    <Container>
      <Reveal from="scale">
        <Panel>
          <p>Open to AI engineering roles</p>
          <h2 id="contact-title">
            <Scramble text="Hiring for AI engineering? Let's talk." delay={0.2} />
          </h2>
          <Lead>
            I'm looking for roles building LLM products: RAG, agents and evaluation. Email is the fastest way to
            reach me.
          </Lead>
          <Ctas>
            <Button href={`mailto:${profile.email}`}>
              <MailIcon /> {profile.email}
            </Button>
            <Button href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedInIcon /> LinkedIn
            </Button>
            <Button href={resume} download="Aditya_Raj_Resume.pdf">
              <DownloadIcon /> Résumé
            </Button>
          </Ctas>
        </Panel>
      </Reveal>

      <Footer>
        <span>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </span>
        <SocialLinks small withMail={false} aria-label="Social profiles" />
      </Footer>
    </Container>
  </Wrap>
);

export default Contact;
