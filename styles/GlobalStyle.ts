import { createGlobalStyle } from "styled-components"
import { Lexend } from "next/font/google"

const lexend = Lexend({ subsets: ["latin"] })

const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html,
  body {
    max-width: 100vw;
    font-family: ${lexend.style.fontFamily};
  }

  body {
    background: #222E34;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  a {
    color: inherit;
    text-decoration: none;
  }
`

export default GlobalStyle
