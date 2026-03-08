import { useState, useEffect } from 'react';
import { useGlobal } from '../context/GlobalContext';
import Button from '../components/Button';

export default function Profile() {
  const { user, myCourses, updateUserProfile } = useGlobal();
  const [formData, setFormData] = useState({ name: "", email: "", bio: "" });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        bio: user.bio || "Yazılım öğrenmeye hevesli bir Rumeli öğrencisiyim."
      });
    }
  }, [user]);

  if (!user) return <div className="p-10">Yükleniyor...</div>;

  const totalCourses = myCourses.length;
  const completedCourses = myCourses.filter(c => c.progress === 100).length;
  const totalHours = totalCourses * 12;

  const handleUpdate = (e) => {
    e.preventDefault();
    updateUserProfile(formData);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 border-l-4 border-purple-600 pl-4 text-gray-800">
        Profilim 👤
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* KARTVİZİT */}
        <div className="md:col-span-1">
          <div className="bg-white p-6 rounded-xl shadow-md text-center border border-gray-100">
            <img src={user.avatar} className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-purple-100" />
            <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
            <p className="text-gray-500 text-sm mb-4">{user.email}</p>
            <div className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-xs font-bold inline-block">Öğrenci</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md mt-6 border border-gray-100 space-y-4">
            <h3 className="font-bold text-gray-700 border-b pb-2">İstatistikler</h3>
            <div className="flex justify-between items-center"><span className="text-gray-600 text-sm">Kayıtlı Kurs</span><span className="font-bold text-gray-900">{totalCourses}</span></div>
            <div className="flex justify-between items-center"><span className="text-gray-600 text-sm">Bitirilen</span><span className="font-bold text-green-600">{completedCourses}</span></div>
            <div className="flex justify-between items-center"><span className="text-gray-600 text-sm">Öğrenme Süresi</span><span className="font-bold text-blue-600">{totalHours} Saat</span></div>
          </div>
        </div>

        {/* DÜZENLEME FORMU */}
        <div className="md:col-span-2">
          <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
            <h2 className="text-xl font-bold mb-6 text-gray-800">⚙️ Bilgileri Düzenle</h2>
            <form onSubmit={handleUpdate} className="space-y-6">
              <div><label className="block text-sm font-medium text-gray-700 mb-2">Ad Soyad</label><input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-500"/></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-2">E-posta</label><input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-500"/></div>
              <div className="flex justify-end">
                <Button type="submit" variant="primary">Değişiklikleri Kaydet</Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}