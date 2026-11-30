import { motion } from "motion/react";
import styled from "styled-components";
import Me from "../assets/Images/adiitya.png";
import { mediaQueries } from "./Themes";
import useMediaQuery from "../hooks/useMediaQuery";

const Box = styled(motion.div)`
  width: 55vw;
  display: flex;
  border: 1px solid ${(props) => `rgba(${props.theme.textRgba}, 0.25)`};
  background: rgba(17, 17, 17, 0.6);
  backdrop-filter: blur(6px);

  z-index: 1;

  position: absolute;
  left: 50%;
  top: 50%;
  right: 0;
  transform: translate(-50%, -50%);

  ${mediaQueries(1200)`
    width: 65vw;
  `};

  ${mediaQueries(60)`
    width: 70vw;
  `};

  ${mediaQueries(50)`
    width: 70vw;
    flex-direction: column;
    justify-content: flex-start;
    align-items: stretch;
  `};

  ${mediaQueries(40)`
    width: 75vw;
  `};

  ${mediaQueries(30)`
    width: 80vw;
  `};
  
  ${mediaQueries(20)`
    width: 85vw;
  `};
`;

const SubBox = styled.div`
  width: 50%;
  position: relative;
  display: flex;
  overflow: hidden;
  
  .pic {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    transform: scale(1.43);
    transform-origin: top center;
  }
  
  ${mediaQueries(50)`
    width: 100%;
    height: 50%;
    flex: 0 0 50%;

    .pic {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 20%;
      transform: none;
    }
  `};
`;

const Text = styled(motion.div)`
  font-size: calc(1rem + 1.5vw);
  color: ${(props) => props.theme.text};
  padding: 2rem;
  cursor: pointer;

  display: flex;
  flex-direction: column;
  justify-content: space-evenly;

  h1,
  h3,
  h6 {
    margin: 0;
  }

  & > *:last-child {
    color: ${(props) => `rgba(${props.theme.textRgba},0.6)`};
    font-size: calc(0.5rem + 1.5vw);
    font-weight: 300;

    ${mediaQueries(50)`
      font-size: calc(0.55rem + 0.8vw);
      line-height: 1.35;
    `};

    ${mediaQueries(40)`
      font-size: calc(0.5rem + 0.9vw);
    `};
  }

  ${mediaQueries(50)`
    width: 100%;
    height: 100%;
    justify-content: space-evenly;
    padding: 1rem 1.25rem;
    font-size: calc(0.9rem + 1.2vw);
  `};

  ${mediaQueries(40)`
    font-size: calc(0.85rem + 1.2vw);
  `};
  
  ${mediaQueries(20)`
    padding: 0.75rem 1rem;
  `};
`;

const Intro = () => {
  const isMobile = useMediaQuery("(max-width: 50em)");
  const isTiny = useMediaQuery("(max-width: 20em)");
  const height = isTiny ? "60vh" : isMobile ? "70vh" : "55vh";

  return (
    <Box
      initial={{ height: 0 }}
      animate={{ height }}
      transition={{ type: "spring", duration: 2, delay: 1 }}
    >
      <SubBox>
        <Text>
          <h1>Hi,</h1>
          <h3>I'm Aditya Raj.</h3>
          <h6>
            AI engineer at E2M. I build RAG systems, multi-agent LLM workflows
            and the APIs that take them from prototype to production.
          </h6>
        </Text>
      </SubBox>
      <SubBox>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          style={{ width: "100%", height: "100%", position: "relative" }}
        >
          <img className="pic" src={Me} alt="Aditya Raj" decoding="async" />
        </motion.div>
      </SubBox>
    </Box>
  );
};

export default Intro;