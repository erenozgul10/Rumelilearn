export default function InstructorCard({ image, name }) {
  return (
    <div className="bg-blue-50 p-6 rounded-xl flex items-center gap-4">
      <img src={image} alt={name} className="w-16 h-16 rounded-full border-2 border-blue-200"/>
      <div>
        <div className="text-gray-500 text-xs uppercase font-bold">Eğitmen</div>
        <div className="text-xl font-bold text-gray-800">{name}</div>
      </div>
    </div>
  );
}