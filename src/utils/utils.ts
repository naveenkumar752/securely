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

  const ambiguous = /[0OI1l|]/g;
  const filterAmbiguous = (str: string) => options.avoidAmbiguous ? str.replace(ambiguous, '') : str;

  const setsToUse: string[] = [];
  const requiredChars: string[] = [];
  
  if (isPin) {
    const set = charSets.numbers;
    setsToUse.push(set);
    requiredChars.push(set.charAt(Math.floor(Math.random() * set.length)));
  } else {
    if (options.uppercase) {
      const set = filterAmbiguous(charSets.uppercase);
      if (set) {
        setsToUse.push(set);
        requiredChars.push(set.charAt(Math.floor(Math.random() * set.length)));
      }
    }
    if (options.lowercase) {
      const set = filterAmbiguous(charSets.lowercase);
      if (set) {
        setsToUse.push(set);
        requiredChars.push(set.charAt(Math.floor(Math.random() * set.length)));
      }
    }
    if (options.numbers) {
      const set = filterAmbiguous(charSets.numbers);
      if (set) {
        setsToUse.push(set);
        requiredChars.push(set.charAt(Math.floor(Math.random() * set.length)));
      }
    }
    if (options.symbols) {
      const set = filterAmbiguous(charSets.symbols);
      if (set.length > 0) {
        setsToUse.push(set);
        if (options.customSymbols) {
          // Guarantee EVERY single character in customSymbols
          for (const char of options.customSymbols) {
            requiredChars.push(char);
          }
        } else {
          requiredChars.push(set.charAt(Math.floor(Math.random() * set.length)));
        }
      }
    }
  }

  if (setsToUse.length === 0 || length <= 0) return '';

  // Limit required chars to the requested length
  let password = requiredChars.slice(0, length);
  
  const randomValues = new Uint32Array(length);
  window.crypto.getRandomValues(randomValues);

  // 2. Fill the rest of the length using set-parity selection
  for (let i = password.length; i < length; i++) {
    const randomSetIndex = randomValues[i] % setsToUse.length;
    const selectedSet = setsToUse[randomSetIndex];
    if (selectedSet.length > 0) {
      const charIndex = (randomValues[i] >> 8) % selectedSet.length;
      password.push(selectedSet.charAt(charIndex));
    }
  }

  // 3. Shuffle the result
  for (let i = password.length - 1; i > 0; i--) {
    const j = randomValues[i] % (i + 1);
    [password[i], password[j]] = [password[j], password[i]];
  }

  return password.join('');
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
  return Math.log2(Math.pow(charsetSize, text.length));
};

export const getCharsetSize = (text: string) => {
  let size = 0;
  if (/[a-z]/.test(text)) size += 26;
  if (/[A-Z]/.test(text)) size += 26;
  if (/[0-9]/.test(text)) size += 10;
  if (/[^a-zA-Z0-9]/.test(text)) size += 32; // Approx symbols
  return size || 1;
};

export const getPasswordStrength = (password: string) => {
// ... existing logic but optimized for bit entropy if needed ...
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
