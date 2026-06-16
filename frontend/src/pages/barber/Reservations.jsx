import { useEffect, useState } from 'react'
import api from '../../api/axios'
import { SkeletonList } from '../../components/Skeleton'

export default function BarberReservations() {
  const [items, setItems] = useState([])
  const [filter, setFilter] = useState('')
  const [loading, setLoading] = useState(true)

  const load = () => {
    api.get('/barber/reservasi').then(({ data }) => {
      const all = data.data || data
      setItems(Array.isArray(all) ? all : [])
    }).catch(() => setItems([])).finally(() => setLoading(false))
  }
  useEffect(() => { load() }, [])

  const updateStatus = async (id, status_layanan) => {
    try {
      await api.put(`/barber/reservasi/${id}/status`, { status_layanan })
      load()
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal')
    }
  }

  const filtered = filter ? items.filter(r => r.status_layanan === filter) : items

  const statusBadge = (s) => {
    const m = {
      menunggu: 'bg-yellow-500/10 text-yellow-400',
      dikonfirmasi: 'bg-blue-500/10 text-blue-400',
      ditolak: 'bg-red-500/10 text-red-400',
      diproses: 'bg-amber-500/10 text-amber-400',
      selesai: 'bg-green-500/10 text-green-400',
    }
    return m[s] || 'bg-gray-500/10 text-gray-400'
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Reservasi Saya</h1>

      <div className="flex gap-2 mb-6 flex-wrap">
        {['', 'dikonfirmasi', 'diproses', 'selesai', 'ditolak', 'menunggu'].map((s) => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition ${filter === s ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white' : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white'}`}>
            {s || 'Semua'}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {loading ? <SkeletonList count={4} /> : (
          <>
            {filtered.map((r) => (
              <div key={r.id} className="bg-[#16161f] border border-white/[0.06] rounded-xl p-5">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-white">{r.pelanggan?.nama} — {r.layanan?.nama_layanan} ({r.gaya_rambut?.nama_gaya})</p>
                    <p className="text-sm text-gray-400 mt-1">{r.tanggal} jam {r.jam}</p>
                  </div>
                  <span className={`text-xs font-medium px-3 py-1 rounded-full ${statusBadge(r.status_layanan)}`}>{r.status_layanan}</span>
                </div>
                <div className="mt-4 flex gap-2">
                  {r.status_layanan === 'dikonfirmasi' && (
                    <button onClick={() => updateStatus(r.id, 'diproses')}
                      className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-3 py-1.5 rounded-lg text-sm hover:from-amber-600 hover:to-amber-700">Proses</button>
                  )}
                  {r.status_layanan === 'diproses' && (
                    <button onClick={() => updateStatus(r.id, 'selesai')}
                      className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-3 py-1.5 rounded-lg text-sm hover:from-amber-600 hover:to-amber-700">Selesai</button>
                  )}
                </div>
              </div>
            ))}
            {filtered.length === 0 && <p className="text-center text-gray-500 py-8">Tidak ada reservasi</p>}
          </>
        )}
      </div>
    </div>
  )
}
