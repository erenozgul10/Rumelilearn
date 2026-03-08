import { Link } from 'react-router-dom';
import { useGlobal } from '../context/GlobalContext';

export default function CourseCard({ course }) {
  const { favorites, toggleFavorite } = useGlobal();

  // Bu kurs favori mi?
  const isFav = favorites.includes(course.id);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col h-full relative group">
      
      {/* FAVORİ BUTONU (Resmin Üstünde - Sağ Üst Köşe) */}
      <button 
        onClick={(e) => {
          e.preventDefault(); // Linke tıklamayı engelle (Sayfaya gitmesin)
          toggleFavorite(course.id);
        }}
        className="absolute top-3 right-3 z-10 bg-white p-2 rounded-full shadow-md hover:scale-110 transition active:scale-95"
        title={isFav ? "Favorilerden Çıkar" : "Favorilere Ekle"}
      >
        {isFav ? (
          // Kırmızı Dolu Kalp
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-red-500">
            <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
          </svg>
        ) : (
          // Gri Boş Kalp
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-400 hover:text-red-500 transition">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        )}
      </button>

      {/* Resim Alanı */}
      <div className="relative h-48">
        <img 
          src={course.image} 
          alt={course.title} 
          className="w-full h-full object-cover"
        />
        {/* Kategori Etiketi (Artık Sol Üstte) */}
        <div className="absolute top-3 left-3 bg-blue-600 text-white px-2 py-1 rounded text-xs font-bold shadow">
          {course.category}
        </div>
      </div>

      {/* İçerik Alanı */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded">
            {course.level}
          </span>
          <div className="flex items-center gap-1 text-yellow-500 text-sm font-bold">
            <span>★</span>
            <span>{course.rating}</span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
          {course.title}
        </h3>

        {/* Eğitmen */}
        <div className="flex items-center gap-2 mb-4 mt-auto">
          <img 
            src={course.instructorImage} 
            alt={course.instructor} 
            className="w-8 h-8 rounded-full border border-gray-200"
          />
          <span className="text-sm text-gray-600 truncate">{course.instructor}</span>
        </div>

        {/* Alt Kısım: Fiyat ve Buton */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-2">
          <div className="text-lg font-bold text-gray-900">
            {course.price === 0 ? "Ücretsiz" : `${course.price} TL`}
          </div>
          <Link 
            to={`/kurs/${course.id}`} 
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
          >
            İncele
          </Link>
        </div>
      </div>
    </div>
  );
}