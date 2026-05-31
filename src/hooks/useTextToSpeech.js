import { useState, useCallback, useEffect, useRef } from 'react';

/**
 * Custom hook for text-to-speech functionality
 * Provides reliable speech synthesis with proper voice loading and error handling
 */
export function useTextToSpeech() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [isSupported, setIsSupported] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const voicesLoadedRef = useRef(false);
  const speechSynthRef = useRef(null);

  // Initialize speech synthesis
  useEffect(() => {
    // Check if speech synthesis is supported
    if (!('speechSynthesis' in window)) {
      console.warn('❌ Speech Synthesis is NOT supported in this browser');
      setIsSupported(false);
      return;
    }

    setIsSupported(true);
    speechSynthRef.current = window.speechSynthesis;

    // Function to load voices
    const loadVoices = () => {
      if (voicesLoadedRef.current) return;
      
      const availableVoices = window.speechSynthesis.getVoices();
      
      if (availableVoices.length > 0) {
        setVoices(availableVoices);
        voicesLoadedRef.current = true;
        setIsReady(true);
        
        // Select preferred voice
        let preferredVoice = null;
        
        // Try to find a good English voice
        preferredVoice = availableVoices.find(voice => 
          voice.lang === 'en-US' && voice.name.includes('Female')
        ) || availableVoices.find(voice => 
          voice.lang === 'en-US' && voice.name.includes('female')
        ) || availableVoices.find(voice => 
          voice.lang === 'en-US'
        ) || availableVoices.find(voice => 
          voice.lang.startsWith('en')
        ) || availableVoices.find(voice => 
          voice.default
        ) || availableVoices[0];

        if (preferredVoice) {
          setSelectedVoice(preferredVoice);
          console.log('✅ Selected voice:', preferredVoice.name, '(', preferredVoice.lang, ')');
        } else {
          console.warn('⚠️ No suitable voice found');
        }
        
        console.log(`✅ Loaded ${availableVoices.length} voices`);
      }
    };

    // Load voices immediately
    loadVoices();

    // Chrome loads voices asynchronously
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    // Retry after a delay if voices haven't loaded
    const retryTimeout = setTimeout(() => {
      if (!voicesLoadedRef.current) {
        console.log('🔄 Retrying voice load...');
        loadVoices();
      }
    }, 500);

    // Another retry for stubborn browsers
    const finalRetry = setTimeout(() => {
      if (!voicesLoadedRef.current) {
        console.log('🔄 Final voice load attempt...');
        loadVoices();
        // Force mark as ready even without voices
        setIsReady(true);
      }
    }, 1000);

    return () => {
      clearTimeout(retryTimeout);
      clearTimeout(finalRetry);
      // Cancel any ongoing speech on unmount
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  /**
   * Speak text using Web Speech API
   * @param {string} text - Text to speak
   * @param {Object} options - Optional settings
   */
  const speak = useCallback((text, options = {}) => {
    if (!speechSynthRef.current) {
      console.error('❌ Speech synthesis not available');
      return;
    }

    if (!text || text.trim() === '') {
      console.warn('⚠️ No text provided to speak');
      return;
    }

    // Cancel any ongoing speech first
    speechSynthRef.current.cancel();

    // Small delay to ensure cancel completes
    setTimeout(() => {
      try {
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Apply options or use defaults
        utterance.rate = options.rate || 0.85;
        utterance.pitch = options.pitch || 1.0;
        utterance.volume = options.volume || 1.0;
        
        // Use selected voice or first available
        const voice = selectedVoice || voices[0];
        if (voice) {
          utterance.voice = voice;
        }
        
        // Language
        utterance.lang = voice?.lang || 'en-US';

        // Event handlers
        utterance.onstart = () => {
          console.log('🔊 Started speaking:', text.substring(0, 50) + (text.length > 50 ? '...' : ''));
          setIsSpeaking(true);
        };
        
        utterance.onend = () => {
          console.log('✅ Finished speaking');
          setIsSpeaking(false);
          if (options.onEnd) options.onEnd();
        };
        
        utterance.onerror = (event) => {
          console.error('❌ Speech error:', event.error);
          setIsSpeaking(false);
          if (options.onError) options.onError(event);
        };

        // Speak!
        speechSynthRef.current.speak(utterance);
        console.log('🎯 Queued utterance');
        
      } catch (error) {
        console.error('❌ Error creating utterance:', error);
        setIsSpeaking(false);
      }
    }, options.delay || 50);
  }, [selectedVoice, voices]);

  /**
   * Stop current speech
   */
  const stop = useCallback(() => {
    if (speechSynthRef.current) {
      speechSynthRef.current.cancel();
      setIsSpeaking(false);
      console.log('⏹ Stopped speech');
    }
  }, []);

  /**
   * Speak a list of words
   */
  const speakWords = useCallback((words, onWordSpeak, onEnd) => {
    if (!words || words.length === 0) return;
    const text = words.map(w => w.keyword).join(' ');
    speak(text, { onEnd });
  }, [speak]);

  /**
   * Manually trigger voice reload
   */
  const reloadVoices = useCallback(() => {
    voicesLoadedRef.current = false;
    if (speechSynthRef.current) {
      const availableVoices = speechSynthRef.current.getVoices();
      if (availableVoices.length > 0) {
        setVoices(availableVoices);
        voicesLoadedRef.current = true;
        setIsReady(true);
        
        const preferredVoice = availableVoices.find(v => v.default) || availableVoices[0];
        if (preferredVoice) {
          setSelectedVoice(preferredVoice);
        }
      }
    }
  }, []);

  return {
    isSpeaking,
    voices,
    selectedVoice,
    setSelectedVoice,
    speak,
    stop,
    speakWords,
    isSupported,
    isReady,
    reloadVoices
  };
}