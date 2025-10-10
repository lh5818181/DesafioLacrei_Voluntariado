// pages/_app.tsx
import type { AppProps } from 'next/app';
import { ThemeProvider } from 'styled-components';

// Importe seu tema e estilos
import GlobalStyles from '../styles/GlobalStyles';
import theme from '../styles/theme';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    // 1. Aplica o Tema em toda a aplicação
    <ThemeProvider theme={theme}>
      {/* 2. Aplica os Estilos Globais */}
      <GlobalStyles />
      {/* 3. Renderiza a página atual */}
      <Component {...pageProps} />
    </ThemeProvider>
  );
}

export default MyApp;