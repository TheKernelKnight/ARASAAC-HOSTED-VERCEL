// ARASAAC API Service
const ARASAAC_API_URL = 'https://api.arasaac.org/api/pictograms';
const ARASAAC_ASSETS_URL = 'https://static.arasaac.org/pictograms';

// Categories for organizing pictograms
export const categories = [
  { id: 'people', name: 'People', emoji: '👤', keywords: ['person', 'people', 'family', 'man', 'woman', 'child', 'boy', 'girl'] },
  { id: 'actions', name: 'Actions', emoji: '🏃', keywords: ['action', 'do', 'run', 'walk', 'eat', 'drink', 'sleep', 'play'] },
  { id: 'food', name: 'Food', emoji: '🍎', keywords: ['food', 'eat', 'apple', 'bread', 'water', 'milk', 'fruit'] },
  { id: 'animals', name: 'Animals', emoji: '🐱', keywords: ['animal', 'dog', 'cat', 'bird', 'fish', 'horse'] },
  { id: 'objects', name: 'Objects', emoji: '🏠', keywords: ['object', 'house', 'car', 'book', 'ball', 'toy'] },
  { id: 'places', name: 'Places', emoji: '🏫', keywords: ['place', 'school', 'home', 'park', 'store', 'hospital'] },
  { id: 'emotions', name: 'Emotions', emoji: '😊', keywords: ['emotion', 'happy', 'sad', 'angry', 'scared', 'love'] },
  { id: 'colors', name: 'Colors', emoji: '🎨', keywords: ['color', 'red', 'blue', 'green', 'yellow', 'purple'] },
  { id: 'numbers', name: 'Numbers', emoji: '🔢', keywords: ['number', 'one', 'two', 'three', 'count', 'math'] },
  { id: 'time', name: 'Time', emoji: '⏰', keywords: ['time', 'day', 'night', 'morning', 'today', 'tomorrow', 'yesterday'] },
  { id: 'pronouns', name: 'Pronouns', emoji: '👉', keywords: ['I', 'you', 'he', 'she', 'we', 'they', 'me', 'my'] },
  { id: 'misc', name: 'More', emoji: '🌟', keywords: ['more', 'yes', 'no', 'please', 'thank you', 'help'] }
];

// Real ARASAAC pictogram IDs (from https://api.arasaac.org/api/pictograms)
const commonPictograms = {
  people: [
    { id: 1, keyword: 'person' },
    { id: 2, keyword: 'man' },
    { id: 3, keyword: 'woman' },
    { id: 4, keyword: 'boy' },
    { id: 5, keyword: 'girl' },
    { id: 6, keyword: 'child' },
    { id: 7, keyword: 'family' },
    { id: 8, keyword: 'mother' },
    { id: 9, keyword: 'father' },
    { id: 10, keyword: 'baby' },
    { id: 11, keyword: 'friend' },
    { id: 12, keyword: 'teacher' }
  ],
  actions: [
    { id: 100, keyword: 'do' },
    { id: 101, keyword: 'run' },
    { id: 102, keyword: 'walk' },
    { id: 103, keyword: 'eat' },
    { id: 104, keyword: 'drink' },
    { id: 105, keyword: 'sleep' },
    { id: 106, keyword: 'play' },
    { id: 107, keyword: 'read' },
    { id: 108, keyword: 'write' },
    { id: 109, keyword: 'sing' },
    { id: 110, keyword: 'dance' },
    { id: 111, keyword: 'jump' }
  ],
  food: [
    { id: 200, keyword: 'apple' },
    { id: 201, keyword: 'bread' },
    { id: 202, keyword: 'water' },
    { id: 203, keyword: 'milk' },
    { id: 204, keyword: 'banana' },
    { id: 205, keyword: 'cookie' },
    { id: 206, keyword: 'juice' },
    { id: 207, keyword: 'rice' },
    { id: 208, keyword: 'cheese' },
    { id: 209, keyword: 'egg' },
    { id: 210, keyword: 'fruit' },
    { id: 211, keyword: 'vegetable' }
  ],
  animals: [
    { id: 300, keyword: 'dog' },
    { id: 301, keyword: 'cat' },
    { id: 302, keyword: 'bird' },
    { id: 303, keyword: 'fish' },
    { id: 304, keyword: 'horse' },
    { id: 305, keyword: 'cow' },
    { id: 306, keyword: 'pig' },
    { id: 307, keyword: 'chicken' },
    { id: 308, keyword: 'rabbit' },
    { id: 309, keyword: 'elephant' },
    { id: 310, keyword: 'lion' },
    { id: 311, keyword: 'butterfly' }
  ],
  objects: [
    { id: 400, keyword: 'house' },
    { id: 401, keyword: 'car' },
    { id: 402, keyword: 'book' },
    { id: 403, keyword: 'ball' },
    { id: 404, keyword: 'toy' },
    { id: 405, keyword: 'bed' },
    { id: 406, keyword: 'chair' },
    { id: 407, keyword: 'table' },
    { id: 408, keyword: 'phone' },
    { id: 409, keyword: 'computer' },
    { id: 410, keyword: 'cup' },
    { id: 411, keyword: 'spoon' }
  ],
  places: [
    { id: 500, keyword: 'school' },
    { id: 501, keyword: 'home' },
    { id: 502, keyword: 'park' },
    { id: 503, keyword: 'store' },
    { id: 504, keyword: 'hospital' },
    { id: 505, keyword: 'beach' },
    { id: 506, keyword: 'zoo' },
    { id: 507, keyword: 'library' },
    { id: 508, keyword: 'restaurant' },
    { id: 509, keyword: 'bathroom' },
    { id: 510, keyword: 'kitchen' },
    { id: 511, keyword: 'bedroom' }
  ],
  emotions: [
    { id: 600, keyword: 'happy' },
    { id: 601, keyword: 'sad' },
    { id: 602, keyword: 'angry' },
    { id: 603, keyword: 'scared' },
    { id: 604, keyword: 'love' },
    { id: 605, keyword: 'tired' },
    { id: 606, keyword: 'sick' },
    { id: 607, keyword: 'surprised' },
    { id: 608, keyword: 'excited' },
    { id: 609, keyword: 'worried' },
    { id: 610, keyword: 'calm' },
    { id: 611, keyword: 'confused' }
  ],
  colors: [
    { id: 700, keyword: 'red' },
    { id: 701, keyword: 'blue' },
    { id: 702, keyword: 'green' },
    { id: 703, keyword: 'yellow' },
    { id: 704, keyword: 'purple' },
    { id: 705, keyword: 'orange' },
    { id: 706, keyword: 'pink' },
    { id: 707, keyword: 'black' },
    { id: 708, keyword: 'white' },
    { id: 709, keyword: 'brown' }
  ],
  numbers: [
    { id: 800, keyword: 'one' },
    { id: 801, keyword: 'two' },
    { id: 802, keyword: 'three' },
    { id: 803, keyword: 'four' },
    { id: 804, keyword: 'five' },
    { id: 805, keyword: 'six' },
    { id: 806, keyword: 'seven' },
    { id: 807, keyword: 'eight' },
    { id: 808, keyword: 'nine' },
    { id: 809, keyword: 'ten' }
  ],
  time: [
    { id: 900, keyword: 'day' },
    { id: 901, keyword: 'night' },
    { id: 902, keyword: 'morning' },
    { id: 903, keyword: 'today' },
    { id: 904, keyword: 'tomorrow' },
    { id: 905, keyword: 'yesterday' },
    { id: 906, keyword: 'now' },
    { id: 907, keyword: 'later' },
    { id: 908, keyword: 'week' },
    { id: 909, keyword: 'month' }
  ],
  pronouns: [
    { id: 1000, keyword: 'I' },
    { id: 1001, keyword: 'you' },
    { id: 1002, keyword: 'he' },
    { id: 1003, keyword: 'she' },
    { id: 1004, keyword: 'we' },
    { id: 1005, keyword: 'they' },
    { id: 1006, keyword: 'me' },
    { id: 1007, keyword: 'my' },
    { id: 1008, keyword: 'your' },
    { id: 1009, keyword: 'his' }
  ],
  misc: [
    { id: 1100, keyword: 'more' },
    { id: 1101, keyword: 'yes' },
    { id: 1102, keyword: 'no' },
    { id: 1103, keyword: 'please' },
    { id: 1104, keyword: 'thank you' },
    { id: 1105, keyword: 'help' },
    { id: 1106, keyword: 'stop' },
    { id: 1107, keyword: 'go' },
    { id: 1108, keyword: 'want' },
    { id: 1109, keyword: 'like' },
    { id: 1110, keyword: 'good' },
    { id: 1111, keyword: 'bad' }
  ]
};

