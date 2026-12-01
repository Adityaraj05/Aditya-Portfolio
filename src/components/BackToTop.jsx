import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll } from "motion/react";
import styled from "styled-components";
import { ArrowUp } from "./Icons";
import { mediaQueries } from "./Themes";

const Btn = styled(motion.button)`
  position: fixed;
  right: 1.5rem;
  bottom: 1.5rem;
  z-index: 55;
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  border: 0;
  border-radius: 50%;
  cursor: pointer;
  color: #fff;
  background: ${(p) => p.theme.navy};
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.28);
  font-size: 1.25rem;
  transition: background 0.2s ease, transform 0.2s ease;

  &:hover {
    background: ${(p) => p.theme.accent};
    transform: translateY(-3px);
  }

  /* Progress ring showing how far down the page you are */
  svg.ring {
    position: absolute;
    inset: -4px;
    width: calc(100% + 8px);
    height: calc(100% + 8px);
    transform: rotate(-90deg);
    pointer-events: none;
  }

  ${mediaQueries(40)`right: 1rem; bottom: 1rem; width: 2.75rem; height: 2.75rem;`}
`;

/** Floating "back to top" button; appears once you've scrolled past the first screen. */
const BackToTop = () => {
  const { scrollY, scrollYProgress } = useScroll();
  const [show, setShow] = useState(false);

  useEffect(() => scrollY.on("change", (y) => setShow(y > window.innerHeight * 0.8)), [scrollY]);

  const toTop = () => {
    window.scrollTo({ top: 0 });
    // Move keyboard focus back to the top too (the brand link in the nav).
    document.querySelector("header a")?.focus({ preventScroll: true });
  };

  return (
    <AnimatePresence>
      {show && (
        <Btn
          type="button"
          onClick={toTop}
          aria-label="Back to top"
          title="Back to top"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <svg className="ring" viewBox="0 0 52 52" aria-hidden="true">
            <circle cx="26" cy="26" r="24" fill="none" stroke="rgba(37, 99, 235, 0.15)" strokeWidth="2.5" />
            <motion.circle
              cx="26"
              cy="26"
              r="24"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <ArrowUp aria-hidden="true" />
        </Btn>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;
