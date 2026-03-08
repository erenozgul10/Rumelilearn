export default function ProgressBar({ progress, showLabel = true }) {
  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between text-xs font-bold mb-1 text-green-600">
          <span>{progress === 100 ? "Tamamlandı" : "İlerleme"}</span>
          <span>%{progress}</span>
        </div>
      )}
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div 
          className={`h-2.5 rounded-full transition-all duration-500 ${progress === 100 ? 'bg-green-500' : 'bg-green-600'}`} 
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
}