import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../../api/axios'

export default function Rating() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [komentar, setKomentar] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (rating === 0) { setError('Pilih rating terlebih dahulu'); return }
    setError('')
    setLoading(true)
    try {
      await api.post('/penilaian', { id_reservasi: id, rating, komentar })
      navigate('/reservasi')
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal memberi rating')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-12">
      <h1 className="text-2xl font-bold text-white text-center mb-6">Beri Rating</h1>
      {error && <div className="bg-red-500/10 text-red-400 border border-red-500/20 p-3 rounded-lg mb-4 text-sm">{error}</div>}
      <form onSubmit={handleSubmit} className="bg-[#16161f] border border-white/[0.06] p-6 rounded-xl space-y-6">
        <div className="text-center">
          <p className="text-sm text-gray-400 mb-3">Bagaimana pelayanan kami?</p>
          <div className="flex justify-center gap-2 text-3xl">
            {[1, 2, 3, 4, 5].map((star) => (
              <button key={star} type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHover(star)}
                onMouseLeave={() => setHover(0)}
                className={`transition ${star <= (hover || rating) ? 'text-amber-400' : 'text-gray-600'} hover:scale-110`}>
                ★
              </button>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-2">
            {rating === 1 ? 'Sangat Buruk' : rating === 2 ? 'Buruk' : rating === 3 ? 'Cukup' : rating === 4 ? 'Baik' : rating === 5 ? 'Sangat Baik' : 'Klik bintang untuk menilai'}
          </p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Komentar (opsional)</label>
          <textarea value={komentar} onChange={(e) => setKomentar(e.target.value)} rows="3"
            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-gray-500 focus:ring-2 focus:ring-amber-500 outline-none"
            placeholder="Ceritakan pengalaman kamu..." />
        </div>
        <button type="submit" disabled={loading || rating === 0}
          className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white py-2 rounded-lg hover:brightness-110 disabled:opacity-50">
          {loading ? 'Mengirim...' : 'Kirim Rating'}
        </button>
      </form>
    </div>
  )
}
