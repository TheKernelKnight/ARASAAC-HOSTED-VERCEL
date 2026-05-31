import './CategoryBar.css';

/**
 * CategoryBar component - displays category buttons for filtering pictograms
 */
export default function CategoryBar({ categories, selectedCategory, onSelectCategory }) {
  return (
    <nav className="category-bar" aria-label="Pictogram categories">
      <div className="category-bar__scroll-container">
        <div className="category-bar__list">
          {categories.map((category) => (
            <button
              key={category.id}
              className={`category-bar__button ${
                selectedCategory === category.id ? 'category-bar__button--active' : ''
              }`}
              onClick={() => onSelectCategory(category.id)}
              aria-pressed={selectedCategory === category.id}
              title={category.name}
            >
              <span className="category-bar__emoji">{category.emoji}</span>
              <span className="category-bar__name">{category.name}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}