import { Shield, Hash, BookOpen } from 'lucide-react';
import { cn } from '../utils/utils';
import { GeneratorMode } from '../hooks/usePasswordGenerator';

interface ModeToggleProps {
  mode: GeneratorMode;
  setMode: (mode: GeneratorMode) => void;
}

export const ModeToggle: React.FC<ModeToggleProps> = ({ mode, setMode }) => {
  return (
    <div className="flex p-1 bg-secondary rounded-2xl w-fit overflow-x-auto no-scrollbar max-w-full">
      <button
        onClick={() => setMode('password')}
        className={cn(
          "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 whitespace-nowrap",
          mode === 'password' 
            ? "bg-card text-foreground shadow-sm" 
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <Shield size={16} />
        Password
      </button>
      <button
        onClick={() => setMode('pin')}
        className={cn(
          "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 whitespace-nowrap",
          mode === 'pin' 
            ? "bg-card text-foreground shadow-sm" 
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <Hash size={16} />
        PIN
      </button>
      <button
        onClick={() => setMode('passphrase')}
        className={cn(
          "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 whitespace-nowrap",
          mode === 'passphrase' 
            ? "bg-card text-foreground shadow-sm" 
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <BookOpen size={16} />
        Passphrase
      </button>
    </div>
  );
};
