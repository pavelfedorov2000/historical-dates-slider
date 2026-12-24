import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { HomePage } from '@pages/home';
import { GlobalStyle } from './styles';

import '@fontsource/bebas-neue/400.css';
import '@fontsource/pt-sans/400.css';
import '@fontsource/pt-sans/700.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GlobalStyle />
    <HomePage />
  </StrictMode>,
);
