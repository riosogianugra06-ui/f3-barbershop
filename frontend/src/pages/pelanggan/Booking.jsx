import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../api/axios'

export default function Booking() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [layanan, setLayanan] = useState([])
  const [gaya, setGaya] = useState([])
  const [barbers, setBarbers] = useState([])
  const [form, setForm] = useState({ id_layanan: '', id_gaya: '', id_barber: '', tanggal: '', jam: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    api.get('/layanan').then(({ data }) => setLayanan(data.data)).catch(() => {})
  }, [])

  const handleLayanan = (id) => {
    setForm({ ...form, id_layanan: id, id_gaya: '' })
    api.get(`/gaya-rambut?id_layanan=${id}`).then(({ data }) => setGaya(data.data)).catch(() => {})
    setStep(2)
  }

  const handleGaya = (id) => {
    setForm({ ...form, id_gaya: id, id_barber: '' })
    api.get(`/barber/filter?id_gaya=${id}`).then(({ data }) => setBarbers(data.data)).catch(() => {})
    setStep(3)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await api.post('/reservasi', form)
      navigate('/reservasi')
    } catch (err) {
      setError(err.response?.data?.message || Object.values(err.response?.data?.errors || {}).flat().join(', ') || 'Booking gagal')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6">Booking Reservasi</h1>

      {error && <div className="bg-red-500/10 text-red-400 border border-red-500/20 p-3 rounded-lg mb-4 text-sm">{error}</div>}

      {/* Steps indicator */}
      <div className="flex gap-2 mb-8">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className={`flex-1 h-2 rounded-full ${step >= s ? 'bg-amber-500' : 'bg-white/10'}`} />
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-white">Pilih Layanan</h2>
          {layanan.map((l) => (
            <button key={l.id} onClick={() => handleLayanan(l.id)}
              className="w-full text-left bg-[#16161f] border border-white/[0.06] rounded-xl p-4 hover:border-amber-500 transition">
              <p className="font-semibold text-white">{l.nama_layanan}</p>
              <p className="text-amber-400 font-bold">Rp {Number(l.harga).toLocaleString()}</p>
              <p className="text-sm text-gray-400">{l.durasi} menit</p>
            </button>
          ))}
        </div>
      )}

      {step === 2 && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-white">Pilih Gaya Rambut</h2>
          <button onClick={() => setStep(1)} className="text-sm text-amber-400 hover:text-amber-300 mb-2">&larr; Kembali</button>
          {gaya.map((g) => (
            <button key={g.id} onClick={() => handleGaya(g.id)}
              className="w-full text-left bg-[#16161f] border border-white/[0.06] rounded-xl p-4 hover:border-amber-500 transition">
              <p className="font-semibold text-white">{g.nama_gaya}</p>
              {g.deskripsi && <p className="text-sm text-gray-400">{g.deskripsi}</p>}
            </button>
          ))}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-white">Pilih Barber</h2>
          <button onClick={() => setStep(2)} className="text-sm text-amber-400 hover:text-amber-300 mb-2">&larr; Kembali</button>
          {barbers.map((b) => (
            <button key={b.id} onClick={() => { setForm({ ...form, id_barber: b.id }); setStep(4) }}
              className="w-full text-left bg-[#16161f] border border-white/[0.06] rounded-xl p-4 hover:border-amber-500 transition">
              <p className="font-semibold text-white">{b.nama_barber}</p>
            </button>
          ))}
        </div>
      )}

      {step === 4 && (
        <div>
          <button onClick={() => setStep(3)} className="text-sm text-amber-400 hover:text-amber-300 mb-4">&larr; Kembali</button>
          <form onSubmit={handleSubmit} className="bg-[#16161f] border border-white/[0.06] rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-semibold text-white">Pilih Jadwal</h2>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Tanggal</label>
              <input type="date" value={form.tanggal} onChange={(e) => setForm({ ...form, tanggal: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-amber-500 outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Jam</label>
              <input type="time" value={form.jam} onChange={(e) => setForm({ ...form, jam: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-amber-500 outline-none" required />
            </div>
            <button type="submit" disabled={loading}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white py-3 rounded-lg hover:brightness-110 disabled:opacity-50 text-lg font-medium">
              {loading ? 'Memproses...' : 'Konfirmasi Booking'}
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
