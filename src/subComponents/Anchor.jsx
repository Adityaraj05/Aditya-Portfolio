import { useEffect, useRef } from "react";
import styled from "styled-components";
import { Anchor, Link } from "../components/AllSvgs";

const Container = styled.div`
  position: relative;
`;

const Slider = styled.div`
  position: fixed;
  top: 0;
  right: 2rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  transform: translateY(-100%);
  will-change: transform;

  .chain {
    transform: rotate(135deg);
  }
`;

const PreDisplay = styled.div`
  position: absolute;
  top: 0;
  right: 2rem;
`;

const AnchorComponent = ({ number }) => {
  const ref = useRef(null);
  const hiddenRef = useRef(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollPosition = window.scrollY;
      const windowSize = window.innerHeight;
      const bodyHeight = document.body.offsetHeight;
      const scrollable = bodyHeight - windowSize;

      const remaining = bodyHeight - (scrollPosition + windowSize);
      const percent = scrollable > 0 ? (remaining * 100) / scrollable : 0;

      if (ref.current) ref.current.style.transform = `translateY(${-percent}%)`;
      if (hiddenRef.current) {
        hiddenRef.current.style.display = scrollPosition > 5 ? "none" : "block";
      }
    };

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
    <Container>
      <PreDisplay ref={hiddenRef}>
        <Anchor width={70} height={70} fill="currentColor" />
      </PreDisplay>
      <Slider ref={ref}>
        {Array.from({ length: number }, (_, id) => (
          <Link key={id} width={25} height={25} fill="currentColor" className="chain" />
        ))}
        <Anchor width={70} height={70} fill="currentColor" />
      </Slider>
    </Container>
  );
};

export default AnchorComponent;
