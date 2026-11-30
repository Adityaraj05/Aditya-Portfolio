import { css } from "styled-components";

// Charcoal palette: pages sit on a dark, grain-textured background.
export const DarkTheme = {
  body: "#111111",
  text: "#FCF6F4",
  fontFamily: "'Source Sans 3', sans-serif",
  textRgba: "252, 246, 244",
  bodyRgba: "17, 17, 17",
};

// Kept as a separate export so pages can still opt into a theme by name.
export const lightTheme = DarkTheme;

// Soft charcoal radial gradient; the film grain is a global overlay (globalStyles).
export const texture = css`
  background-color: #111111;
  background-image: radial-gradient(at 45% 83%, #1c1b1c, #101010 61%);
  background-attachment: fixed;
`;

// Breakpoints in em, e.g. mediaQueries(breakpoints.md)
export const breakpoints = {
  sm: 20,
  md: 30,
  lg: 45,
  xl: 60,
  xxl: 75,
};

// Usage: ${mediaQueries(40)`width: 50vw;`} — supports prop interpolations.
export const mediaQueries =
  (key) =>
  (...args) =>
    css`
      @media (max-width: ${key}em) {
        ${css(...args)}
      }
    `;
