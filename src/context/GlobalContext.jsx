import { createContext, useState, useEffect, useContext } from 'react';
import coursesData from '../data/courses.json';
import userData from '../data/user.json';

const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
  // --- STATE'LER ---
  const [courses, setCourses] = useState(coursesData);
  
  // Modal State
  const [modal, setModal] = useState({ isOpen: false, title: '', message: '' });

  // Kullanıcı (Hafıza Öncelikli - YENİ ANAHTAR: rumeli_user)
  // Artık eski 'user' verisine bakmayacak, yeni anahtar boş olduğu için user.json'ı alacak.
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('rumeli_user');
    return saved ? JSON.parse(saved) : userData;
  });

  // Favoriler (YENİ ANAHTAR: rumeli_favorites)
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('rumeli_favorites');
    return saved ? JSON.parse(saved) : (userData.favorites || []);
  });

  // Kurslarım (YENİ ANAHTAR: rumeli_courses)
  const [myCourses, setMyCourses] = useState(() => {
    const saved = localStorage.getItem('rumeli_courses');
    return saved ? JSON.parse(saved) : (userData.enrolledCourses || []);
  });

  // --- KAYIT MEKANİZMASI (YENİ ANAHTARLARLA KAYDET) ---
  useEffect(() => { localStorage.setItem('rumeli_user', JSON.stringify(user)); }, [user]);
  useEffect(() => { localStorage.setItem('rumeli_favorites', JSON.stringify(favorites)); }, [favorites]);
  useEffect(() => { localStorage.setItem('rumeli_courses', JSON.stringify(myCourses)); }, [myCourses]);

  // --- MODAL FONKSİYONLARI ---
  const showModal = (title, message) => setModal({ isOpen: true, title, message });
  const closeModal = () => setModal({ ...modal, isOpen: false });

  // --- İŞLEM FONKSİYONLARI ---

  const toggleFavorite = (id) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const enrollCourse = (courseId) => {
    if (!myCourses.some(c => c.courseId === courseId)) {
      setMyCourses(prev => [...prev, { courseId, progress: 0, completedLessons: [] }]);
      showModal("Tebrikler! 🎉", "Kursa başarıyla kaydoldunuz. Öğrenim hayatınızda başarılar!");
    } else {
      showModal("Bilgi ℹ️", "Bu kursa zaten kayıtlısınız.");
    }
  };

  const updateUserProfile = (data) => {
    setUser(prev => ({ ...prev, ...data }));
    showModal("Başarılı ✅", "Profil bilgileriniz güncellendi.");
  };

  const toggleLessonCompletion = (courseId, lessonId, totalLessons) => {
     setMyCourses(prev => prev.map(course => {
      if (course.courseId === courseId) {
        let doneList = course.completedLessons || [];
        if(doneList[0] === 'all') doneList = []; 

        if (doneList.includes(lessonId)) {
          doneList = doneList.filter(id => id !== lessonId);
        } else {
          doneList = [...doneList, lessonId];
        }

        const newProgress = Math.round((doneList.length / totalLessons) * 100);
        
        if(newProgress === 100 && course.progress !== 100) {
            showModal("Muhteşem! 🏆", "Kursu başarıyla tamamladın!");
        }

        return { ...course, completedLessons: doneList, progress: newProgress };
      }
      return course;
    }));
  };

  return (
    <GlobalContext.Provider value={{ 
      courses, user, favorites, myCourses, modal,
      toggleFavorite, enrollCourse, updateUserProfile, toggleLessonCompletion,
      closeModal, showModal
    }}>
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobal = () => useContext(GlobalContext);