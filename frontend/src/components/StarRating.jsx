import { useState } from 'react';
import { Star } from 'lucide-react';

const RATING_LABELS = {
  1: 'Needs work',
  2: 'Fair',
  3: 'Good',
  4: 'Very Good',
  5: 'Outstanding!',
};

export default function StarRating({ value = 0, onRate, readOnly = false, showLabel = true, size = 20 }) {
  const [hoverValue, setHoverValue] = useState(0);
  const stars = [1, 2, 3, 4, 5];
  const activeRating = hoverValue || value;

  return (
    <div className={`star-rating-container ${readOnly ? 'readonly' : ''}`}>
      <div className="star-rating">
        {stars.map((n) => {
          const isFilled = n <= activeRating;
          return (
            <button
              type="button"
              key={n}
              disabled={readOnly}
              className={`star-btn ${isFilled ? 'filled' : ''} ${hoverValue === n ? 'active-hover' : ''}`}
              onMouseEnter={() => !readOnly && setHoverValue(n)}
              onMouseLeave={() => !readOnly && setHoverValue(0)}
              onClick={() => !readOnly && onRate && onRate(n)}
              title={!readOnly ? RATING_LABELS[n] : `${value} / 5 Stars`}
            >
              <Star size={size} fill={isFilled ? 'currentColor' : 'none'} strokeWidth={1.8} />
            </button>
          );
        })}
      </div>
      {!readOnly && showLabel && (
        <span className="rating-tooltip-label">
          {activeRating > 0 ? RATING_LABELS[activeRating] : 'Click to rate'}
        </span>
      )}
    </div>
  );
}
