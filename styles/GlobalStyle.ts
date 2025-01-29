// styles/GlobalStyle.ts
import { createGlobalStyle } from "styled-components";
import { Lexend } from "next/font/google";
const lexend = Lexend({ subsets: ["latin"] });

const GlobalStyle = createGlobalStyle`
  html,
  body {
    max-width: 100vw;
    font-family: ${lexend.style.fontFamily};
  }

  body {
    font-family: ${lexend.style.fontFamily};
    background: #222E34;
   
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  * {
     font-family: ${lexend.style.fontFamily};
    box-sizing: border-box;
    padding: 0;
    margin: 0;
  }

  a {
    color: inherit;
    text-decoration: none;
  }
`;

export default GlobalStyle;
