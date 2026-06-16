import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import PublicLayout from './layouts/PublicLayout'
import PelangganLayout from './layouts/PelangganLayout'
import AdminLayout from './layouts/AdminLayout'
import BarberLayout from './layouts/BarberLayout'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Layanan from './pages/Layanan'
import PelangganDashboard from './pages/pelanggan/Dashboard'
import Booking from './pages/pelanggan/Booking'
import Reservations from './pages/pelanggan/Reservations'
import Rating from './pages/pelanggan/Rating'
import AdminDashboard from './pages/admin/Dashboard'
import AdminLayanan from './pages/admin/Layanan'
import AdminBarber from './pages/admin/Barber'
import AdminGayaRambut from './pages/admin/GayaRambut'
import AdminSpesialisasi from './pages/admin/Spesialisasi'
import AdminReservations from './pages/admin/Reservations'
import BarberDashboard from './pages/barber/Dashboard'
import BarberReservations from './pages/barber/Reservations'

function Guard({ role, children }) {
  const { guard } = useAuth()
  const token = localStorage.getItem('token')
  if (!token || guard !== role) return <Navigate to="/login" replace />
  return children
}

function App() {
  return (
    <AuthProvider>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/layanan" element={<Layanan />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          <Route element={<Guard role="pelanggan"><PelangganLayout /></Guard>}>
            <Route path="/dashboard" element={<PelangganDashboard />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/reservasi" element={<Reservations />} />
            <Route path="/penilaian/:id" element={<Rating />} />
          </Route>

          <Route element={<Guard role="admin"><AdminLayout /></Guard>}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/layanan" element={<AdminLayanan />} />
            <Route path="/admin/barber" element={<AdminBarber />} />
            <Route path="/admin/gaya-rambut" element={<AdminGayaRambut />} />
            <Route path="/admin/spesialisasi" element={<AdminSpesialisasi />} />
            <Route path="/admin/reservasi" element={<AdminReservations />} />
          </Route>

          <Route element={<Guard role="barber"><BarberLayout /></Guard>}>
            <Route path="/barber" element={<BarberDashboard />} />
            <Route path="/barber/reservasi" element={<BarberReservations />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    </AuthProvider>
  )
}

export default App
