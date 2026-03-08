import Rating from './Rating';

export default function ReviewList({ reviews }) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Öğrenci Yorumları</h2>
      <div className="space-y-4">
        {reviews.map((review, i) => (
          <div key={i} className="border-b pb-4 last:border-0">
            <div className="flex justify-between mb-1">
              <span className="font-bold text-gray-800">{review.user}</span>
              <Rating rating={review.rating} />
            </div>
            <p className="text-gray-600 text-sm">{review.comment}</p>
            <div className="text-gray-400 text-xs mt-1">{review.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
}