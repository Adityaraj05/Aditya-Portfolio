import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    margin: 0;
    padding: 0;
  }

  html {
    background-color: #111111;
  }

  /* Film-grain texture layered over every page */
  body::after {
    content: "";
    position: fixed;
    inset: 0;
    background: url("/grain.svg") repeat;
    background-size: 176px 176px;
    opacity: 0.06;
    mix-blend-mode: screen;
    pointer-events: none;
    z-index: 9999;
  }

  body {
    overflow-x: hidden;
    font-family: 'Source Sans 3', 'Source Sans Pro', sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
`;

export default GlobalStyle;
