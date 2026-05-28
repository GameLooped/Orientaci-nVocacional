import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Sparkles, AlertCircle } from 'lucide-react';

interface TTSReaderProps {
  textToSay: string;
}

export default function TTSReader({ textToSay }: TTSReaderProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [voiceVolume, setVoiceVolume] = useState(1);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Initialize Speech Synthesis
  useEffect(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      synthRef.current = window.speechSynthesis;
      
      const loadVoices = () => {
        const voices = window.speechSynthesis.getVoices();
        // Look for representative Spanish speaking voices
        const spanishVoice = voices.find(v => v.lang.startsWith('es-') || v.lang.includes('Spanish')) || null;
        setSelectedVoice(spanishVoice);
      };

      loadVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    } else {
      setSpeechSupported(false);
    }

    // Clean up on unmount
    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  // Whenever the question text changes, automatically stop any current speech
  useEffect(() => {
    stopSpeech();
  }, [textToSay]);

  const speak = () => {
    if (!speechSupported || !synthRef.current) return;

    // Stop current speaking if any
    synthRef.current.cancel();

    // Create new utterance
    const utterance = new SpeechSynthesisUtterance(textToSay);
    utteranceRef.current = utterance;
    
    // Configure voice properties
    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }
    
    // Language fallback
    utterance.lang = 'es-ES';
    utterance.volume = voiceVolume;
    utterance.rate = 1.05; // Slightly faster for natural fluid conversations
    utterance.pitch = 1.0;

    // Callbacks
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = (e) => {
      console.error("Speech Synthesis Error:", e);
      setIsSpeaking(false);
    };

    synthRef.current.speak(utterance);
  };

  const stopSpeech = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
    }
    setIsSpeaking(false);
  };

  const handleToggleSpeak = () => {
    if (isSpeaking) {
      stopSpeech();
    } else {
      speak();
    }
  };

  if (!speechSupported) {
    return (
      <div className="flex items-center gap-1.5 text-[10px] text-[#2D2D2A]/65 bg-[#F5F5F0]/60 p-2.5 px-3 rounded-xl border border-black/5 font-mono mt-1 w-full justify-center">
        <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
        <span>Texto a Voz no soportado en este iFrame/Navegador</span>
      </div>
    );
  }

  return (
    <div id="tts-controller-bar" className="bg-[#F5F5F0] border border-black/10 rounded-2xl p-3 flex flex-col gap-2 z-10 transition-colors">
      <div className="flex items-center justify-between gap-3">
        {/* State description */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <button
              id="speech-toggle-trigger-btn"
              onClick={handleToggleSpeak}
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
                isSpeaking 
                  ? 'bg-[#5A5A40] text-white shadow-md scale-105'
                  : 'bg-white hover:bg-[#F5F5F0] hover:text-[#5A5A40] text-[#2D2D2A]/80 border border-black/15'
              }`}
            >
              {isSpeaking ? (
                <Volume2 className="w-4 h-4 animate-pulse" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
            </button>
            
            {/* Pulsing indicator if speaking */}
            {isSpeaking && (
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E68A5C] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#E68A5C]"></span>
              </span>
            )}
          </div>

          <div>
            <span className="text-[10px] font-mono font-semibold uppercase text-[#5A5A40] block tracking-wider">
              Asistencia Vocacional de Voz
            </span>
            <span className="text-[11px] text-[#2D2D2A]/60 block leading-tight">
              {isSpeaking 
                ? "Sintetizando locución de la pregunta..." 
                : "Haz clic para escuchar la pregunta en voz alta"
              }
            </span>
          </div>
        </div>

        {/* CSS Animated Soundwave Bars */}
        {isSpeaking && (
          <div className="flex items-end gap-0.5 h-5 pr-2">
            <div className="w-0.5 bg-[#5A5A40] animate-bounce" style={{ height: '70%', animationDuration: '0.6s' }}></div>
            <div className="w-0.5 bg-[#E68A5C] animate-bounce" style={{ height: '100%', animationDuration: '0.4s' }}></div>
            <div className="w-0.5 bg-[#5A5A40]/70 animate-bounce" style={{ height: '40%', animationDuration: '0.8s' }}></div>
            <div className="w-0.5 bg-[#E68A5C]/70 animate-bounce" style={{ height: '80%', animationDuration: '0.5s' }}></div>
            <div className="w-0.5 bg-[#5A5A40]/40 animate-bounce" style={{ height: '50%', animationDuration: '0.7s' }}></div>
          </div>
        )}
      </div>

      {/* Volúmen regulator */}
      <div className="flex items-center gap-2 pt-1.5 border-t border-black/5 text-[10px] text-[#2D2D2A]/50 justify-between font-mono">
        <label htmlFor="voice-volume-slider" className="text-[10px]">Volumen Voz:</label>
        <div className="flex items-center gap-2 flex-grow max-w-[200px]">
          <input
            id="voice-volume-slider"
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={voiceVolume}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              setVoiceVolume(val);
              if (utteranceRef.current) utteranceRef.current.volume = val;
            }}
            className="w-full h-1 bg-[#2D2D2A]/10 rounded-lg appearance-none cursor-pointer accent-[#5A5A40]"
          />
          <span className="min-w-[25px] text-right text-[#2D2D2A]">{Math.round(voiceVolume * 100)}%</span>
        </div>
      </div>
    </div>
  );
}
