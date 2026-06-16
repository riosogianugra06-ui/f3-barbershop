import { useEffect, useState } from 'react'
import api from '../../api/axios'
import { SkeletonTable } from '../../components/Skeleton'

export default function AdminGayaRambut() {
  const [items, setItems] = useState([])
  const [layanan, setLayanan] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ nama_gaya: '', deskripsi: '', id_layanan: '' })
  const [editId, setEditId] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const load = () => {
    api.get('/admin/gaya-rambut').then(({ data }) => setItems(data.data)).catch(() => {})
    api.get('/admin/layanan').then(({ data }) => setLayanan(data.data)).catch(() => {}).finally(() => setLoading(false))
  }
  useEffect(() => { load() }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      if (editId) {
        await api.put(`/admin/gaya-rambut/${editId}`, form)
      } else {
        await api.post('/admin/gaya-rambut', form)
      }
      setShowForm(false); setEditId(null); setForm({ nama_gaya: '', deskripsi: '', id_layanan: '' })
      load()
    } catch (err) {
      setError(Object.values(err.response?.data?.errors || {}).flat().join(', ') || 'Gagal')
    }
  }

  const handleEdit = (item) => {
    setForm({ nama_gaya: item.nama_gaya, deskripsi: item.deskripsi || '', id_layanan: item.id_layanan })
    setEditId(item.id); setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (!confirm('Hapus gaya rambut ini?')) return
    await api.delete(`/admin/gaya-rambut/${id}`)
    load()
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Gaya Rambut</h1>
        <button onClick={() => { setShowForm(true); setEditId(null); setForm({ nama_gaya: '', deskripsi: '', id_layanan: '' }) }}
          className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-4 py-2 rounded-lg hover:from-amber-600 hover:to-amber-700">+ Tambah</button>
      </div>
      {error && <div className="bg-red-500/10 text-red-400 p-3 rounded-lg mb-4 text-sm">{error}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-[#16161f] border border-white/[0.06] rounded-xl p-6 mb-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Nama Gaya</label>
            <input type="text" value={form.nama_gaya} onChange={(e) => setForm({ ...form, nama_gaya: e.target.value })}
              className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Deskripsi (opsional)</label>
            <textarea value={form.deskripsi} onChange={(e) => setForm({ ...form, deskripsi: e.target.value })} rows="2"
              className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Layanan</label>
            <select value={form.id_layanan} onChange={(e) => setForm({ ...form, id_layanan: e.target.value })}
              className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 outline-none" required>
              <option value="">Pilih Layanan</option>
              {layanan.map((l) => <option key={l.id} value={l.id}>{l.nama_layanan}</option>)}
            </select>
          </div>
          <div className="flex gap-2">
            <button type="submit" className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-4 py-2 rounded-lg hover:from-amber-600 hover:to-amber-700">
              {editId ? 'Simpan' : 'Tambah'}
            </button>
            <button type="button" onClick={() => { setShowForm(false); setEditId(null) }}
              className="bg-white/10 text-gray-300 px-4 py-2 rounded-lg hover:bg-white/20">Batal</button>
          </div>
        </form>
      )}

      {loading ? <SkeletonTable rows={4} cols={4} /> : (
        <div className="bg-[#16161f] border border-white/[0.06] rounded-xl overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-white/5 text-gray-400 text-sm">
              <tr>
                <th className="px-4 py-3">Nama</th>
                <th className="px-4 py-3">Layanan</th>
                <th className="px-4 py-3">Deskripsi</th>
                <th className="px-4 py-3">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-white/[0.03]">
                  <td className="px-4 py-3 font-medium text-gray-300">{item.nama_gaya}</td>
                  <td className="px-4 py-3 text-gray-400">{item.layanan?.nama_layanan || '-'}</td>
                  <td className="px-4 py-3 text-gray-400 text-sm max-w-xs truncate">{item.deskripsi || '-'}</td>
                  <td className="px-4 py-3 space-x-2">
                    <button onClick={() => handleEdit(item)} className="text-blue-400 hover:text-blue-300 text-sm">Edit</button>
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
