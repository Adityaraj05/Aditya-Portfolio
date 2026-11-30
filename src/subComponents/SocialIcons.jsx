import { motion } from "motion/react";
import styled from "styled-components";
import { Github, Twitter, LinkedIn } from "../components/AllSvgs";
import { DarkTheme } from "../components/Themes";

const Icons = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  position: fixed;
  bottom: 0;
  left: 2rem;
  z-index: 3;

  & > *:not(:last-child) {
    margin: 0.5rem 0;
  }
`;

const Line = styled(motion.span)`
  width: 2px;
  height: 8rem;
  background-color: ${(props) =>
    props.$color === "dark" ? DarkTheme.text : DarkTheme.body};
`;

const LINKS = [
  { href: "https://github.com/Adityaraj05", label: "GitHub", Icon: Github, delay: 1 },
  { href: "https://x.com/Adityarajavi05", label: "X (Twitter)", Icon: Twitter, delay: 1.2 },
  {
    href: "https://www.linkedin.com/in/adityarajavi05",
    label: "LinkedIn",
    Icon: LinkedIn,
    delay: 1.6,
  },
];

const SocialIcons = ({ theme }) => {
  const fill = theme === "dark" ? DarkTheme.text : DarkTheme.body;

  return (
    <Icons>
      {LINKS.map(({ href, label, Icon, delay }) => (
        <motion.div
          key={href}
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1, 1.5, 1] }}
          transition={{ duration: 1, delay }}
        >
          <a
            style={{ color: "inherit" }}
            target="_blank"
            rel="noopener noreferrer"
            href={href}
            aria-label={label}
          >
            <Icon width={25} height={25} fill={fill} />
          </a>
        </motion.div>
      ))}

      <Line
        $color={theme}
        initial={{ height: 0 }}
        animate={{ height: "8rem" }}
        transition={{ type: "spring", duration: 1, delay: 0.8 }}
      />
    </Icons>
  );
};

export default SocialIcons;
