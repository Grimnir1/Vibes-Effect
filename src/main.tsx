import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import { BrowserRouter } from 'react-router-dom'
import { LoadingProvider } from './context/LoadingContext'
import './index.css'
import App from './App.tsx'
import { PostHogProvider } from '@posthog/react'

const options = {
  api_host: import.meta.env.VITE_POSTHOG_HOST,
  defaults: '2026-05-30',
} as const

createRoot(document.getElementById('root')!).render(
    <StrictMode>
         <PostHogProvider apiKey={import.meta.env.VITE_POSTHOG_PROJECT_TOKEN} options={options}>
        <BrowserRouter>
            <LoadingProvider>
                <HelmetProvider>
                    <App />
                </HelmetProvider>
            </LoadingProvider>
        </BrowserRouter>
            </PostHogProvider>
    </StrictMode>,
)
