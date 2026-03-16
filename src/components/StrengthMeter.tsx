import React from 'react';
import { cn } from '../utils/utils';

interface StrengthMeterProps {
  strength: number;
}

export const StrengthMeter: React.FC<StrengthMeterProps> = ({ strength }) => {
  const getStrengthColor = () => {
    switch (strength) {
      case 1: return 'bg-destructive';
      case 2: return 'bg-orange-500';
      case 3: return 'bg-yellow-500';
      case 4: return 'bg-emerald-500';
      default: return 'bg-muted';
    }
  };

  const getStrengthLabel = () => {
    switch (strength) {
      case 1: return 'Weak';
      case 2: return 'Fair';
      case 3: return 'Good';
      case 4: return 'Strong';
      default: return 'Empty';
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-sm font-medium">
        <span className="text-muted-foreground">Strength</span>
        <span className={cn(
          "px-2 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider",
          strength === 1 && "bg-destructive/10 text-destructive",
          strength === 2 && "bg-orange-500/10 text-orange-500",
          strength === 3 && "bg-yellow-500/10 text-yellow-500",
          strength === 4 && "bg-emerald-500/10 text-emerald-500",
        )}>
          {getStrengthLabel()}
        </span>
      </div>
      <div className="flex gap-1 h-2">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={cn(
              "flex-1 rounded-full transition-all duration-500",
              i <= strength ? getStrengthColor() : "bg-muted"
            )}
          />
        ))}
      </div>
    </div>
  );
};
