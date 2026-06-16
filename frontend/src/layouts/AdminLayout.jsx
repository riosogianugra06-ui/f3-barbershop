import { Link, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useState } from 'react'
import PageTransition from '../components/PageTransition'

const links = [
  { to: '/admin', label: 'Dashboard' },
  { to: '/admin/layanan', label: 'Layanan' },
  { to: '/admin/barber', label: 'Barber' },
  { to: '/admin/gaya-rambut', label: 'Gaya Rambut' },
  { to: '/admin/spesialisasi', label: 'Spesialisasi' },
  { to: '/admin/reservasi', label: 'Reservasi' },
]

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-[#0b0b10] flex flex-col">
      <nav className="border-b border-white/[0.06] bg-[#0f0f13]/80 backdrop-blur-md sticky top-0 z-40">
        <div className="px-4 sm:px-8 lg:px-16 h-16 flex items-center justify-between">
          <Link to="/admin" className="text-xl font-extrabold tracking-tight">
            <span className="text-white">F3</span>{' '}
            <span className="text-amber-400">Barbershop</span>
          </Link>

          <div className="hidden lg:flex items-center gap-5">
            <span className="text-gray-500 text-sm">{user?.nama_admin}</span>
            {links.map(l => (
              <Link key={l.to} to={l.to}
                className="text-gray-400 hover:text-white text-sm font-medium transition-colors whitespace-nowrap">
                {l.label}
              </Link>
            ))}
            <button onClick={handleLogout}
              className="text-red-400 hover:text-red-300 text-sm font-medium transition-colors ml-2 whitespace-nowrap">
              Keluar
            </button>
          </div>

          <button onClick={() => setOpen(!open)} className="lg:hidden text-gray-400 hover:text-white p-1">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {open && (
          <div className="lg:hidden border-t border-white/[0.06] px-4 py-3 space-y-3 bg-[#0f0f13]">
            <p className="text-gray-500 text-xs">{user?.nama_admin}</p>
            {links.map(l => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
                className="block text-gray-400 hover:text-white text-sm transition-colors">
                {l.label}
              </Link>
            ))}
            <button onClick={handleLogout}
              className="block text-red-400 hover:text-red-300 text-sm transition-colors w-full text-left">
              Keluar
            </button>
          </div>
        )}
      </nav>
      <main className="flex-1 px-4 sm:px-6 py-6 sm:py-8 max-w-7xl mx-auto w-full">
        <PageTransition><Outlet /></PageTransition>
      </main>
    </div>
  )
}
