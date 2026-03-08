import { useState } from 'react';
import { useGlobal } from '../context/GlobalContext';
import CourseCard from '../components/CourseCard';
import FilterPanel from '../components/FilterPanel';

export default function CourseList() {
  const { courses } = useGlobal();
  const [filters, setFilters] = useState({ category: "Tümü", level: "Tümü", sort: "varsayilan" });
  const [searchTerm, setSearchTerm] = useState("");

  // FİLTRELEME MANTIĞI
  let filteredCourses = courses.filter(course => {
    if (filters.category !== "Tümü" && course.category !== filters.category) return false;
    if (filters.level !== "Tümü" && course.level !== filters.level) return false;
    if (searchTerm && !course.title.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  // SIRALAMA MANTIĞI
  if (filters.sort === "fiyat-artan") filteredCourses.sort((a, b) => a.price - b.price);
  else if (filters.sort === "fiyat-azalan") filteredCourses.sort((a, b) => b.price - a.price);
  else if (filters.sort === "puan") filteredCourses.sort((a, b) => b.rating - a.rating);

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Sol Panel: Filtreleme Componenti */}
      <div className="w-full md:w-1/4">
        {/* Arama Kutusu Buraya Ekstra Kondu */}
        <div className="mb-4">
            <input type="text" placeholder="Kurs Ara..." className="w-full border rounded-lg p-2" onChange={(e)=>setSearchTerm(e.target.value)}/>
        </div>
        <FilterPanel filters={filters} setFilters={setFilters} count={filteredCourses.length} />
      </div>

      {/* Sağ Panel: Liste */}
      <div className="w-full md:w-3/4">
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map(course => <CourseCard key={course.id} course={course} />)}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm">
            <h3 className="text-xl font-bold">Kurs Bulunamadı</h3>
          </div>
        )}
      </div>
    </div>
  );
}