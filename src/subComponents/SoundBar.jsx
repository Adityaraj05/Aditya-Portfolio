import { useRef, useState } from "react";
import styled, { keyframes } from "styled-components";

import music from "../assets/audio/u-said-it-v13-1167.mp3";
import { mediaQueries } from "../components/Themes";

const Box = styled.button`
  display: flex;
  cursor: pointer;
  background: none;
  border: none;
  padding: 0;
  position: fixed;
  left: 8rem;
  top: 3rem;
  z-index: 10;

  & > *:nth-child(1) { animation-delay: 0.2s; }
  & > *:nth-child(2) { animation-delay: 0.3s; }
  & > *:nth-child(3) { animation-delay: 0.4s; }
  & > *:nth-child(4) { animation-delay: 0.5s; }
  & > *:nth-child(5) { animation-delay: 0.8s; }

  ${mediaQueries(40)`
    left: 1rem;
    top: 10rem;
  `};
`;

const play = keyframes`
  0% { transform: scaleY(1); }
  50% { transform: scaleY(2); }
  100% { transform: scaleY(1); }
`;

const Line = styled.span`
  background: ${(props) => props.theme.text};
  border: 1px solid ${(props) => props.theme.body};
  animation: ${play} 1s ease infinite;
  animation-play-state: ${(props) => (props.$playing ? "running" : "paused")};
  height: 1rem;
  width: 2px;
  margin: 0 0.1rem;

  ${mediaQueries(40)`
    height: 0.5rem;
    width: 1px;
  `};
`;

const BARS = [0, 1, 2, 3, 4];

const SoundBar = () => {
  const [playing, setPlaying] = useState(false);
  const ref = useRef(null);

  const toggle = async () => {
    const audio = ref.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false); // autoplay blocked or load failure
      }
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <Box
      type="button"
      onClick={toggle}
      aria-label={playing ? "Pause music" : "Play music"}
      aria-pressed={playing}
    >
      {BARS.map((i) => (
        <Line key={i} $playing={playing} />
      ))}
      <audio src={music} ref={ref} loop preload="none" />
    </Box>
  );
};

export default SoundBar;
