import { useState, useMemo } from 'react';
import { Download } from 'lucide-react';
import CategoryBar from './components/CategoryBar';
import SearchBar from './components/SearchBar';
import PictogramGrid from './components/PictogramGrid';
import SentenceBuilder from './components/SentenceBuilder';
import { 
  getAllCategories, 
  getPictogramsByCategory, 
  searchPictograms 
} from './services/arasaac';
import './App.css';

function App() {
  // State management
  const [selectedCategory, setSelectedCategory] = useState('people');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPictograms, setSelectedPictograms] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  // Get categories
  const categories = useMemo(() => getAllCategories(), []);

  // Get pictograms for current view
  const pictograms = useMemo(() => {
    if (searchQuery.trim().length >= 2) {
      setIsSearching(true);
      return searchPictograms(searchQuery);
    } else {
      setIsSearching(false);
      return getPictogramsByCategory(selectedCategory);
    }
  }, [selectedCategory, searchQuery]);

  // Handle pictogram selection
  const handlePictogramClick = (pictogram) => {
    // Check if already selected
    const exists = selectedPictograms.find(p => p.id === pictogram.id);
    if (exists) {
      // Remove if already exists
      setSelectedPictograms(prev => prev.filter(p => p.id !== pictogram.id));
    } else {
      // Add to selection
      setSelectedPictograms(prev => [...prev, pictogram]);
    }
  };

  // Handle removing pictogram from sentence
  const handleRemovePictogram = (index) => {
    setSelectedPictograms(prev => prev.filter((_, i) => i !== index));
  };

  // Handle clearing sentence
  const handleClearSentence = () => {
    setSelectedPictograms([]);
  };

  // Handle search
  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  // Handle clear search
  const handleClearSearch = () => {
    setSearchQuery('');
  };

  return (
    <div className="app">
      <header className="app__header">
        <a 
          className="app__download-btn"
          href="/download/app-debug.apk"
          download="arasaac-communicator.apk"
          aria-label="Download application"
          title="Download APK"
        >
          <Download size={20} />
        </a>

        <h1 className="app__title">
          <span className="app__title-icon">🗣️</span>
          Communicator
        </h1>
        <p className="app__subtitle">
          Build sentences with pictures
        </p>
      </header>

      <SentenceBuilder
        selectedPictograms={selectedPictograms}
        onRemovePictogram={handleRemovePictogram}
        onClear={handleClearSentence}
      />

      <SearchBar
        value={searchQuery}
        onSearch={handleSearch}
        onClear={handleClearSearch}
      />

      <CategoryBar
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <main className="app__main">
        {isSearching && searchQuery.trim().length >= 2 && (
          <div className="app__search-info">
            Searching for: <strong>"{searchQuery}"</strong>
          </div>
        )}
        <PictogramGrid
          pictograms={pictograms}
          onPictogramClick={handlePictogramClick}
          selectedPictograms={selectedPictograms}
        />
      </main>

      <footer className="app__footer">
        <p>
          Pictograms from{' '}
          <a 
            href="https://arasaac.org" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            ARASAAC
          </a>
          {' '}| Built with React
        </p>
      </footer>
    </div>
  );
}

export default App;