import { useEffect, useState } from 'react'
import api from '../../api/axios'
import { useAuth } from '../../contexts/AuthContext'
import { Link } from 'react-router-dom'
import { SkeletonStat, SkeletonList } from '../../components/Skeleton'

export default function PelangganDashboard() {
  const { user } = useAuth()
  const [reservasi, setReservasi] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/reservasi').then(({ data }) => setReservasi(data.data)).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const statusClass = (s) => {
    switch (s) {
      case 'selesai': return 'bg-green-500/10 text-green-400'
      case 'diproses': return 'bg-blue-500/10 text-blue-400'
      case 'dibatalkan': return 'bg-red-500/10 text-red-400'
      default: return 'bg-yellow-500/10 text-yellow-400'
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Selamat datang, {user?.nama}!</h1>
      <p className="text-gray-400 mb-6">Kelola reservasi rambut kamu di sini.</p>

      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <Link to="/booking" className="bg-gradient-to-r from-amber-500 to-amber-600 text-white p-6 rounded-xl hover:brightness-110 transition">
          <p className="text-2xl font-bold">+</p>
          <p className="text-sm mt-1">Booking Baru</p>
        </Link>
        {loading ? (
          <>
            <SkeletonStat />
            <SkeletonStat />
          </>
        ) : (
          <>
            <div className="bg-[#16161f] border border-white/[0.06] p-6 rounded-xl">
              <p className="text-2xl font-bold text-amber-400">{reservasi.length}</p>
              <p className="text-sm text-gray-400 mt-1">Total Reservasi</p>
            </div>
            <div className="bg-[#16161f] border border-white/[0.06] p-6 rounded-xl">
              <p className="text-2xl font-bold text-amber-400">{reservasi.filter(r => r.status_layanan === 'menunggu').length}</p>
              <p className="text-sm text-gray-400 mt-1">Menunggu</p>
            </div>
          </>
        )}
      </div>

      <h2 className="text-lg font-semibold text-white mb-4">Reservasi Terbaru</h2>
      {loading ? <SkeletonList count={3} /> : (
      <div className="space-y-3">
        {reservasi.slice(0, 5).map((r) => (
          <div key={r.id} className="bg-[#16161f] border border-white/[0.06] rounded-lg p-4 flex justify-between items-center">
            <div>
              <p className="font-medium text-white">{r.layanan?.nama_layanan} — {r.gaya_rambut?.nama_gaya}</p>
              <p className="text-sm text-gray-400">{r.tanggal} jam {r.jam} — {r.barber?.nama_barber}</p>
            </div>
            <span className={`text-xs font-medium px-3 py-1 rounded-full ${statusClass(r.status_layanan)}`}>{r.status_layanan}</span>
          </div>
        ))}
        {reservasi.length === 0 && <p className="text-gray-500 text-center py-8">Belum ada reservasi</p>}
      </div>
      )}
    </div>
  )
}
