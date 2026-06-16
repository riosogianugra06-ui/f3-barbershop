import { Link, Outlet } from 'react-router-dom'
import PageTransition from '../components/PageTransition'

export default function PublicLayout() {
  return (
    <div className="min-h-screen bg-[#0b0b10] flex flex-col">
      <nav className="border-b border-white/[0.06] bg-[#0f0f13]/80 backdrop-blur-md sticky top-0 z-40">
        <div className="px-4 sm:px-8 lg:px-16 h-16 flex items-center justify-between">
          <Link to="/" className="text-xl font-extrabold tracking-tight">
            <span className="text-white">F3</span>{' '}
            <span className="text-amber-400">Barbershop</span>
          </Link>

          {/* Desktop */}
          <div className="hidden sm:flex items-center gap-6">
            <Link to="/layanan" className="text-gray-400 hover:text-white text-sm font-medium transition-colors">Layanan</Link>
            <Link to="/login" className="text-gray-400 hover:text-white text-sm font-medium transition-colors">Masuk</Link>
            <Link to="/register"
              className="bg-gradient-to-r from-amber-500 to-amber-600 text-white text-sm font-semibold px-5 py-2 rounded-xl shadow-lg shadow-amber-600/20 hover:shadow-xl hover:shadow-amber-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all">
              Daftar
            </Link>
          </div>

          {/* Mobile hamburger */}
          <div className="sm:hidden flex items-center gap-3">
            <Link to="/login" className="text-gray-400 hover:text-white text-sm transition-colors">Masuk</Link>
            <Link to="/register"
              className="bg-gradient-to-r from-amber-500 to-amber-600 text-white text-sm font-semibold px-4 py-1.5 rounded-xl shadow-lg shadow-amber-600/20 hover:shadow-xl hover:shadow-amber-600/30 transition-all">
              Daftar
            </Link>
          </div>
        </div>
      </nav>
      <main className="flex-1">
        <PageTransition><Outlet /></PageTransition>
      </main>
      <footer className="border-t border-white/[0.06] bg-[#0f0f13]/60 py-12 mt-16">
        <div className="px-4 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {/* Kolom 1: Brand & Jam */}
            <div>
              <h3 className="text-xl font-bold text-white">F3 Barbershop</h3>
              <p className="text-gray-400 mt-4 text-sm leading-relaxed">Potong rambut gaya kampus, harga merakyat.</p>
              <div className="mt-5 space-y-1 text-sm text-gray-400">
                <p className="text-gray-300 font-medium">Jam Operasional</p>
                <p>Buka Setiap Hari</p>
                <p>10:00 - 22:00</p>
              </div>
            </div>

            {/* Kolom 2: Navigasi */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Navigasi</h4>
              <div className="space-y-3">
                <Link to="/" className="block text-sm text-gray-400 hover:text-white transition-colors">Beranda</Link>
                <Link to="/layanan" className="block text-sm text-gray-400 hover:text-white transition-colors">Layanan</Link>
                <Link to="/login" className="block text-sm text-gray-400 hover:text-white transition-colors">Masuk</Link>
                <Link to="/register" className="block text-sm text-gray-400 hover:text-white transition-colors">Daftar</Link>
              </div>
            </div>

            {/* Kolom 3: Media Sosial */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Ikuti Kami</h4>
              <div className="space-y-3">
                <a href="https://www.instagram.com/f3.barbershop/" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  <span className="text-sm">Instagram</span>
                </a>
              </div>
            </div>

            {/* Kolom 4: Lokasi */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Lokasi</h4>
              <p className="text-sm text-gray-400 mb-4">JL.LAUPE KAMPUNG DURI</p>
              <div className="rounded-xl overflow-hidden border border-white/[0.06]">
                <iframe
                  title="Lokasi F3 Barbershop"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3980.1558555447355!2d119.64798649999997!3d-3.9883449999999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2d95bb00348b0585%3A0xb0d4b656e2c2ae69!2sBarber%20FFF!5e0!3m2!1sen!2sid!4v1781559636986!5m2!1sen!2sid"
                  width="100%" height="180" style={{ border: 0 }} allowFullScreen="" loading="lazy"
                  className="bg-[#16161f]" />
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/[0.06] mt-8 pt-8 text-center text-sm text-gray-500">
            &copy; 2026 F3 Barbershop. Hak Cipta Dilindungi.
          </div>
        </div>
      </footer>
    </div>
  )
}
