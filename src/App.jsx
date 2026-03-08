import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import CourseList from './pages/CourseList';
import CourseDetail from './pages/CourseDetail';
import MyCourses from './pages/MyCourses';
import Favorites from './pages/Favorites';
import Profile from './pages/Profile';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/kurslar" element={<CourseList />} />
        <Route path="/kurs/:id" element={<CourseDetail />} />
        <Route path="/mycourses" element={<MyCourses />} />
        <Route path="/favoriler" element={<Favorites />} />
        <Route path="/profil" element={<Profile />} />
      </Routes>
    </Layout>
  )
}

export default App;