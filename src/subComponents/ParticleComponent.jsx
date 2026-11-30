import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import styled from "styled-components";

import { darkParticles, lightParticles } from "../config/particles";

const Box = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
`;

// Must be a stable reference: the engine is initialised once per app lifetime.
const initEngine = (engine) => loadSlim(engine);

const ParticlesComponent = ({ theme }) => (
  <Box>
    <ParticlesProvider init={initEngine}>
      <Particles
        id="tsparticles"
        style={{ position: "absolute", top: 0 }}
        options={theme === "light" ? lightParticles : darkParticles}
      />
    </ParticlesProvider>
  </Box>
);

export default ParticlesComponent;
