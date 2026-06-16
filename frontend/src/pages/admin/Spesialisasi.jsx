import { useEffect, useState } from 'react'
import api from '../../api/axios'
import { SkeletonTable } from '../../components/Skeleton'

export default function AdminSpesialisasi() {
  const [items, setItems] = useState([])
  const [barbers, setBarbers] = useState([])
  const [gaya, setGaya] = useState([])
  const [form, setForm] = useState({ id_barber: '', id_gaya: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const load = () => {
    api.get('/admin/spesialisasi').then(({ data }) => setItems(data.data)).catch(() => {})
    api.get('/admin/barber').then(({ data }) => setBarbers(data.data)).catch(() => {})
    api.get('/admin/gaya-rambut').then(({ data }) => setGaya(data.data)).catch(() => {}).finally(() => setLoading(false))
  }
  useEffect(() => { load() }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await api.post('/admin/spesialisasi', form)
      setForm({ id_barber: '', id_gaya: '' })
      load()
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal')
    }
  }

  const handleDelete = async (id) => {
    await api.delete(`/admin/spesialisasi/${id}`)
    load()
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Spesialisasi Barber</h1>
      {error && <div className="bg-red-500/10 text-red-400 p-3 rounded-lg mb-4 text-sm">{error}</div>}

      <form onSubmit={handleSubmit} className="bg-[#16161f] border border-white/[0.06] rounded-xl p-6 mb-6">
        <div className="grid md:grid-cols-3 gap-4">
          <select value={form.id_barber} onChange={(e) => setForm({ ...form, id_barber: e.target.value })}
            className="bg-white/5 border border-white/10 text-white rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 outline-none" required>
            <option value="">Pilih Barber</option>
            {barbers.map((b) => <option key={b.id} value={b.id}>{b.nama_barber}</option>)}
          </select>
          <select value={form.id_gaya} onChange={(e) => setForm({ ...form, id_gaya: e.target.value })}
            className="bg-white/5 border border-white/10 text-white rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 outline-none" required>
            <option value="">Pilih Gaya Rambut</option>
            {gaya.map((g) => <option key={g.id} value={g.id}>{g.nama_gaya}</option>)}
          </select>
          <button type="submit" className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-4 py-2 rounded-lg hover:from-amber-600 hover:to-amber-700">Tambah</button>
        </div>
      </form>

      {loading ? <SkeletonTable rows={4} cols={3} /> : (
        <div className="bg-[#16161f] border border-white/[0.06] rounded-xl overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-white/5 text-gray-400 text-sm">
              <tr>
                <th className="px-4 py-3">Barber</th>
                <th className="px-4 py-3">Gaya Rambut</th>
                <th className="px-4 py-3">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-white/[0.03]">
                  <td className="px-4 py-3 font-medium text-gray-300">{item.barber?.nama_barber}</td>
                  <td className="px-4 py-3 text-gray-400">{item.gaya_rambut?.nama_gaya}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => handleDelete(item.id)} className="text-red-400 hover:text-red-300 text-sm">Hapus</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {items.length === 0 && <p className="text-center text-gray-500 py-8">Belum ada data</p>}
        </div>
      )}
    </div>
  )
}
