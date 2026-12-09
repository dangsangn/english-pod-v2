import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import App from './App'
import { unlockOnFirstGesture } from './lib/speech'
import { startSync } from './lib/sync'
import { initializeSrs } from './lib/srsStore'

// iOS only allows speech after a user gesture; see src/lib/speech.ts.
unlockOnFirstGesture()

// No longer used: listening history, and the cache of machine translations
// (MyMemory) from before only hand-written Vietnamese was shown.
try {
  localStorage.removeItem('englishpod_listening_v1')
  localStorage.removeItem('englishpod_translate_v1')
} catch {
  // Storage blocked: nothing to clean up.
}

const root = createRoot(document.getElementById('root')!)

void initializeSrs().then(
  (restored) => {
    startSync(restored)
    root.render(
      <StrictMode>
        <App />
      </StrictMode>,
    )
  },
  (error: unknown) => {
    console.error('Error opening study progress:', error)
    root.render(
      <main className='flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center'>
        <p role='alert'>Chưa thể mở tiến độ học trên thiết bị này.</p>
        <button
          type='button'
          className='rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white'
          onClick={() => window.location.reload()}
        >
          Tải lại trang
        </button>
      </main>,
    )
  },
)
