import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import api from '../api/axios'
import { SkeletonCard } from '../components/Skeleton'

export default function Home() {
  const [layanan, setLayanan] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/layanan').then(({ data }) => setLayanan(data.data)).catch(() => {}).finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen">
      <section className="text-center py-20">
        <h1 className="text-5xl font-bold text-white mb-4">F3 Barbershop</h1>
        <p className="text-lg text-gray-400 mb-8">Potong rambut gaya kampus, harga merakyat.</p>
        <Link to="/register" className="inline-block bg-gradient-to-r from-amber-500 to-amber-600 text-white px-8 py-3 rounded-lg text-lg font-medium hover:from-amber-600 hover:to-amber-700 transition-all">
          Booking Sekarang
        </Link>
      </section>

      <section className="pb-16">
        <h2 className="text-2xl font-bold text-white mb-6">Layanan Kami</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
          ) : (
            layanan.map((l) => (
              <div key={l.id} className="bg-[#16161f] border border-white/[0.06] rounded-xl p-6 hover:border-white/20 transition-all">
                <h3 className="font-semibold text-lg text-white">{l.nama_layanan}</h3>
                <p className="text-2xl font-bold text-amber-400 mt-2">Rp {Number(l.harga).toLocaleString()}</p>
                <p className="text-sm text-gray-500 mt-1">{l.durasi} menit</p>
                <div className="mt-3 space-y-1">
                  {l.gaya_rambut?.slice(0, 3).map((g) => (
                    <span key={g.id} className="inline-block bg-white/10 text-gray-300 text-xs px-2 py-1 rounded mr-1">{g.nama_gaya}</span>
                  ))}
                  {l.gaya_rambut?.length > 3 && (
                    <span className="text-xs text-gray-500">+{l.gaya_rambut.length - 3} lainnya</span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  )
}
