import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    body: string;
    text: string;
    background: string;
    border: string;
    altColor?: string;
    gradient?: string;
    random?: string;
  }
}
