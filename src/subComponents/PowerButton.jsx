// Home button
import { NavLink } from "react-router";
import styled from "styled-components";
import { PowerBtn } from "../components/AllSvgs";

const Power = styled(NavLink)`
  position: fixed;
  top: 2rem;
  left: 50%;
  transform: translate(-50%, 0);
  background-color: #fcf6f4;
  color: #000;
  padding: 0.3rem;
  border-radius: 50%;
  border: 1px solid #000;
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 3;
  cursor: pointer;
  transition: background-color 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    background-color: rgba(0, 255, 0, 0.4);
    box-shadow: 0 0 8px 6px rgba(0, 255, 0, 0.2);
  }
`;

const PowerButton = () => (
  <Power to="/" aria-label="Home">
    <PowerBtn width={30} height={30} fill="currentColor" />
  </Power>
);

export default PowerButton;
