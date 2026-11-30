import { useState } from "react";
import { NavLink } from "react-router";
import { motion } from "motion/react";
import styled, { keyframes } from "styled-components";

import { YinYang } from "./AllSvgs";
import Intro from "./Intro";
import { mediaQueries, texture } from "./Themes";
import PowerButton from "../subComponents/PowerButton";
import SocialIcons from "../subComponents/SocialIcons";
import LogoComponent from "../subComponents/LogoComponent";
import useMediaQuery from "../hooks/useMediaQuery";

const MainContainer = styled(motion.div)`
  ${texture};
  color: ${(props) => props.theme.text};
  width: 100vw;
  height: 100vh;
  position: relative;
  overflow: hidden;

  h2,
  h3,
  h4,
  h5,
  h6 {
    font-family: "Karla", sans-serif;
    font-weight: 500;
  }

  h2 {
    ${mediaQueries(40)`font-size: 1.2em;`};
    ${mediaQueries(30)`font-size: 1em;`};
  }
`;

const Container = styled.div`
  padding: 2rem;
`;

const rotate = keyframes`
  from { transform: rotate(0); }
  to { transform: rotate(360deg); }
`;

const Center = styled.button`
  position: absolute;
  top: ${(props) => (props.$click ? "85%" : "50%")};
  left: ${(props) => (props.$click ? "92%" : "50%")};
  transform: translate(-50%, -50%);
  border: none;
  outline: none;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: all 1s ease;

  & > *:first-child {
    animation: ${rotate} infinite 1.5s linear;
  }
  & > *:last-child {
    display: ${(props) => (props.$click ? "none" : "inline-block")};
    padding-top: 1rem;
  }

  @media only screen and (max-width: 50em) {
    top: ${(props) => (props.$click ? "90%" : "50%")};
    left: ${(props) => (props.$click ? "90%" : "50%")};
    width: ${(props) => (props.$click ? "80px" : "150px")};
    height: ${(props) => (props.$click ? "80px" : "150px")};
  }
  @media only screen and (max-width: 30em) {
    width: ${(props) => (props.$click ? "40px" : "150px")};
    height: ${(props) => (props.$click ? "40px" : "150px")};
  }
`;

const Contact = styled.a`
  color: ${(props) => props.theme.text};
  position: absolute;
  top: 2rem;
  right: calc(1rem + 2vw);
  text-decoration: none;
  z-index: 1;

  @media (max-width: 50em) {
    color: ${(props) => props.theme.text};
  }
`;

const BLOG = styled(NavLink)`
  color: ${(props) => props.theme.text};
  position: absolute;
  top: 50%;
  right: calc(1rem + 2vw);
  transform: rotate(90deg) translate(-50%, -50%);
  z-index: 1;
  text-decoration: none;

  @media (max-width: 50em) {
    top: ${(props) => (props.$click ? "35%" : "50%")};
    color: ${(props) => props.theme.text};
  }
`;

const WORK = styled(NavLink)`
  color: ${(props) => props.theme.text};
  position: absolute;
  top: 50%;
  left: calc(1rem + 2vw);
  transform: translate(-50%, -50%) rotate(-90deg);
  z-index: 1;
  text-decoration: none;

  @media (max-width: 50em) {
    top: ${(props) => (props.$click ? "35%" : "50%")};
  }
`;

const BottomBar = styled.div`
  position: absolute;
  bottom: 1rem;
  left: 0;
  right: 0;
  width: 100%;
  display: flex;
  justify-content: space-evenly;
`;

const ABOUT = styled(NavLink)`
  color: ${(props) => props.theme.text};
  text-decoration: none;
  z-index: 1;

  @media (max-width: 50em) {
    color: ${(props) => props.theme.text};
  }
`;

const SKILLS = styled(NavLink)`
  color: ${(props) => props.theme.text};
  text-decoration: none;
  z-index: 1;
`;

const DarkDiv = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  right: 50%;
  width: ${(props) => (props.$click ? "50%" : "0%")};
  height: ${(props) => (props.$click ? "100%" : "0%")};
  /* Slightly lighter charcoal panel that slides in over the background */
  background: linear-gradient(145deg, #1d1d1e, #131313);
  border-right: 1px solid rgba(252, 246, 244, 0.08);
  transition: height 0.5s ease, width 1s ease 0.5s;
  z-index: 1;

  ${(props) =>
    props.$click
      ? mediaQueries(50)`
          height: 50%;
          right: 0;
          width: 100%;
          transition: width 0.5s ease, height 1s ease 0.5s;
        `
      : mediaQueries(50)`
          height: 0;
          width: 0;
        `};
`;

// Shared drop-in animation for the navigation labels.
const dropIn = (fromY) => ({
  initial: { y: fromY },
  animate: { y: 0 },
  transition: { type: "spring", duration: 1.5, delay: 1 },
  whileHover: { scale: 1.1 },
  whileTap: { scale: 0.9 },
});
const fromTop = dropIn(-200);
const fromBottom = dropIn(200);

/*
Music by Wataboi from Pixabay
https://pixabay.com/music/?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=1167
*/

const Main = () => {
  const [click, setClick] = useState(false);
  const [path, setPath] = useState("");
  const isMobile = useMediaQuery("(max-width: 50em)");

  const exit =
    path === "about" || path === "skills"
      ? { y: "-100%" }
      : { x: path === "work" ? "100%" : "-100%" };

  const yinYangSize = isMobile ? (click ? 80 : 150) : click ? 120 : 200;

  return (
    <MainContainer
      key="modal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={exit}
      transition={{ duration: 0.5 }}
    >
      <DarkDiv $click={click} />
      <Container>
        <LogoComponent theme="dark" />
        <PowerButton />
        <SocialIcons theme="dark" />

        <Center
          type="button"
          $click={click}
          onClick={() => setClick((c) => !c)}
          aria-label={click ? "Hide intro" : "Show intro"}
        >
          <YinYang
            width={yinYangSize}
            height={yinYangSize}
            fill="currentColor"
          />
          <span>click here</span>
        </Center>

        <Contact
          $click={click}
          target="_blank"
          rel="noopener noreferrer"
          href="mailto:adityarajavi05@gmail.com"
        >
          <motion.h3 {...fromTop}>Say hi..</motion.h3>
        </Contact>

        <BLOG $click={click} onClick={() => setPath("blog")} to="/blog">
          <motion.h2 {...fromTop}>Blog</motion.h2>
        </BLOG>

        <WORK $click={click} onClick={() => setPath("work")} to="/work">
          <motion.h2 {...fromTop}>Work</motion.h2>
        </WORK>

        <BottomBar>
          <ABOUT
            $click={click}
            onClick={() => {
              setClick(false);
              setPath("about");
            }}
            to="/about"
          >
            <motion.h2 {...fromBottom}>About.</motion.h2>
          </ABOUT>

          <SKILLS onClick={() => setPath("skills")} to="/skills">
            <motion.h2 {...fromBottom}>My Skills.</motion.h2>
          </SKILLS>
        </BottomBar>
      </Container>

      {click && <Intro />}
    </MainContainer>
  );
};

export default Main;
