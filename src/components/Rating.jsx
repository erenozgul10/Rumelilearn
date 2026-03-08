export default function Rating({ rating, showCount, reviewCount }) {
  return (
    <div className="flex items-center gap-1 text-yellow-500 text-sm font-bold">
      <span>★</span>
      <span>{rating}</span>
      {showCount && <span className="text-gray-400 text-xs font-normal">({reviewCount})</span>}
    </div>
  );
}