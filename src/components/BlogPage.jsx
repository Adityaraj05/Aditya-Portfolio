import { useState } from "react";
import styled from "styled-components";
import { motion } from "motion/react";

import { Blogs, MEDIUM_PROFILE } from "../data/BlogData";

import BlogComponent from "./BlogComponents";
import { mediaQueries, texture } from "./Themes";
import AnchorComponent from "../subComponents/Anchor";
import SocialIcons from "../subComponents/SocialIcons";
import PowerButton from "../subComponents/PowerButton";
import LogoComponent from "../subComponents/LogoComponent";
import BigTitle from "../subComponents/BigTitle";

const MainContainer = styled(motion.div)`
  ${texture};
  color: ${(props) => props.theme.text};
  min-height: 100vh;
`;

const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  position: relative;
  padding-bottom: 5rem;
`;

const Center = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding-top: 10rem;

  ${mediaQueries(30)`
    padding-top: 7rem;
  `};
`;

const Grid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(2, minmax(calc(10rem + 15vw), 1fr));

  gap: calc(1rem + 2vw);

  ${mediaQueries(50)`
    grid-template-columns: 100%;
  `};
`;

const MoreLink = styled.a`
  display: block;
  width: fit-content;
  margin: 3rem auto 0;
  padding: 0.75rem 1.5rem;
  border: 1px solid ${(props) => props.theme.text};
  color: ${(props) => props.theme.text};
  font-family: "Karla", sans-serif;
  text-decoration: none;
  position: relative;
  z-index: 5;
  transition: background-color 0.3s ease, color 0.3s ease;

  &:hover {
    background-color: ${(props) => props.theme.text};
    color: ${(props) => props.theme.body};
  }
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

const BlogPage = () => {
  // Number of chain links needed to span the viewport height.
  const [number] = useState(() =>
    Math.max(0, Math.floor((window.innerHeight - 70) / 30))
  );

  return (
      <MainContainer
        variants={container}
        initial="hidden"
        animate="show"
        exit={{ opacity: 0, transition: { duration: 0.5 } }}
      >
        <Container>
          <LogoComponent theme="dark" />
          <PowerButton />
          <SocialIcons theme="dark" />
          <AnchorComponent number={number} />

          <Center>
            <Grid variants={container} initial="hidden" animate="show">
              {Blogs.map((blog) => (
                <BlogComponent key={blog.id} blog={blog} />
              ))}
            </Grid>
          </Center>

          <MoreLink href={MEDIUM_PROFILE} target="_blank" rel="noopener noreferrer">
            Read more on Medium →
          </MoreLink>

          <BigTitle text="BLOG" top="5rem" left="5rem" />
        </Container>
      </MainContainer>
  );
};

export default BlogPage;
