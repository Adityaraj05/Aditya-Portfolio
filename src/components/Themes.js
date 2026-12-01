import { css } from "styled-components";

// Clean light design tokens (white + soft blue, navy text).
export const theme = {
  bg: "#ffffff",
  bgAlt: "#f8fafc",
  bgAltGlass: "rgba(248, 250, 252, 0.72)", // tinted band that still lets the backdrop show through
  surface: "#ffffff",
  surfaceHover: "#ffffff",
  border: "#e2e8f0",
  borderStrong: "#cbd5e1",
  text: "#0f172a",
  textMuted: "#475569",
  textFaint: "#94a3b8",
  navy: "#0f172a",
  accent: "#2563eb",
  accentSoft: "#3b82f6",
  accentTint: "rgba(37, 99, 235, 0.07)",
  shadow: "0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px rgba(15, 23, 42, 0.06)",
  shadowLg: "0 24px 60px rgba(15, 23, 42, 0.14)",
  fontHeading: "'Manrope', system-ui, sans-serif",
  fontBody: "'Manrope', system-ui, sans-serif",
  guide: "36rem", // half the content column (Container max-width 72rem); layout guides sit here
  fontMono: "'JetBrains Mono', ui-monospace, monospace",
};

// Usage: ${mediaQueries(40)`width: 50vw;`}. Max-width in em, supports prop interpolations.
export const mediaQueries =
  (key) =>
  (...args) =>
    css`
      @media (max-width: ${key}em) {
        ${css(...args)}
      }
    `;
