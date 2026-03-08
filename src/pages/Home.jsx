import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGlobal } from '../context/GlobalContext';
import CourseCard from '../components/CourseCard';
import SearchBar from '../components/SearchBar'; // Yeni bileşen

export default function Home() {
  const { courses } = useGlobal();
  const popularCourses = courses.filter(course => course.rating >= 4.8).slice(0, 4);

  // SearchBar'dan gelen veriyi Kurslar sayfasına yönlendirme (Basit demo)
  const handleSearch = (term) => {
     // Gerçek projede burada navigate('/kurslar?search=' + term) yapılır
     console.log("Aranan:", term);
  };

  return (
    <div>
      {/* HERO ALANI */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-500 text-white rounded-3xl p-12 mb-12 flex flex-col items-center text-center shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
        <h1 className="text-5xl font-extrabold mb-6 tracking-tight relative z-10">
          Geleceğini Kodlamaya Başla 🚀
        </h1>
        <p className="text-xl mb-8 max-w-2xl text-blue-100 relative z-10">
          Yazılım, Donanım, Sistem ve daha fazlası. RumeliLearn ile kariyerinde devrim yap.
        </p>
        
        {/* Arama Bileşeni */}
        <div className="relative z-10 transform hover:scale-105 transition duration-300 w-full max-w-xl">
            <SearchBar onSearch={handleSearch} />
        </div>
      </div>

      {/* KATEGORİLER */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold mb-6 border-l-4 border-blue-600 pl-4 text-gray-800">
          Kategorilere Göz At
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: 'Yazılım', icon: '💻', color: 'bg-blue-50 text-blue-600 border-blue-200' },
            { name: 'Donanım', icon: '🔌', color: 'bg-green-50 text-green-600 border-green-200' },
            { name: 'Sistem', icon: '⚙️', color: 'bg-purple-50 text-purple-600 border-purple-200' },
            { name: 'Seçmeli', icon: '🎨', color: 'bg-orange-50 text-orange-600 border-orange-200' }
          ].map((cat) => (
            <Link 
              key={cat.name} 
              to="/kurslar" 
              className={`${cat.color} border p-8 rounded-2xl shadow-sm hover:shadow-md transition transform hover:-translate-y-1 text-center group cursor-pointer`}
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{cat.icon}</div>
              <div className="font-bold text-lg">{cat.name}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* POPÜLER KURSLAR */}
      <div>
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-2xl font-bold border-l-4 border-yellow-500 pl-4 text-gray-800">
            Haftanın En Popüler Kursları 🔥
          </h2>
          <Link to="/kurslar" className="text-blue-600 font-semibold hover:text-blue-800 flex items-center gap-1">
            Tümünü Gör <span>→</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {popularCourses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
}