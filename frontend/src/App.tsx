import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store/authStore'
import LandingPage from './pages/LandingPage'
import CardCreation from './pages/CardCreation'
import PaymentPage from './pages/PaymentPage'
import Dashboard from './pages/Dashboard'
import CardViewer from './pages/CardViewer'
import ContributePage from './pages/ContributePage'

function RequireAuth({ children }: { children: React.ReactNode }) {
  const { accessToken } = useAuthStore()
  if (!accessToken) return <Navigate to="/" replace />
  return <>{children}</>
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/create" element={<RequireAuth><CardCreation /></RequireAuth>} />
        <Route path="/checkout/:cardId" element={<RequireAuth><PaymentPage /></RequireAuth>} />
        <Route path="/dashboard/:cardId" element={<RequireAuth><Dashboard /></RequireAuth>} />
        <Route path="/view/:viewToken" element={<CardViewer />} />
        <Route path="/contribute/:token" element={<ContributePage />} />
      </Routes>
    </BrowserRouter>
  )
}
