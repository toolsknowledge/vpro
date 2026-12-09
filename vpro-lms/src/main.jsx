import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App';
import { LMSProvider } from './context/LMSContext';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <LMSProvider>
        <App />
        <Toaster position="top-right" toastOptions={{ style: { borderRadius: 12, fontSize: 14 }, success: { iconTheme: { primary: '#f97316', secondary: '#fff' } } }} />
      </LMSProvider>
    </BrowserRouter>
  </StrictMode>,
);
