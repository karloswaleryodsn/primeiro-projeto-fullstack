import { createGlobalStyle } from "styled-components";

export default createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: "Fira Code", "Roboto", monospace;
    font-variant-ligatures: contextual;
    font-feature-settings: "liga" 1, "calt" 1;
  }
`;
