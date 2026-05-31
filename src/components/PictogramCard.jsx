import { useState } from 'react';
import './PictogramCard.css';

/**
 * PictogramCard component - displays a single pictogram with its keyword
 */
export default function PictogramCard({ pictogram, onClick, isSelected, size = 'medium' }) {
  const [imageError, setImageError] = useState(false);

  const handleClick = () => {
    if (onClick) {
      onClick(pictogram);
    }
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const sizeClasses = {
    small: 'pictogram-card--small',
    medium: 'pictogram-card--medium',
    large: 'pictogram-card--large'
  };

  return (
    <button
      className={`pictogram-card ${sizeClasses[size] || ''} ${isSelected ? 'pictogram-card--selected' : ''}`}
      onClick={handleClick}
      aria-label={pictogram.keyword}
      title={pictogram.keyword}
    >
      <div className="pictogram-card__image-container">
        {imageError ? (
          <div className="pictogram-card__fallback">
            <span className="pictogram-card__fallback-text">
              {pictogram.keyword.charAt(0).toUpperCase()}
            </span>
          </div>
        ) : (
          <img
            src={pictogram.imageUrl}
            alt={pictogram.keyword}
            className="pictogram-card__image"
            onError={handleImageError}
            loading="lazy"
          />
        )}
      </div>
      <span className="pictogram-card__text">{pictogram.keyword}</span>
    </button>
  );
}