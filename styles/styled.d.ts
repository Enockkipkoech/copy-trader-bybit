// styles/styled.d.ts
import "styled-components";

declare module "styled-components" {
  export interface DefaultTheme {
    mode: string;
    colors: {
      background: string;
      foreground: string;
      text: string;
      primary: string;
      secondary: string;
      fadedBackground: string;
      secondaryBackground: string;
    };
    typography: {
      fontFamily: string;
    };
  }
}
