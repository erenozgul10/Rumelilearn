import { Link } from 'react-router-dom';
import { useGlobal } from '../context/GlobalContext';
import ProgressBar from '../components/ProgressBar'; // Yeni bileşen
import Button from '../components/Button'; // Yeni bileşen

export default function MyCourses() {
  const { myCourses, courses } = useGlobal();

  const enrolledList = myCourses.map(item => {
    const courseDetail = courses.find(c => c.id === item.courseId);
    return { ...courseDetail, progress: item.progress };
  }).filter(item => item.id);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 border-l-4 border-green-500 pl-4 text-gray-800">
        Öğrenim Yolculuğum 🎓
      </h1>

      {enrolledList.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {enrolledList.map(course => (
            <div key={course.id} className="bg-white p-5 rounded-xl shadow-md flex gap-5 border border-gray-100 items-center">
              <img src={course.image} alt={course.title} className="w-28 h-28 object-cover rounded-lg shadow-sm"/>

              <div className="flex-grow">
                <h3 className="font-bold text-gray-800 text-lg mb-1 line-clamp-1">{course.title}</h3>
                <p className="text-sm text-gray-500 mb-3">{course.instructor}</p>
                
                <div className="mb-4">
                    <ProgressBar progress={course.progress} />
                </div>

                <Link to={`/kurs/${course.id}`}>
                    <Button variant="success" className="w-full py-2 text-sm">
                        Derse Devam Et ▶
                    </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-xl shadow-sm">
          <div className="text-4xl mb-4">📚</div>
          <h3 className="text-xl font-bold text-gray-800">Henüz Bir Kursa Başlamadın</h3>
          <p className="text-gray-500 mb-6">Kariyerine yatırım yapmak için harika bir gün.</p>
          <Link to="/kurslar"><Button>Kursları Keşfet</Button></Link>
        </div>
      )}
    </div>
  );
}