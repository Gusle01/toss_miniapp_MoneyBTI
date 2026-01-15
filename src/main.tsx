import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import * as Sentry from '@sentry/react';
import './index.css';
import App from './App.tsx';

declare global {
  interface Window {
    __CONSTANT_HANDLER_MAP?: Record<string, unknown>;
  }
}

const sentryDsn = import.meta.env.VITE_SENTRY_DSN;
if (sentryDsn) {
  Sentry.init({
    dsn: sentryDsn,
    environment: import.meta.env.MODE,
  });
}

if (typeof window !== 'undefined') {
  window.__CONSTANT_HANDLER_MAP = window.__CONSTANT_HANDLER_MAP ?? {};
  const constants = window.__CONSTANT_HANDLER_MAP;

  if (!('deploymentId' in constants)) {
    constants.deploymentId = 'local';
  }
  if (!('brandDisplayName' in constants)) {
    constants.brandDisplayName = '머니 성향 테스트';
  }
  if (!('brandIcon' in constants)) {
    constants.brandIcon = 'https://static.toss.im/icons/png/4x/icon-toss-logo.png';
  }
  if (!('brandPrimaryColor' in constants)) {
    constants.brandPrimaryColor = '#3182F6';
  }
  if (!('brandBridgeColorMode' in constants)) {
    constants.brandBridgeColorMode = 'light';
  }
  if (!('getSafeAreaTop' in constants)) {
    constants.getSafeAreaTop = 0;
  }
  if (!('getSafeAreaBottom' in constants)) {
    constants.getSafeAreaBottom = 0;
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
