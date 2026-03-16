import { useState, useCallback, useEffect } from 'react';
import { 
  generatePassword, 
  generatePassphrase,
  getPasswordStrength, 
  getPinStrength, 
  getPassphraseStrength,
  calculateEntropy,
  getCharsetSize
} from '../utils/utils';
import { checkPwnedPassword } from '../utils/hibp';

export interface GeneratorOptions {
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  avoidAmbiguous: boolean;
  customSymbols: string;
}

export type GeneratorMode = 'password' | 'pin' | 'passphrase';

export const usePasswordGenerator = () => {
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<GeneratorMode>('password');
  const [length, setLength] = useState(16);
  const [wordCount, setWordCount] = useState(4);
  const [history, setHistory] = useState<string[]>([]);
  const [entropy, setEntropy] = useState(0);
  const [leakCount, setLeakCount] = useState<number | null>(null);
  const [isCheckingLeak, setIsCheckingLeak] = useState(false);
  const [options, setOptions] = useState<GeneratorOptions>({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
    avoidAmbiguous: false,
    customSymbols: '',
  });

  const generate = useCallback(() => {
    let newResult = '';
    if (mode === 'passphrase') {
      newResult = generatePassphrase(wordCount);
    } else {
      newResult = generatePassword(length, options, mode === 'pin');
    }
    
    setPassword(newResult);
    
    // Calculate entropy
    if (newResult) {
      if (mode === 'passphrase') {
        // Entropy for passphrase is log2(wordlist_size ^ word_count)
        // Our list is ~1000 words
        setEntropy(Math.log2(Math.pow(1000, wordCount)));
      } else {
        const charsetSize = getCharsetSize(newResult);
        setEntropy(calculateEntropy(newResult, charsetSize));
      }
      
      setHistory((prev) => {
        if (prev[0] === newResult) return prev;
        return [newResult, ...prev.slice(0, 4)];
      });
    }
  }, [length, options, mode, wordCount]);

  const toggleOption = (key: keyof GeneratorOptions) => {
    if (mode === 'pin' || mode === 'passphrase') return;
    setOptions((prev) => {
      if (typeof prev[key] === 'boolean') {
        const next = { ...prev, [key]: !prev[key] };
        if (Object.values(next).filter(v => typeof v === 'boolean').every((v) => !v)) {
          return prev;
        }
        return next;
      }
      return prev;
    });
  };

  const setCustomSymbols = (val: string) => {
    setOptions(prev => ({ 
      ...prev, 
      customSymbols: val,
      symbols: val.length > 0 ? true : prev.symbols 
    }));
  };

  const strength = mode === 'pin' 
    ? getPinStrength(password) 
    : mode === 'passphrase'
    ? getPassphraseStrength(wordCount)
    : getPasswordStrength(password);

  // Auto-regeneration
  useEffect(() => {
    generate();
  }, [generate]);

  // Breach check (with debounce to avoid hitting API too hard)
  useEffect(() => {
    if (!password) {
      setLeakCount(null);
      return;
    }

    const timer = setTimeout(async () => {
      setIsCheckingLeak(true);
      const count = await checkPwnedPassword(password);
      setLeakCount(count);
      setIsCheckingLeak(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [password, mode]);

  // Adjust defaults on mode switch
  useEffect(() => {
    if (mode === 'pin') {
      if (length > 12) setLength(6);
    } else if (mode === 'passphrase') {
      // Default passphrase length
    } else {
      if (length < 8) setLength(16);
    }
  }, [mode]);

  return {
    password,
    length,
    setLength,
    wordCount,
    setWordCount,
    options,
    toggleOption,
    setCustomSymbols,
    generate,
    strength,
    entropy,
    leakCount,
    isCheckingLeak,
    history,
    mode,
    setMode,
  };
};
