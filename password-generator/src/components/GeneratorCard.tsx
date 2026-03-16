import React, { useState } from 'react';
import { Copy, RefreshCw, Eye, EyeOff, Check, HelpCircle, ShieldAlert, ShieldCheck, Loader2 } from 'lucide-react';
import { usePasswordGenerator, GeneratorOptions } from '../hooks/usePasswordGenerator';
import { StrengthMeter } from './StrengthMeter';
import { cn } from '../utils/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { ModeToggle } from './ModeToggle';

export const GeneratorCard: React.FC = () => {
  const {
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
  } = usePasswordGenerator();

  const [showPassword, setShowPassword] = useState(true);
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getCrackTime = (bits: number) => {
    if (bits < 25) return "Seconds";
    if (bits < 32) return "Minutes";
    if (bits < 38) return "Hours";
    if (bits < 45) return "Days";
    if (bits < 55) return "Months";
    if (bits < 70) return "Years";
    if (bits < 90) return "Centuries";
    return "Trillions of Years";
  };

  return (
    <div className="w-full max-w-xl space-y-6">
      <div className="p-6 md:p-8 rounded-3xl bg-card border shadow-xl space-y-6 relative overflow-hidden">
        {/* Mode Toggle */}
        <div className="flex justify-center pb-2">
          <ModeToggle mode={mode} setMode={setMode} />
        </div>

        {/* Password Display */}
        <div className="relative group">
          <div className="absolute inset-0 bg-primary/5 rounded-2xl group-hover:bg-primary/10 transition-colors" />
          <div className="relative flex items-center p-4 min-h-[5rem]">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              readOnly
              className={cn(
                "w-full bg-transparent font-mono tracking-wider focus:outline-none",
                mode === 'pin' ? "text-2xl md:text-3xl text-center" : 
                mode === 'passphrase' ? "text-lg md:text-xl text-center leading-relaxed" :
                "text-xl md:text-2xl"
              )}
              placeholder={mode === 'pin' ? "0000" : "Your password..."}
            />
            <div className="flex gap-1 ml-2">
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                title={showPassword ? "Hide" : "Show"}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
              <button
                onClick={generate}
                className="p-2 text-muted-foreground hover:text-primary transition-colors"
                title="Regenerate"
              >
                <RefreshCw size={20} className={cn("transition-transform duration-500", password === "" && "animate-spin")} />
              </button>
            </div>
          </div>
        </div>

        {/* Strength Meter & Entropy Stats */}
        <div className="space-y-4">
          <StrengthMeter strength={strength} />
          
          <div className="px-4 py-3 rounded-2xl bg-muted/50 border border-border/50 flex justify-between items-center group overflow-hidden relative">
            <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            
            <div className="relative">
              <p className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground mb-1">Entropy</p>
              <p className="font-mono text-sm font-bold text-primary">{Math.round(entropy)} Bits</p>
            </div>

            <div className="relative text-center border-x px-4 border-border/50">
              <p className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground mb-1 italic">Breaches</p>
              <div className="flex items-center justify-center gap-1.5 h-5">
                {isCheckingLeak ? (
                  <Loader2 size={14} className="animate-spin text-muted-foreground" />
                ) : leakCount === null ? (
                  <span className="text-[10px] text-muted-foreground font-bold">---</span>
                ) : leakCount > 0 ? (
                  <>
                    <ShieldAlert size={14} className="text-destructive" />
                    <span className="text-[10px] text-destructive font-black underline decoration-destructive/30">Found!</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck size={14} className="text-emerald-500" />
                    <span className="text-[10px] text-emerald-500 font-bold">Safe</span>
                  </>
                )}
              </div>
            </div>

            <div className="relative text-right">
              <p className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground mb-1">Crack Time</p>
              <p className="font-sans text-xs font-bold text-primary">{getCrackTime(entropy)}</p>
            </div>
          </div>
        </div>

        {/* Length / Word Count Slider */}
        <div className="space-y-4">
          <div className="flex justify-between items-center text-sm font-medium">
            <span className="text-muted-foreground">{mode === 'passphrase' ? 'Words' : 'Length'}</span>
            <span className="text-primary font-bold text-lg">{mode === 'passphrase' ? wordCount : length}</span>
          </div>
          <input
            type="range"
            min={mode === 'pin' ? "4" : mode === 'passphrase' ? "3" : "8"}
            max={mode === 'pin' ? "12" : mode === 'passphrase' ? "10" : "64"}
            value={mode === 'passphrase' ? wordCount : length}
            onChange={(e) => mode === 'passphrase' ? setWordCount(parseInt(e.target.value)) : setLength(parseInt(e.target.value))}
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
          />
        </div>

        {/* Advanced Options */}
        <div className="space-y-4">
          {mode === 'password' && (
            <>
              <div className="grid grid-cols-2 gap-3">
                {(['uppercase', 'lowercase', 'numbers', 'symbols'] as Array<keyof GeneratorOptions>).map((key) => (
                  <button
                    key={key}
                    onClick={() => toggleOption(key)}
                    className={cn(
                      "flex items-center justify-between p-3 rounded-xl border transition-all duration-200",
                      options[key] 
                        ? "bg-primary/5 border-primary/50 text-primary" 
                        : "bg-background border-border text-muted-foreground hover:border-border/80"
                    )}
                  >
                    <span className="text-xs font-bold capitalize">{key}</span>
                    <div className={cn(
                      "w-3.5 h-3.5 rounded-md border flex items-center justify-center transition-colors",
                      options[key] ? "bg-primary border-primary" : "border-muted"
                    )}>
                      {options[key] && <Check size={10} className="text-primary-foreground" />}
                    </div>
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => toggleOption('avoidAmbiguous')}
                  className={cn(
                    "w-full flex items-center justify-between p-3 rounded-xl border transition-all duration-200",
                    options.avoidAmbiguous 
                      ? "bg-accent/5 border-accent text-accent-foreground" 
                      : "bg-background border-border text-muted-foreground hover:border-border/80"
                  )}
                >
                  <div className="text-left">
                    <span className="text-xs font-bold block">Avoid Ambiguous</span>
                    <span className="text-[10px] opacity-60">Excludes similar-looking chars (O, 0, I, l)</span>
                  </div>
                  <div className={cn(
                    "w-3.5 h-3.5 rounded-md border flex items-center justify-center transition-colors",
                    options.avoidAmbiguous ? "bg-accent border-accent" : "border-muted"
                  )}>
                    {options.avoidAmbiguous && <Check size={10} className="text-white" />}
                  </div>
                </button>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 px-1">
                    <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Custom Symbols</span>
                    <div className="group/info relative">
                      <HelpCircle size={14} className="text-muted-foreground/50 cursor-help hover:text-primary transition-colors" />
                      <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-popover text-popover-foreground text-[10px] rounded-lg shadow-xl opacity-0 group-hover/info:opacity-100 pointer-events-none transition-opacity border z-50">
                        Type specific symbols to include (e.g., @#$). If empty, a standard set is used.
                      </div>
                    </div>
                  </div>
                  <div className="relative group">
                    <input
                      type="text"
                      value={options.customSymbols}
                      onChange={(e) => setCustomSymbols(e.target.value)}
                      placeholder="e.g. !@# (Leave blank for all)"
                      className="w-full bg-muted/30 border border-border rounded-xl py-3 px-4 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          {mode === 'passphrase' && (
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
              <p className="text-xs font-medium text-primary">
                Passphrases use the Diceware method, picking random words from a large list. 
                They are extremely secure and much easier to remember.
              </p>
            </div>
          )}
        </div>

        {/* Generate & Copy Buttons */}
        <div className="flex gap-4 pt-2">
          <button
            onClick={generate}
            className="flex-1 bg-primary text-primary-foreground h-14 rounded-2xl font-black text-lg shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Generate {mode === 'pin' ? 'PIN' : mode === 'passphrase' ? 'Passphrase' : 'Password'}
          </button>
          <button
            onClick={copyToClipboard}
            className={cn(
              "p-4 rounded-2xl border transition-all duration-300",
              copied 
                ? "bg-emerald-500 border-emerald-500 text-white" 
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            )}
          >
            {copied ? <Check size={24} /> : <Copy size={24} />}
          </button>
        </div>
      </div>

      {/* History Card */}
      <AnimatePresence>
        {history.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 rounded-3xl bg-card border shadow-lg space-y-4"
          >
            <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">History</h3>
            <div className="space-y-2">
              {history.map((pw, i) => (
                <div 
                  key={i} 
                  className="flex items-center justify-between p-3 rounded-xl bg-muted/50 group hover:bg-muted transition-colors cursor-pointer"
                  onClick={() => {
                    navigator.clipboard.writeText(pw);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                >
                  <span className="font-mono text-sm truncate pr-4">{pw}</span>
                  <Copy size={14} className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
