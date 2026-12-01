import { createGlobalStyle } from "styled-components";

// Tiny tileable fractal-noise texture.
const GRAIN =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>"
  );

const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    scroll-behavior: smooth;
    scroll-padding-top: 6rem; /* keep anchored sections clear of the floating nav */
    background-color: ${(p) => p.theme.bg};
  }

  body {
    min-height: 100vh;
    color: ${(p) => p.theme.text};
    font-family: ${(p) => p.theme.fontBody};
    font-size: 1rem;
    line-height: 1.65;
    background: transparent; /* html paints the base colour; body stays clear so the backdrop layers show */
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
    overflow-x: clip;
  }

  /*
   * Page backdrop, fixed behind everything. Editorial rather than decorative:
   *  - ::before  two hairline layout guides at the edges of the content column
   *  - ::after   a very light paper grain so large white areas don't feel flat
   */
  body::before,
  body::after {
    content: "";
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: -1;
  }

  body::before {
    --edge-l: calc(50% - ${(p) => p.theme.guide});
    --edge-r: calc(50% + ${(p) => p.theme.guide});
    background:
      linear-gradient(to right, transparent var(--edge-l), ${(p) => p.theme.border} var(--edge-l),
        ${(p) => p.theme.border} calc(var(--edge-l) + 1px), transparent calc(var(--edge-l) + 1px)),
      linear-gradient(to right, transparent var(--edge-r), ${(p) => p.theme.border} var(--edge-r),
        ${(p) => p.theme.border} calc(var(--edge-r) + 1px), transparent calc(var(--edge-r) + 1px));
  }

  body::after {
    z-index: -2;
    opacity: 0.05;
    background-image: url("${GRAIN}");
    background-size: 180px 180px;
  }

  /* Guides only make sense when there is margin outside the content column */
  @media (max-width: 76em) {
    body::before { display: none; }
  }

  /* Headings, buttons, labels and numbers use the display face */
  h1, h2, h3, h4, h5, h6, strong, button {
    font-family: ${(p) => p.theme.fontHeading};
  }

  a { color: inherit; }

  img {
    max-width: 100%;
    display: block;
  }

  ::selection {
    background: rgba(37, 99, 235, 0.18);
  }

  :focus-visible {
    outline: 2px solid ${(p) => p.theme.accent};
    outline-offset: 3px;
    border-radius: 6px;
  }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after { animation: none !important; transition: none !important; }
  }
`;

export default GlobalStyle;
