export default function FilterPanel({ filters, setFilters, count }) {
  const categories = ["Tümü", "Yazılım", "Donanım", "Sistem", "Seçmeli"];
  const levels = ["Tümü", "Başlangıç", "Orta", "İleri"];

  return (
    <div className="bg-white p-6 rounded-xl shadow-md sticky top-24">
      <h2 className="text-xl font-bold mb-6 text-gray-800 flex items-center gap-2">🛠 Filtrele</h2>

      {/* Kategori */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
        <div className="space-y-2">
          {categories.map(cat => (
            <label key={cat} className="flex items-center space-x-2 cursor-pointer">
              <input 
                type="radio" 
                name="category" 
                checked={filters.category === cat}
                onChange={() => setFilters({...filters, category: cat})}
                className="text-blue-600 focus:ring-blue-500"
              />
              <span>{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Seviye */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Seviye</label>
        <select 
          className="w-full border rounded-lg p-2 bg-white"
          value={filters.level}
          onChange={(e) => setFilters({...filters, level: e.target.value})}
        >
          {levels.map(lvl => <option key={lvl} value={lvl}>{lvl}</option>)}
        </select>
      </div>

      {/* Sıralama */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Sıralama</label>
        <select 
          className="w-full border rounded-lg p-2 bg-white"
          value={filters.sort}
          onChange={(e) => setFilters({...filters, sort: e.target.value})}
        >
          <option value="varsayilan">Önerilen</option>
          <option value="fiyat-artan">Fiyat (Ucuzdan Pahalıya)</option>
          <option value="fiyat-azalan">Fiyat (Pahalıdan Ucuza)</option>
          <option value="puan">Puana Göre</option>
        </select>
      </div>

      <div className="mt-6 pt-4 border-t text-sm text-gray-500 text-center">
        {count} kurs bulundu
      </div>
    </div>
  );
}