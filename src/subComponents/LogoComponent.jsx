import styled from "styled-components";
import { DarkTheme, mediaQueries } from "../components/Themes";
import resume from "../assets/Aditya_Resume.pdf";

const Logo = styled.a`
  display: inline-block;
  color: ${(props) => (props.$color === "dark" ? DarkTheme.text : DarkTheme.body)};
  font-family: "Pacifico", cursive;
  font-size: 2em;
  font-weight: bold;
  text-decoration: none;
  position: fixed;
  left: 2rem;
  top: 2rem;
  z-index: 3;

  ${mediaQueries(40)`
    font-size: 1.5em;
    left: 1rem;
    top: 2rem;
  `};
`;

// Opens the résumé PDF in a new tab.
const LogoComponent = ({ theme }) => (
  <Logo
    href={resume}
    target="_blank"
    rel="noopener noreferrer"
    $color={theme}
    aria-label="Open résumé"
  >
    AR
  </Logo>
);

export default LogoComponent;