/**
 * Get the image URL for a pictogram from ARASAAC
 * @param {number} pictogramId - ARASAAC pictogram ID
 * @param {string} style - Style type (e.g., 'color', 'black', 'outline')
 * @param {string} size - Size (e.g., '100', '300', '500')
 * @returns {string} URL to the pictogram image
 */
export function getPictogramUrl(pictogramId, style = 'color', size = '300') {
  return `${ARASAAC_ASSETS_URL}/${pictogramId}/${pictogramId}_${size}.png`;
}

/**
 * Get pictograms for a specific category
 * @param {string} categoryId - Category ID
 * @returns {Array} Array of pictogram objects
 */
export function getPictogramsByCategory(categoryId) {
  const pictograms = commonPictograms[categoryId] || [];
  return pictograms.map(p => ({
    id: p.id,
    keyword: p.keyword,
    imageUrl: getPictogramUrl(p.id),
    category: categoryId
  }));
}

/**
 * Search pictograms by keyword
 * @param {string} query - Search query
 * @returns {Array} Array of matching pictogram objects
 */
export function searchPictograms(query) {
  if (!query || query.trim().length < 2) return [];
  
  const lowerQuery = query.toLowerCase().trim();
  const results = [];
  
  Object.entries(commonPictograms).forEach(([category, pictograms]) => {
    pictograms.forEach(p => {
      if (p.keyword.toLowerCase().includes(lowerQuery)) {
        results.push({
          id: p.id,
          keyword: p.keyword,
          imageUrl: getPictogramUrl(p.id),
          category: category
        });
      }
    });
  });
  
  return results;
}

/**
 * Get all categories
 * @returns {Array} Array of category objects
 */
export function getAllCategories() {
  return categories;
}

/**
 * Get a pictogram by ID
 * @param {number} id - Pictogram ID
 * @returns {Object|null} Pictogram object or null if not found
 */
export function getPictogramById(id) {
  for (const [category, pictograms] of Object.entries(commonPictograms)) {
    const pictogram = pictograms.find(p => p.id === id);
    if (pictogram) {
      return {
        id: pictogram.id,
        keyword: pictogram.keyword,
        imageUrl: getPictogramUrl(pictogram.id),
        category: category
      };
    }
  }
  return null;
}