export default function SearchBar({ onSearch }) {
  return (
    <div className="bg-white p-2 rounded-full shadow-lg flex w-full max-w-xl border border-gray-100">
      <input 
        type="text" 
        placeholder="Hangi derste ustalaşmak istersin?" 
        className="flex-grow px-6 py-3 text-gray-700 outline-none rounded-l-full"
        onChange={(e) => onSearch(e.target.value)}
      />
      <button className="bg-blue-800 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-900 transition flex items-center">
        Ara 🔍
      </button>
    </div>
  );
}