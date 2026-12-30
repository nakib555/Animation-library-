import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

if ('serviceWorker' in navigator) {
  registerSW({
    immediate: true,
    onRegisterError() {
      // Fail quietly in restricted preview sandboxes that block SW registration
    }
  });
}

createRoot(document.getElementById('root')!).render(<App />);
