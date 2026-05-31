import { useState, useEffect } from 'react';
import PictogramCard from './PictogramCard';
import { useTextToSpeech } from '../hooks/useTextToSpeech';
import { Trash2, Volume2, Copy, RefreshCw } from 'lucide-react';
import './SentenceBuilder.css';

/**
 * SentenceBuilder component - displays selected pictograms as a sentence
 */
export default function SentenceBuilder({ 
  selectedPictograms, 
  onRemovePictogram, 
  onClear, 
  onSpeak 
}) {
  const { speak, isSpeaking, stop, isSupported, isReady, voices, reloadVoices } = useTextToSpeech();
  const [copied, setCopied] = useState(false);
  const [showDebug, setShowDebug] = useState(false);

  const sentenceText = selectedPictograms.map(p => p.keyword).join(' ');

  const handleSpeak = () => {
    console.log('🔊 Speak button clicked');
    console.log('   isSupported:', isSupported);
    console.log('   isReady:', isReady);
    console.log('   voices.length:', voices.length);
    console.log('   sentenceText:', sentenceText);
    
    if (!isSupported) {
      alert('❌ Text-to-speech is NOT supported in your browser.\n\nPlease try:\n• Google Chrome\n• Microsoft Edge\n• Safari\n• Firefox (limited support)');
      return;
    }
    
    if (!isReady) {
      alert('⏳ Voices are still loading. Please wait a moment and try again.');
      return;
    }

    if (voices.length === 0) {
      alert('⚠️ No voices available. Try reloading voices.');
      return;
    }
    
    if (isSpeaking) {
      console.log('⏹ Stopping speech');
      stop();
    } else if (selectedPictograms.length > 0 && sentenceText.trim()) {
      console.log('▶ Starting speech:', sentenceText);
      speak(sentenceText, {
        rate: 0.8,
        pitch: 1.0,
        volume: 1.0,
        onEnd: () => {
          console.log('✅ Speech completed');
          if (onSpeak) onSpeak();
        },
        onError: (err) => {
          console.error('❌ Speech error:', err);
          alert('❌ Error speaking text. Please try again.\n\nError: ' + err.error);
        }
      });
    } else {
      console.warn('⚠️ No pictograms selected or empty sentence');
    }
  };

  const handleCopy = async () => {
    if (!sentenceText) return;
    
    try {
      await navigator.clipboard.writeText(sentenceText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text:', err);
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = sentenceText;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (selectedPictograms.length === 0) {
    return (
      <div className="sentence-builder sentence-builder--empty">
        <div className="sentence-builder__placeholder">
          <span className="sentence-builder__placeholder-icon">📝</span>
          <p className="sentence-builder__placeholder-text">
            Tap pictograms to build a sentence
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="sentence-builder">
      <div className="sentence-builder__pictograms">
        {selectedPictograms.map((pictogram, index) => (
          <div key={`${pictogram.id}-${index}`} className="sentence-builder__item">
            <PictogramCard
              pictogram={pictogram}
              size="small"
              onClick={() => onRemovePictogram(index)}
            />
            <button
              className="sentence-builder__remove"
              onClick={() => onRemovePictogram(index)}
              aria-label={`Remove ${pictogram.keyword}`}
              title="Remove"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <div className="sentence-builder__text">
        <span className="sentence-builder__sentence">{sentenceText}</span>
      </div>

      <div className="sentence-builder__actions">
        <button
          className="sentence-builder__action-btn sentence-builder__action-btn--speak"
          onClick={handleSpeak}
          disabled={!isSupported || !isReady || selectedPictograms.length === 0}
          aria-label={isSpeaking ? 'Stop speaking' : 'Speak sentence'}
          title={!isSupported ? 'Text-to-speech not supported' : !isReady ? 'Voices loading...' : ''}
        >
          <Volume2 size={20} />
          {isSpeaking ? 'Stop' : 'Speak'}
        </button>

        <button
          className="sentence-builder__action-btn sentence-builder__action-btn--copy"
          onClick={handleCopy}
          disabled={selectedPictograms.length === 0}
          aria-label="Copy sentence"
        >
          <Copy size={20} />
          {copied ? 'Copied!' : 'Copy'}
        </button>

        <button
          className="sentence-builder__action-btn sentence-builder__action-btn--clear"
          onClick={onClear}
          disabled={selectedPictograms.length === 0}
          aria-label="Clear sentence"
        >
          <Trash2 size={20} />
          Clear
        </button>

        <button
          className="sentence-builder__action-btn sentence-builder__action-btn--reload"
          onClick={reloadVoices}
          aria-label="Reload voices"
          title="Reload voices if speech not working"
        >
          <RefreshCw size={20} />
          Reload
        </button>
      </div>
      
      {/* Status indicators */}
      <div className="sentence-builder__status">
        {!isSupported && (
          <div className="sentence-builder__status-item sentence-builder__status-item--error">
            ⚠️ Text-to-speech NOT supported
          </div>
        )}
        {isSupported && !isReady && (
          <div className="sentence-builder__status-item sentence-builder__status-item--warning">
            ⏳ Loading voices...
          </div>
        )}
        {isSupported && isReady && voices.length === 0 && (
          <div className="sentence-builder__status-item sentence-builder__status-item--warning">
            ⚠️ No voices loaded - click "Reload"
          </div>
        )}
        {isSupported && isReady && voices.length > 0 && (
          <div className="sentence-builder__status-item sentence-builder__status-item--success">
            ✅ Ready ({voices.length} voices)
          </div>
        )}
      </div>

      {/* Debug info (click to toggle) */}
      {showDebug && (
        <div className="sentence-builder__debug">
          <button 
            className="sentence-builder__debug-toggle"
            onClick={() => setShowDebug(false)}
          >
            Hide Debug
          </button>
          <pre>
            {JSON.stringify({
              isSupported,
              isReady,
              voicesCount: voices.length,
              selectedVoice: selectedVoice?.name,
              sentenceText,
              isSpeaking
            }, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}