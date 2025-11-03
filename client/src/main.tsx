
import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '@/components/ui/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import { AutoUIAdjustProvider } from '@/components/layout/AutoUIAdjustProvider';
import { AuthProvider } from '@/contexts/AuthContext';
import App from './App';
import './index.css'

// Set document title
document.title = 'G-VET ASSET & iSTOR SYSTEM (KEW.PA AND KEW.PS)';;
import './styles/design-system.css';
import './styles/auto-ui-adjust.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
    },
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider defaultTheme="system" storageKey="kewpa-ui-theme">
          <AuthProvider>
            <AutoUIAdjustProvider>
              <App />
              <Toaster />
            </AutoUIAdjustProvider>
          </AuthProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </BrowserRouter>
  </React.StrictMode>
);
