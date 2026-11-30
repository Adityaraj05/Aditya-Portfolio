// tsParticles v4 options (converted from the legacy particles.js JSON configs).

const common = {
  fpsLimit: 60,
  detectRetina: true,
  pauseOnBlur: true,
  pauseOnOutsideViewport: true,
};

// Twinkling starfield used on dark pages.
export const darkParticles = {
  ...common,
  particles: {
    number: { value: 600, density: { enable: true, width: 800, height: 800 } },
    paint: { color: { value: "#fcf6f4" } },
    shape: { type: "circle" },
    opacity: {
      value: { min: 0, max: 1 },
      animation: { enable: true, speed: 1, sync: false },
    },
    size: {
      value: { min: 0.4, max: 3 },
      animation: { enable: true, speed: 3, sync: false },
    },
    links: { enable: false },
    move: {
      enable: true,
      speed: 3,
      direction: "none",
      random: true,
      straight: false,
      outModes: "out",
    },
  },
  interactivity: {
    detectsOn: "canvas",
    events: {
      onHover: { enable: false, mode: "bubble" },
      onClick: { enable: true, mode: "repulse" },
    },
    modes: {
      repulse: { distance: 400, duration: 0.4 },
    },
  },
};

// Linked network used on light pages.
export const lightParticles = {
  ...common,
  particles: {
    number: { value: 80, density: { enable: true, width: 800, height: 800 } },
    paint: { color: { value: "#000000" } },
    shape: { type: "circle" },
    opacity: { value: 0.5 },
    size: { value: { min: 1, max: 3 } },
    links: {
      enable: true,
      distance: 150,
      color: "#000000",
      opacity: 0.4,
      width: 1,
    },
    move: {
      enable: true,
      speed: 6,
      direction: "none",
      random: false,
      straight: false,
      outModes: "out",
    },
  },
  interactivity: {
    detectsOn: "canvas",
    events: {
      onHover: { enable: true, mode: "repulse" },
      onClick: { enable: true, mode: "push" },
    },
    modes: {
      repulse: { distance: 200, duration: 0.4 },
      push: { quantity: 4 },
    },
  },
};
