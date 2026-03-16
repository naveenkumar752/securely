import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

import { words } from './wordlist';

export const generatePassword = (
  length: number,
  options: {
    uppercase: boolean;
    lowercase: boolean;
    numbers: boolean;
    symbols: boolean;
    avoidAmbiguous: boolean;
    customSymbols?: string;
  },
  isPin: boolean = false
) => {
  const charSets = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: options.customSymbols || '!@#$%^&*()_+~`|}{[]:;?><,./-=',
  };

  const ambiguousPool = '0OI1l|';
  const filterAmbiguous = (str: string) => {
    if (!options.avoidAmbiguous) return str;
    return str.split('').filter(char => !ambiguousPool.includes(char)).join('');
  };

  let pool = '';
  const requiredChars: string[] = [];

  if (isPin) {
    pool = charSets.numbers;
    // For PIN, we just need a random digit from the pool
    requiredChars.push(pool.charAt(Math.floor(Math.random() * pool.length)));
  } else {
    // 1. Build the pool and take one required character from each active set
    if (options.uppercase) {
      const set = filterAmbiguous(charSets.uppercase);
      if (set) {
        pool += set;
        requiredChars.push(set.charAt(Math.floor(Math.random() * set.length)));
      }
    }
    if (options.lowercase) {
      const set = filterAmbiguous(charSets.lowercase);
      if (set) {
        pool += set;
        requiredChars.push(set.charAt(Math.floor(Math.random() * set.length)));
      }
    }
    if (options.numbers) {
      const set = filterAmbiguous(charSets.numbers);
      if (set) {
        pool += set;
        requiredChars.push(set.charAt(Math.floor(Math.random() * set.length)));
      }
    }
    if (options.symbols) {
      const set = filterAmbiguous(charSets.symbols);
      if (set) {
        pool += set;
        requiredChars.push(set.charAt(Math.floor(Math.random() * set.length)));
      }
    }
  }

  if (pool.length === 0 || length <= 0) return '';

  // 2. Start with required chars (up to length)
  const result: string[] = requiredChars.slice(0, length);

  // 3. Fill the rest with random chars from the pool
  const randomValues = new Uint32Array(length);
  window.crypto.getRandomValues(randomValues);

  for (let i = result.length; i < length; i++) {
    result.push(pool.charAt(randomValues[i] % pool.length));
  }

  // 4. Shuffle the result
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomValues[i] % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result.join('');
};

export const generatePassphrase = (count: number, separator: string = '-') => {
  const array = new Uint32Array(count);
  window.crypto.getRandomValues(array);
  
  const selectedWords = [];
  for (let i = 0; i < count; i++) {
    selectedWords.push(words[array[i] % words.length]);
  }
  
  return selectedWords.join(separator);
};

export const calculateEntropy = (text: string, charsetSize: number) => {
  if (!text || charsetSize <= 0) return 0;
  // Use Math.log2 of power: log2(charsetSize^length) = length * log2(charsetSize)
  // This avoids Infinity issues with huge lengths
  return text.length * Math.log2(charsetSize);
};

export const getCharsetSize = (text: string) => {
  let size = 0;
  if (/[a-z]/.test(text)) size += 26;
  if (/[A-Z]/.test(text)) size += 26;
  if (/[0-9]/.test(text)) size += 10;
  if (/[^a-zA-Z0-9]/.test(text)) size += 32;
  return size || 1;
};

export const getPasswordStrength = (password: string) => {
  if (!password) return 0;
  let strength = 0;
  if (password.length >= 8) strength += 1;
  if (password.length >= 12) strength += 1;
  if (/[A-Z]/.test(password)) strength += 1;
  if (/[0-9]/.test(password)) strength += 1;
  if (/[^a-zA-Z0-9]/.test(password)) strength += 1;
  
  if (strength <= 2) return 1;
  if (strength === 3) return 2;
  if (strength === 4) return 3;
  return 4;
};

export const getPinStrength = (pin: string) => {
// ... existing logic ...
  if (!pin) return 0;
  const length = pin.length;
  if (length <= 4) return 1;
  if (length <= 6) return 2;
  if (length <= 8) return 3;
  return 4;
};

export const getPassphraseStrength = (wordsCount: number) => {
  if (wordsCount <= 3) return 2; // Fair
  if (wordsCount <= 4) return 3; // Good
  return 4; // Strong
};
