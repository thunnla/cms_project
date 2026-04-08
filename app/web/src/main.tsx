import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import routes from './routes/index.tsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import ThemeProvider from './shared/components/themes/ThemeProvider'
const queryClient = new QueryClient();
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <RouterProvider router={routes} />
      </ThemeProvider>
    </QueryClientProvider>
  </StrictMode>,
)
