import { createGlobalStyle, css } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  // Define o tamanho da fonte base para facilitar o design responsivo
  html {
    font-size: 62.5%; // 1rem = 10px
  }

  // Aplica a fonte e cor de fundo do tema
  body {
    ${({ theme }) => css`
      font-family: ${theme.font.family};
      font-size: ${theme.font.sizes.medium};
      background-color: ${theme.colors.background};
      color: ${theme.colors.text};
    `}
  }

  // Garante que links e botões sejam acessíveis por padrão
  a {
    text-decoration: none;
    color: inherit;
    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors.primary};
      outline-offset: 2px;
    }
  }

  button {
    cursor: pointer;
    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors.primary};
      outline-offset: 2px;
    }
  }
`;

export default GlobalStyles;