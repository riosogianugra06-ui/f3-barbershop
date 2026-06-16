import { useEffect, useState } from 'react'
import api from '../../api/axios'
import { useAuth } from '../../contexts/AuthContext'
import { Link } from 'react-router-dom'
import { SkeletonStat, SkeletonList } from '../../components/Skeleton'

export default function BarberDashboard() {
  const { user } = useAuth()
  const [reservasi, setReservasi] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/barber/reservasi').then(({ data }) => setReservasi(data.data || data)).catch(() => setReservasi([])).finally(() => setLoading(false))
  }, [])

  const pending = reservasi.filter(r => r.status_layanan === 'menunggu')
  const active = reservasi.filter(r => r.status_layanan === 'diproses')

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Dashboard Barber</h1>
      <p className="text-gray-400 mb-6">Selamat datang, {user?.nama_barber}</p>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {loading ? (
          <>
            <SkeletonStat />
            <SkeletonStat />
          </>
        ) : (
          <>
            <Link to="/barber/reservasi" className="bg-[#16161f] border border-white/[0.06] rounded-xl p-6">
              <p className="text-3xl font-bold text-amber-400">{pending.length}</p>
              <p className="text-amber-400 mt-1">Menunggu</p>
            </Link>
            <Link to="/barber/reservasi" className="bg-[#16161f] border border-white/[0.06] rounded-xl p-6">
              <p className="text-3xl font-bold text-blue-400">{active.length}</p>
              <p className="text-blue-400 mt-1">Sedang Diproses</p>
            </Link>
          </>
        )}
      </div>

      <h2 className="text-lg font-semibold text-white mb-4">Reservasi Hari Ini</h2>
      {loading ? <SkeletonList count={3} /> : (
        <>
          {reservasi.filter(r => r.status_layanan !== 'selesai' && r.status_layanan !== 'dibatalkan').slice(0, 5).map((r) => (
            <div key={r.id} className="bg-[#16161f] border border-white/[0.06] rounded-xl p-4 mb-3 flex justify-between items-center">
              <div>
                <p className="font-medium text-white">{r.pelanggan?.nama} — {r.layanan?.nama_layanan}</p>
                <p className="text-sm text-gray-400">{r.tanggal} jam {r.jam}</p>
              </div>
              <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                r.status_layanan === 'diproses' ? 'bg-blue-500/10 text-blue-400' : 'bg-yellow-500/10 text-yellow-400'
              }`}>{r.status_layanan}</span>
            </div>
          ))}
          {reservasi.length === 0 && <p className="text-gray-500 text-center py-8">Belum ada reservasi</p>}
        </>
      )}
    </div>
  )
}
