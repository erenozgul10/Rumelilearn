import { Link } from 'react-router-dom';
import { useGlobal } from '../context/GlobalContext';

export default function Navbar() {
  const { user, favorites } = useGlobal();

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          
          {/* LOGO */}
          <Link to="/" className="text-2xl font-bold text-blue-600 flex items-center gap-2">
            <span>🎓</span> RumeliLearn
          </Link>

          {/* ORTA MENÜ (Masaüstü) */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium">Ana Sayfa</Link>
            <Link to="/kurslar" className="text-gray-600 hover:text-blue-600 font-medium">Kurslar</Link>
            <Link to="/mycourses" className="text-gray-600 hover:text-blue-600 font-medium">Kurslarım</Link>
          </div>

          {/* SAĞ TARAF (Favoriler ve Profil) */}
          <div className="flex items-center gap-4">
            {/* Favoriler İkonu */}
            <Link to="/favoriler" className="relative text-gray-600 hover:text-red-500 transition">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
              {/* Kırmızı Bildirim Balonu */}
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {favorites.length}
                </span>
              )}
            </Link>

            {/* Profil Kısmı */}
            <Link to="/profil" className="flex items-center gap-2 border-l pl-4 border-gray-300">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-bold text-gray-800">{user?.name}</div>
                <div className="text-xs text-gray-500">Öğrenci</div>
              </div>
              <img 
                src={user?.avatar} 
                alt="Profil" 
                className="w-10 h-10 rounded-full border-2 border-blue-100"
              />
            </Link>
          </div>

        </div>
      </div>
    </nav>
  );
}