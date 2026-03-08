import { useParams, useNavigate } from 'react-router-dom';
import { useGlobal } from '../context/GlobalContext';
import Curriculum from '../components/Curriculum';
import ReviewList from '../components/ReviewList';
import InstructorCard from '../components/InstructorCard';
import ProgressBar from '../components/ProgressBar';
import Loader from '../components/Loader';

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses, enrollCourse, toggleFavorite, favorites, myCourses, toggleLessonCompletion } = useGlobal();

  const course = courses.find(c => c.id === parseInt(id));

  if (!course) return <Loader />;

  const isFav = favorites.includes(course.id);
  const enrolledInfo = myCourses.find(c => c.courseId === course.id);
  const isEnrolled = !!enrolledInfo;
  const currentProgress = enrolledInfo ? enrolledInfo.progress : 0;
  const totalLessons = course.curriculum.reduce((acc, sec) => acc + sec.lessons.length, 0);

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      {/* HERO ALANI */}
      <div className="relative h-64 md:h-80 bg-gray-900 text-white">
        <img src={course.image} alt={course.title} className="w-full h-full object-cover opacity-40"/>
        <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-gray-900">
          <span className="bg-blue-600 text-xs font-bold px-2 py-1 rounded w-max mb-2">{course.category}</span>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">{course.title}</h1>
          {isEnrolled && <div className="w-full max-w-md mt-2"><ProgressBar progress={currentProgress} /></div>}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Component'leri Çağırıyoruz */}
          <Curriculum 
            curriculum={course.curriculum} 
            isEnrolled={isEnrolled}
            completedLessons={enrolledInfo?.completedLessons || []}
            onToggleLesson={(lid) => toggleLessonCompletion(course.id, lid, totalLessons)}
          />
          <InstructorCard image={course.instructorImage} name={course.instructor} />
          <ReviewList reviews={course.reviews} />
        </div>

        {/* SAĞ TARAF: KART */}
        <div className="lg:col-span-1">
          <div className="bg-white border rounded-2xl p-6 shadow-lg sticky top-24">
            <div className="text-3xl font-bold text-gray-900 mb-4">
              {course.price === 0 ? "Ücretsiz" : `${course.price} TL`}
            </div>
            <button 
              onClick={() => !isEnrolled ? enrollCourse(course.id) : navigate('/kurslarim')}
              className={`w-full py-3 rounded-xl font-bold transition mb-3 ${isEnrolled ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
            >
              {isEnrolled ? 'Kurslarım' : 'Hemen Kaydol'}
            </button>
            <button 
              onClick={() => toggleFavorite(course.id)}
              className={`w-full py-3 rounded-xl font-bold border transition ${isFav ? 'border-red-500 text-red-500 bg-red-50' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
            >
              {isFav ? '❤️ Favorilerden Çıkar' : '🤍 Favorilere Ekle'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}