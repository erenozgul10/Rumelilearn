import { Link } from 'react-router-dom';
import { useGlobal } from '../context/GlobalContext';
import CourseCard from '../components/CourseCard';
import Button from '../components/Button';

export default function Favorites() {
  const { favorites, courses } = useGlobal();
  const favoriteList = courses.filter(course => favorites.includes(course.id));

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 border-l-4 border-red-500 pl-4 text-gray-800">
        Favori Listem ❤️
      </h1>

      {favoriteList.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {favoriteList.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-xl shadow-sm">
          <div className="text-4xl mb-4">💔</div>
          <h3 className="text-xl font-bold text-gray-800">Favori Listen Boş</h3>
          <p className="text-gray-500 mb-6">Beğendiğin kursları kalp ikonuna basarak buraya ekleyebilirsin.</p>
          <Link to="/kurslar"><Button>Kurslara Göz At</Button></Link>
        </div>
      )}
    </div>
  );
}