import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [role, setRole] = useState('pelanggan')
  const [loading, setLoading] = useState(false)
  const [notif, setNotif] = useState(null)

  const showNotif = (msg) => {
    setNotif(msg)
    setTimeout(() => setNotif(null), 4000)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (role === 'pelanggan') {
        await login('/auth/login', { email: form.email, password: form.password })
        navigate('/dashboard')
      } else if (role === 'admin') {
        await login('/admin/auth/login', { username: form.email, password: form.password })
        navigate('/admin')
      } else {
        await login('/barber/auth/login', { nama_barber: form.email, password: form.password })
        navigate('/barber')
      }
    } catch (err) {
      const errors = err.response?.data?.errors
      const msg = err.response?.data?.message
      showNotif(errors ? Object.values(errors).flat()[0] : msg || 'Login gagal')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
      {/* Logo */}
      <div className="flex justify-center mb-8">
        <img src="/logo.jpg" alt="F3 Barbershop"
          className="w-28 h-28 rounded-full object-cover shadow-2xl shadow-amber-600/30 ring-2 ring-amber-500/20" />
      </div>

      <h1 className="text-2xl font-bold text-white text-center mb-6">Masuk</h1>

      {notif && (
        <div className="bg-red-500/10 text-red-400 border border-red-500/20 p-3 rounded-lg mb-4 text-sm">
          {notif}
        </div>
      )}

      <div className="flex bg-white/5 rounded-lg p-1 mb-6">
        {['pelanggan', 'admin', 'barber'].map((r) => (
          <button key={r} onClick={() => setRole(r)}
            className={`flex-1 py-2 text-sm rounded-md font-medium transition ${role === r ? 'bg-[#16161f] text-amber-400' : 'text-gray-400'}`}>
            {r === 'pelanggan' ? 'Pelanggan' : r === 'admin' ? 'Admin' : 'Barber'}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="bg-[#16161f] p-6 rounded-xl border border-white/[0.06] space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            {role === 'pelanggan' ? 'Email' : role === 'admin' ? 'Username' : 'Nama Barber'}
          </label>
          <input type="text" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Password</label>
          <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none" required />
        </div>
        <button type="submit" disabled={loading}
          className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white py-2 rounded-lg font-medium hover:from-amber-600 hover:to-amber-700 transition-all disabled:opacity-50">
          {loading ? 'Memproses...' : 'Masuk'}
        </button>
      </form>

        <p className="text-center text-sm text-gray-400 mt-4">
          Belum punya akun? <Link to="/register" className="text-amber-400 hover:text-amber-300">Daftar</Link>
        </p>
      </div>
    </div>
  )
}
