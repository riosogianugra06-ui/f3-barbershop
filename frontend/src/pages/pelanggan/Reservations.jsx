import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../api/axios'
import { SkeletonList } from '../../components/Skeleton'

export default function Reservations() {
  const [reservasi, setReservasi] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/reservasi').then(({ data }) => setReservasi(data.data)).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const statusClass = (s) => {
    switch (s) {
      case 'selesai': return 'bg-green-500/10 text-green-400'
      case 'diproses': return 'bg-blue-500/10 text-blue-400'
      case 'dikonfirmasi': return 'bg-blue-500/10 text-blue-400'
      case 'ditolak': return 'bg-red-500/10 text-red-400'
      default: return 'bg-yellow-500/10 text-yellow-400'
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Riwayat Reservasi</h1>
      {loading ? <SkeletonList count={4} /> : reservasi.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500 mb-4">Belum ada reservasi</p>
          <Link to="/booking" className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-6 py-2 rounded-lg hover:brightness-110">Booking Sekarang</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {reservasi.map((r) => (
            <div key={r.id} className="bg-[#16161f] border border-white/[0.06] rounded-xl p-5">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-white text-lg">{r.layanan?.nama_layanan} — {r.gaya_rambut?.nama_gaya}</p>
                  <p className="text-sm text-gray-400 mt-1">{r.tanggal} jam {r.jam}</p>
                  <p className="text-sm text-gray-400">Barber: {r.barber?.nama_barber}</p>
                </div>
                <span className={`text-xs font-medium px-3 py-1 rounded-full ${statusClass(r.status_layanan)}`}>{r.status_layanan}</span>
              </div>
              {r.status_layanan === 'selesai' && !r.penilaian && (
                <Link to={`/penilaian/${r.id}`}
                  className="mt-3 inline-block text-sm bg-gradient-to-r from-amber-500 to-amber-600 text-white px-4 py-1.5 rounded-lg hover:brightness-110">
                  Beri Rating
                </Link>
              )}
              {r.penilaian && (
                <div className="mt-3 text-sm text-gray-300">
                  Rating: {'★'.repeat(r.penilaian.rating)}{'☆'.repeat(5 - r.penilaian.rating)}
                  {r.penilaian.komentar && <p className="italic mt-1">"{r.penilaian.komentar}"</p>}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
