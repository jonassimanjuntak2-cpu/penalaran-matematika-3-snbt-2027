import { useCallback, useEffect, useRef, useState } from 'react';

export type NarratorStatus = 'idle' | 'playing' | 'paused' | 'unsupported';

interface UseSpeechNarratorResult {
  status: NarratorStatus;
  rate: number;
  setRate: (rate: number) => void;
  activeLabel: string | null;
  activeLang: 'id-ID' | 'en-US';
  speak: (text: string, lang: 'id-ID' | 'en-US', label: string) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
}

function pickBestVoice(voices: SpeechSynthesisVoice[], lang: 'id-ID' | 'en-US'): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const targetPrefix = lang.slice(0, 2).toLowerCase();
  const exactMatches = voices.filter((v) => v.lang.toLowerCase().replace('_', '-') === lang.toLowerCase());
  const prefixMatches = voices.filter((v) => v.lang.toLowerCase().startsWith(targetPrefix));

  const candidates = exactMatches.length > 0 ? exactMatches : prefixMatches;
  if (!candidates.length) return null;

  // Utamakan suara lokal atau neural/natural/Google jika tersedia pada perangkat
  const preferred = candidates.find((v) =>
    /google|natural|neural|microsoft|gadis|ardi|samantha|aria|damayanti/i.test(v.name)
  );
  return preferred ?? candidates[0];
}

export function useSpeechNarrator(): UseSpeechNarratorResult {
  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [status, setStatus] = useState<NarratorStatus>(isSupported ? 'idle' : 'unsupported');
  const [rate, setRateState] = useState<number>(1.0);
  const [activeLabel, setActiveLabel] = useState<string | null>(null);
  const [activeLang, setActiveLang] = useState<'id-ID' | 'en-US'>('id-ID');
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const utteranceIdRef = useRef<number>(0);

  useEffect(() => {
    if (!isSupported) return;
    const synth = window.speechSynthesis;

    const loadVoices = () => {
      voicesRef.current = synth.getVoices();
    };
    loadVoices();
    synth.addEventListener?.('voiceschanged', loadVoices);

    return () => {
      utteranceIdRef.current += 1;
      synth.cancel();
      synth.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, [isSupported]);

  const stop = useCallback(() => {
    if (!isSupported) return;
    utteranceIdRef.current += 1;
    window.speechSynthesis.cancel();
    setStatus('idle');
    setActiveLabel(null);
  }, [isSupported]);

  const pause = useCallback(() => {
    if (!isSupported) return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setStatus('paused');
    }
  }, [isSupported]);

  const resume = useCallback(() => {
    if (!isSupported) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setStatus('playing');
    }
  }, [isSupported]);

  const speak = useCallback(
    (text: string, lang: 'id-ID' | 'en-US', label: string) => {
      if (!isSupported || !text.trim()) return;
      const synth = window.speechSynthesis;

      // Hentikan pembacaan sebelumnya agar tidak tumpang tindih
      utteranceIdRef.current += 1;
      const myId = utteranceIdRef.current;
      synth.cancel();

      const cleanedText = text
        .replace(/\*\*/g, '')
        .replace(/\s+/g, ' ')
        .trim();

      const utterance = new SpeechSynthesisUtterance(cleanedText);
      utterance.lang = lang;
      utterance.rate = rate;
      utterance.pitch = 1.0;

      const availableVoices = voicesRef.current.length > 0 ? voicesRef.current : synth.getVoices();
      const voice = pickBestVoice(availableVoices, lang);
      if (voice) {
        utterance.voice = voice;
      }

      utterance.onstart = () => {
        if (utteranceIdRef.current !== myId) return;
        setStatus('playing');
        setActiveLabel(label);
        setActiveLang(lang);
      };

      utterance.onend = () => {
        if (utteranceIdRef.current !== myId) return;
        setStatus('idle');
        setActiveLabel(null);
      };

      utterance.onerror = () => {
        if (utteranceIdRef.current !== myId) return;
        setStatus('idle');
        setActiveLabel(null);
      };

      setActiveLabel(label);
      setActiveLang(lang);
      setStatus('playing');
      synth.speak(utterance);
    },
    [isSupported, rate]
  );

  const setRate = useCallback((nextRate: number) => {
    const clamped = Math.max(0.7, Math.min(1.75, nextRate));
    setRateState(clamped);
  }, []);

  return {
    status,
    rate,
    setRate,
    activeLabel,
    activeLang,
    speak,
    pause,
    resume,
    stop,
  };
}
