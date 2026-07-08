import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import AppRoutes from './routes'

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
      <Toaster position="top-right" toastOptions={{
        style: {
          background: '#FFFFFF',
          color: '#263238',
          border: '1px solid #E4EAF2',
          borderRadius: '12px',
          padding: '16px',
        },
      }} />
    </BrowserRouter>
  )
}

export default App
