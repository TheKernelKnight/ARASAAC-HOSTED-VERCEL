import PictogramCard from './PictogramCard';
import './PictogramGrid.css';

/**
 * PictogramGrid component - displays a grid of pictograms
 */
export default function PictogramGrid({ 
  pictograms, 
  onPictogramClick, 
  selectedPictograms,
  isLoading 
}) {
  if (isLoading) {
    return (
      <div className="pictogram-grid pictogram-grid--loading">
        <div className="pictogram-grid__loader">
          <div className="pictogram-grid__loader-spinner"></div>
          <p>Loading pictograms...</p>
        </div>
      </div>
    );
  }

  if (pictograms.length === 0) {
    return (
      <div className="pictogram-grid pictogram-grid--empty">
        <div className="pictogram-grid__empty">
          <span className="pictogram-grid__empty-icon">🔍</span>
          <p>No pictograms found</p>
        </div>
      </div>
    );
  }

  const isSelected = (pictogram) => {
    return selectedPictograms.some(p => p.id === pictogram.id);
  };

  return (
    <div className="pictogram-grid">
      {pictograms.map((pictogram) => (
        <PictogramCard
          key={pictogram.id}
          pictogram={pictogram}
          onClick={onPictogramClick}
          isSelected={isSelected(pictogram)}
          size="medium"
        />
      ))}
    </div>
  );
}