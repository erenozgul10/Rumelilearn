import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 mt-auto border-t border-gray-800">
      <div className="container mx-auto px-4">
        
        {/* ÜST KISIM (4 Sütunlu Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* 1. SÜTUN: Marka ve Hakkında */}
          <div>
            <Link to="/" className="text-2xl font-bold text-white flex items-center gap-2 mb-4">
              <span>🎓</span> RumeliLearn
            </Link>
            <p className="text-sm leading-relaxed mb-6 text-gray-400">
              Geleceğini kodlamaya bugünden başla. Türkiye'nin en kapsamlı, öğrenci dostu ve modern eğitim platformu.
            </p>
            <div className="flex gap-4">
              {/* Sosyal Medya İkonları */}
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition">🐦</a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-800 hover:text-white transition">ln</a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 hover:text-white transition">📷</a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-red-600 hover:text-white transition">▶️</a>
            </div>
          </div>

          {/* 2. SÜTUN: Hızlı Linkler */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Hızlı Erişim</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="hover:text-blue-400 transition flex items-center gap-2">
                  <span>›</span> Ana Sayfa
                </Link>
              </li>
              <li>
                <Link to="/kurslar" className="hover:text-blue-400 transition flex items-center gap-2">
                  <span>›</span> Tüm Kurslar
                </Link>
              </li>
              <li>
                <Link to="/kurslarim" className="hover:text-blue-400 transition flex items-center gap-2">
                  <span>›</span> Kurslarım
                </Link>
              </li>
              <li>
                <Link to="/profil" className="hover:text-blue-400 transition flex items-center gap-2">
                  <span>›</span> Profilim
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. SÜTUN: Kategoriler */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Popüler Kategoriler</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/kurslar" className="hover:text-green-400 transition flex items-center gap-2">
                  <span>💻</span> Yazılım Geliştirme
                </Link>
              </li>
              <li>
                <Link to="/kurslar" className="hover:text-purple-400 transition flex items-center gap-2">
                  <span>🎨</span> Grafik Tasarım
                </Link>
              </li>
              <li>
                <Link to="/kurslar" className="hover:text-orange-400 transition flex items-center gap-2">
                  <span>🔌</span> Donanım & IoT
                </Link>
              </li>
              <li>
                <Link to="/kurslar" className="hover:text-red-400 transition flex items-center gap-2">
                  <span>🛡️</span> Siber Güvenlik
                </Link>
              </li>
            </ul>
          </div>

          {/* 4. SÜTUN: İletişim ve Bülten */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">İletişim</h3>
            <div className="space-y-3 text-sm mb-6">
              <div className="flex items-start gap-3">
                <span className="mt-1">📍</span>
                <p>Mehmet Balcı Yerleşkesi, Yeni Mahalle,<br/>Silivri / İstanbul</p>
              </div>
              <div className="flex items-center gap-3">
                <span>📞</span>
                <p>+90 (212) 123 45 67</p>
              </div>
              <div className="flex items-center gap-3">
                <span>✉️</span>
                <p>info@rumelilearn.com</p>
              </div>
            </div>

            {/* Bülten Kutusu */}
            <div className="bg-gray-800 p-3 rounded-lg">
              <p className="text-xs text-gray-400 mb-2">Yeni kurslardan haberdar ol!</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="E-posta adresin" 
                  className="w-full bg-gray-700 text-white text-xs px-3 py-2 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded text-xs font-bold transition">
                  Kayıt
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* ALT ÇİZGİ VE TELİF */}
        <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; 2026 RumeliLearn. Tüm hakları saklıdır.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition">Kullanım Şartları</a>
            <a href="#" className="hover:text-white transition">Gizlilik Politikası</a>
            <a href="#" className="hover:text-white transition">Çerezler</a>
          </div>
        </div>
        
        {/* İmza */}
        <div className="text-center mt-4 text-[10px] text-gray-700 opacity-50">
          Made with ❤️ by Rumeli Students
        </div>

      </div>
    </footer>
  );
}