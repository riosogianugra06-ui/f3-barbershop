import { useEffect, useState } from 'react'
import api from '../api/axios'
import { SkeletonCard } from '../components/Skeleton'

export default function Layanan() {
  const [layanan, setLayanan] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/layanan').then(({ data }) => setLayanan(data.data)).catch(() => {}).finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen">
      <h1 className="text-2xl font-bold text-white mb-6">Layanan & Harga</h1>
      <div className="grid gap-6">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
        ) : (
          layanan.map((l) => (
            <div key={l.id} className="bg-[#16161f] border border-white/[0.06] rounded-xl p-6 hover:border-white/20 transition-all">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-semibold text-white">{l.nama_layanan}</h2>
                  <p className="text-3xl font-bold text-amber-400 mt-1">Rp {Number(l.harga).toLocaleString()}</p>
                  <p className="text-sm text-gray-400">{l.durasi} menit</p>
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-sm font-medium text-gray-300 mb-2">Gaya Rambut:</h3>
                <div className="flex flex-wrap gap-2">
                  {l.gaya_rambut?.map((g) => (
                    <span key={g.id} className="bg-amber-500/10 text-amber-400 text-sm px-3 py-1 rounded-full border border-amber-500/20">
                      {g.nama_gaya}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
