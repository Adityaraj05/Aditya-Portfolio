import styled from "styled-components";
import { GithubIcon, LinkedInIcon, XIcon, MediumIcon, MailIcon } from "./Icons";
import { profile } from "../data/profile";

// Each network lights up in its own brand colour on hover.
const NETWORKS = [
  { key: "linkedin", label: "LinkedIn", Icon: LinkedInIcon, color: "#0a66c2" },
  { key: "github", label: "GitHub", Icon: GithubIcon, color: "#181717" },
  { key: "medium", label: "Medium", Icon: MediumIcon, color: "#000000" },
  { key: "x", label: "X (Twitter)", Icon: XIcon, color: "#000000" },
];

const List = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;

  a {
    display: grid;
    place-items: center;
    width: ${(p) => (p.$small ? "2.25rem" : "2.6rem")};
    height: ${(p) => (p.$small ? "2.25rem" : "2.6rem")};
    border-radius: 12px;
    background: ${(p) => p.theme.surface};
    border: 1px solid ${(p) => p.theme.border};
    color: ${(p) => p.theme.textMuted};
    font-size: ${(p) => (p.$small ? "1rem" : "1.15rem")};
    transition: color 0.2s ease, background 0.2s ease, border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;

    &:hover {
      color: #fff;
      background: var(--brand);
      border-color: var(--brand);
      transform: translateY(-2px);
      box-shadow: 0 8px 18px rgba(15, 23, 42, 0.15);
    }
  }
`;

const SocialLinks = ({ small = false, withMail = true, ...rest }) => (
  <List $small={small} {...rest}>
    {NETWORKS.map(({ key, label, Icon, color }) => (
      <li key={key}>
        <a
          href={profile.links[key]}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          style={{ "--brand": color }}
        >
          <Icon aria-hidden="true" />
        </a>
      </li>
    ))}
    {withMail && (
      <li>
        <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`} title="Email" style={{ "--brand": "#2563eb" }}>
          <MailIcon aria-hidden="true" />
        </a>
      </li>
    )}
  </List>
);

export default SocialLinks;
