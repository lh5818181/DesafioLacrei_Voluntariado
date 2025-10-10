import 'styled-components';
import type theme from './theme'; 

// Cria o tipo para o tema
type ThemeType = typeof theme;

// Declara o módulo 'styled-components'
declare module 'styled-components' {
  // Sobrescreve a DefaultTheme com o seu tipo de tema
  export interface DefaultTheme extends ThemeType {}
}

