import { Search, X } from 'lucide-react';
import './SearchBar.css';

/**
 * SearchBar component - allows users to search for pictograms
 */
export default function SearchBar({ value, onSearch, onClear }) {
  const handleChange = (e) => {
    onSearch(e.target.value);
  };

  const handleClear = () => {
    onClear();
  };

  return (
    <div className="search-bar">
      <div className="search-bar__container">
        <Search className="search-bar__icon" size={20} />
        <input
          type="text"
          className="search-bar__input"
          placeholder="Search pictograms..."
          value={value}
          onChange={handleChange}
          aria-label="Search pictograms"
          autoComplete="off"
        />
        {value && (
          <button
            className="search-bar__clear"
            onClick={handleClear}
            aria-label="Clear search"
            title="Clear search"
          >
            <X size={18} />
          </button>
        )}
      </div>
    </div>
  );
}