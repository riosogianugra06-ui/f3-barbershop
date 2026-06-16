import { useEffect, useState } from 'react'
import api from '../../api/axios'
import { useAuth } from '../../contexts/AuthContext'
import { Link } from 'react-router-dom'
import { SkeletonStat } from '../../components/Skeleton'

export default function AdminDashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState({ layanan: 0, barber: 0, reservasi: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.get('/admin/layanan').then(({ data }) => setStats(s => ({ ...s, layanan: data.data.length }))).catch(() => {}),
      api.get('/admin/barber').then(({ data }) => setStats(s => ({ ...s, barber: data.data.length }))).catch(() => {}),
      api.get('/admin/reservasi').then(({ data }) => setStats(s => ({ ...s, reservasi: (data.data || data).length }))).catch(() => {}),
    ]).finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Dashboard Admin</h1>
      <p className="text-gray-400 mb-6">Selamat datang, {user?.nama_admin}</p>
      <div className="grid md:grid-cols-3 gap-6">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => <SkeletonStat key={i} />)
        ) : (
          <>
            <Link to="/admin/layanan" className="bg-[#16161f] border border-white/[0.06] rounded-xl p-6 hover:shadow transition">
              <p className="text-3xl font-bold text-amber-400">{stats.layanan}</p>
              <p className="text-gray-400 mt-1">Layanan</p>
            </Link>
            <Link to="/admin/barber" className="bg-[#16161f] border border-white/[0.06] rounded-xl p-6 hover:shadow transition">
              <p className="text-3xl font-bold text-amber-400">{stats.barber}</p>
              <p className="text-gray-400 mt-1">Barber</p>
            </Link>
            <Link to="/admin/reservasi" className="bg-[#16161f] border border-white/[0.06] rounded-xl p-6 hover:shadow transition">
              <p className="text-3xl font-bold text-amber-400">{stats.reservasi}</p>
              <p className="text-gray-400 mt-1">Reservasi</p>
            </Link>
          </>
        )}
      </div>
    </div>
  )
}
