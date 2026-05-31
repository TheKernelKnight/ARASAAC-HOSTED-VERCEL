# ARASAAC Communicator

A communication application for deaf children using ARASAAC pictograms, built with React.

## 🌟 Features

- **Visual Communication**: Browse and select from hundreds of ARASAAC pictograms organized by category
- **Sentence Builder**: Create sentences by combining multiple pictograms
- **Text-to-Speech**: Convert pictogram sentences to spoken words using Web Speech API
- **Search Functionality**: Quickly find pictograms by keyword
- **Category Navigation**: Browse pictograms by categories (People, Actions, Food, Animals, etc.)
- **Copy to Clipboard**: Copy sentences as text for sharing
- **Child-Friendly Design**: Colorful, engaging interface with large touch targets
- **Responsive**: Works on desktop, tablet, and mobile devices
- **Accessible**: Keyboard navigation and screen reader support

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ARASAAC
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📱 How to Use

1. **Browse Categories**: Use the category bar at the top to browse pictograms by category
2. **Search**: Type in the search bar to find specific pictograms
3. **Build Sentences**: Tap on pictograms to add them to your sentence
4. **Speak**: Click the "Speak" button to hear the sentence spoken aloud
5. **Copy**: Click "Copy" to copy the sentence as text
6. **Clear**: Click "Clear" to start over

## 🎨 Design Features

- **Child-Friendly Interface**: Uses Comic Sans MS font and bright, engaging colors
- **Large Touch Targets**: Easy for children to tap on tablets and phones
- **Visual Feedback**: Hover and selection states for better interaction
- **Smooth Animations**: Gentle animations that don't overwhelm
- **Gradient Backgrounds**: Soft, appealing color schemes

## 🗂️ Project Structure

```
src/
├── components/
│   ├── CategoryBar.jsx          # Category navigation bar
│   ├── CategoryBar.css
│   ├── PictogramCard.jsx        # Individual pictogram card
│   ├── PictogramCard.css
│   ├── PictogramGrid.jsx        # Grid of pictograms
│   ├── PictogramGrid.css
│   ├── SearchBar.jsx            # Search input
│   ├── SearchBar.css
│   └── SentenceBuilder.jsx      # Sentence display and actions
│   └── SentenceBuilder.css
├── hooks/
│   └── useTextToSpeech.js       # Text-to-speech hook
├── services/
│   └── arasaac.js               # ARASAAC API integration
├── App.jsx                      # Main application component
├── App.css
├── main.jsx                     # Application entry point
└── index.css                    # Global styles
```

## 🌐 ARASAAC API

This application uses the ARASAAC (Aragonese Portal of Augmentative and Alternative Communication) pictogram database.

- **API Documentation**: https://api.arasaac.org/
- **Pictograms**: https://arasaac.org/
- **License**: ARASAAC pictograms are licensed under Creative Commons (BY-NC-SA)

## 🛠️ Technologies Used

- **React** - UI library
- **Vite** - Build tool and development server
- **Lucide React** - Icon library
- **Web Speech API** - Text-to-speech functionality
- **CSS3** - Styling with modern features

## ♿ Accessibility

- Keyboard navigation support
- ARIA labels and roles
- Focus indicators
- Screen reader compatible
- Reduced motion support for users who prefer it
- High contrast text and interactive elements

## 📄 License

This project is built using ARASAAC pictograms, which are licensed under Creative Commons BY-NC-SA.

The application code is provided for educational purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 🙏 Acknowledgments

- **ARASAAC** - For providing free pictograms for augmentative communication
- **React Team** - For the amazing UI library
- **Vite Team** - For the fast build tool

## 📞 Support

For questions or issues, please open an issue in the repository.

---

Built with ❤️ for the deaf and hard-of-hearing community# ARASAAC-HOSTED-VERCEL
# ARASAAC-HOSTED-VERCEL
# ARASAAC-HOSTED-VERCEL
