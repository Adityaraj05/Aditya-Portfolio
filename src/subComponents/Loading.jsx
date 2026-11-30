import styled from "styled-components";
import { texture } from "../components/Themes";

const Box = styled.div`
  width: 100vw;
  height: 100vh;
  ${texture};
  color: ${(props) => props.theme.text};
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Loading = () => (
  <Box role="status">
    <h1>Loading...</h1>
  </Box>
);

export default Loading;
