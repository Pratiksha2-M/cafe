import { Star } from "lucide-react";
import { Review } from "@/data/reviews";

export default function ReviewCard({ review }: { review: Review }) {
  const { name, avatar, rating, text, date } = review;

  return (
    <div className="bg-white/70 backdrop-blur-md border border-secondary p-6 rounded-2xl shadow-sm flex flex-col h-full">
      {/* Google Identity Line */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          {/* Avatar */}
          <img
            src={avatar}
            alt={name}
            className="w-10 h-10 rounded-full object-cover border border-secondary"
            loading="lazy"
          />
          <div>
            <h4 className="text-sm font-semibold text-dark font-body">{name}</h4>
            <span className="text-[10px] text-dark/40 font-body block">{date}</span>
          </div>
        </div>

        {/* Google Logo Placeholder (G badge) */}
        <div className="w-5 h-5 flex items-center justify-center bg-gray-100 rounded-full shadow-inner">
          <svg className="w-3 h-3 text-red-500" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.24 10.285V13.4h6.887C18.2 15.614 15.645 18 12.24 18c-3.86 0-7-3.14-7-7s3.14-7 7-7c1.86 0 3.42.71 4.59 1.84l2.42-2.42C17.78 2.01 15.17 1 12.24 1 6.64 1 2 5.64 2 11.24s4.64 10.24 10.24 10.24c5.79 0 10.24-4.07 10.24-10.24 0-.69-.08-1.36-.22-1.95H12.24z" />
          </svg>
        </div>
      </div>

      {/* Star Rating */}
      <div className="flex space-x-0.5 mb-3">
        {Array.from({ length: 5 }).map((_, idx) => (
          <Star
            key={idx}
            className={`w-4 h-4 ${
              idx < rating ? "text-gold fill-gold" : "text-gray-300"
            }`}
          />
        ))}
      </div>

      {/* Review Content */}
      <p className="text-xs md:text-sm text-dark/85 font-body leading-relaxed flex-grow italic">
        "{text}"
      </p>
    </div>
  );
}
