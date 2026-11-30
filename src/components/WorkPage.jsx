import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import styled, { ThemeProvider } from "styled-components";

import { YinYang } from "./AllSvgs";
import { Work } from "../data/WorkData";
import { DarkTheme, mediaQueries, texture } from "./Themes";

import Card from "../subComponents/Card";
import SocialIcons from "../subComponents/SocialIcons";
import PowerButton from "../subComponents/PowerButton";
import LogoComponent from "../subComponents/LogoComponent";
import BigTitle from "../subComponents/BigTitle";

const Box = styled(motion.div)`
  ${texture};
  position: relative;
  display: flex;
  /* Height scales with the number of cards to drive horizontal scrolling */
  height: ${Work.length * 100}vh;
  overflow-x: hidden;
  overflow-y: auto;
`;

const Main = styled(motion.ul)`
  position: fixed;
  top: 12rem;
  left: calc(10rem + 15vw);
  height: 40vh;
  display: flex;
  flex-wrap: nowrap;
  width: ${Work.length * 25}vw;
  min-width: 100vw;
  will-change: transform;

  ${mediaQueries(50)`
    left: calc(8rem + 15vw);
  `};

  ${mediaQueries(40)`
    top: 30%;
    left: calc(2rem + 15vw);
  `};

  ${mediaQueries(25)`
    left: calc(1rem + 15vw);
    width: ${Work.length * 30}vw;
  `};
`;

const Rotate = styled.span`
  display: block;
  position: fixed;
  right: 1rem;
  bottom: 1rem;
  width: 80px;
  height: 80px;
  z-index: 1;

  ${mediaQueries(40)`
    width: 60px;
    height: 60px;
    svg {
      width: 60px;
      height: 60px;
    }
  `};

  ${mediaQueries(25)`
    width: 50px;
    height: 50px;
    svg {
      width: 50px;
      height: 50px;
    }
  `};
`;

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.5,
      duration: 0.5,
    },
  },
};

const WorkPage = () => {
  const ref = useRef(null);
  const yinyang = useRef(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrolled = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? scrolled / maxScroll : 0;

      // Move cards horizontally in proportion to vertical scroll.
      const translateX =
        progress * ((Work.length * 20 * window.innerWidth) / 100);
      if (ref.current) {
        ref.current.style.transform = `translateX(-${translateX}px)`;
      }
      if (yinyang.current) {
        yinyang.current.style.transform = `rotate(${-scrolled}deg)`;
      }
    };

    // Throttle DOM writes to one per animation frame.
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ThemeProvider theme={DarkTheme}>
      <Box
        key="work"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 1 } }}
        exit={{ opacity: 0, transition: { duration: 0.5 } }}
      >
        <LogoComponent theme="dark" />
        <PowerButton />
        <SocialIcons theme="dark" />

        <Main ref={ref} variants={container} initial="hidden" animate="show">
          {Work.map((d) => (
            <Card key={d.id} data={d} />
          ))}
        </Main>

        <BigTitle text="WORK" top="10%" right="20%" />

        <Rotate ref={yinyang}>
          <YinYang width={80} height={80} fill={DarkTheme.text} />
        </Rotate>
      </Box>
    </ThemeProvider>
  );
};

export default WorkPage;
