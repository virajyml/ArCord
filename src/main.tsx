import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import { AuthProvider } from './context/AuthContext';
import { AudioEngineProvider } from './context/AudioEngineContext';
import { ToastProvider } from './components/Toast';
import './styles/index.css';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element not found');

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <AuthProvider>
      <AudioEngineProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </AudioEngineProvider>
    </AuthProvider>
  </React.StrictMode>
);
