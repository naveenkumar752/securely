import React from 'react';
import { GeneratorCard } from './components/GeneratorCard';
import { ThemeToggle } from './components/ThemeToggle';
import { ShieldCheck, Zap, Lock, RefreshCw, Cpu, ShieldAlert, Linkedin, Github } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full animate-pulse delay-700" />
      </div>

      <header className="container mx-auto px-6 py-8 flex justify-between items-center">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="p-2 bg-primary rounded-xl shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
            <ShieldCheck className="text-primary-foreground" size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight">Securely</span>
        </div>
        <ThemeToggle />
      </header>

      <main className="container mx-auto px-6 py-12 md:py-20 flex flex-col items-center">
        {/* Hero Section */}
        <section className="text-center space-y-4 mb-12 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-foreground to-foreground/60">
            Generate Secure Passwords Instantly
          </h1>
          <p className="text-lg text-muted-foreground font-medium">
            The professional tool for generating cryptographically secure, random passwords. 
            Everything runs in your browser, keeping your data private.
          </p>
        </section>

        {/* Generator Card */}
        <GeneratorCard />

        {/* Features Section */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-24 max-w-6xl w-full">
          <div className="p-8 rounded-3xl border bg-card hover:border-primary/50 transition-colors group">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
              <Lock size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Military-Grade</h3>
            <p className="text-muted-foreground leading-relaxed text-sm">
              Uses cryptographically secure random number generators for maximum entropy.
            </p>
          </div>
          <div className="p-8 rounded-3xl border bg-card hover:border-primary/50 transition-colors group">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
              <ShieldAlert size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Breach Check</h3>
            <p className="text-muted-foreground leading-relaxed text-sm">
              Real-time verification against 10B+ leaked passwords using HIBP database.
            </p>
          </div>
          <div className="p-8 rounded-3xl border bg-card hover:border-primary/50 transition-colors group">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
              <Zap size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Privacy First</h3>
            <p className="text-muted-foreground leading-relaxed text-sm">
              Zero server-side storage. Your passwords never leave your device.
            </p>
          </div>
          <div className="p-8 rounded-3xl border bg-card hover:border-primary/50 transition-colors group">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
              <Cpu size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Fully Transparent</h3>
            <p className="text-muted-foreground leading-relaxed text-sm">
              Open logic that prioritizes security standards over complexity.
            </p>
          </div>
        </section>

        {/* Security Tips Section */}
        <section className="mt-24 w-full max-w-4xl p-8 md:p-12 rounded-[2.5rem] bg-secondary text-secondary-foreground">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl font-black">Security Best Practices</h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="mt-1 p-1 bg-primary/10 rounded-full h-fit flex-shrink-0">
                    <RefreshCw size={14} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Update Regularly</h4>
                    <p className="text-sm text-secondary-foreground/70">Change sensitive passwords every 3-6 months to minimize risk.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-1 p-1 bg-primary/10 rounded-full h-fit flex-shrink-0">
                    <ShieldCheck size={14} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Use a Manager</h4>
                    <p className="text-sm text-secondary-foreground/70">Store your unique passwords in a reputable password manager.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/3 bg-background/50 backdrop-blur p-6 rounded-3xl border border-white/10 md:rotate-3 shadow-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <p className="font-mono text-xs opacity-50 mb-2">PASS_STRENGTH: 98%</p>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <div className="h-full w-[98%] bg-primary" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="container mx-auto px-6 py-12 border-t mt-20 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-muted-foreground text-sm font-medium">
          © 2026 Securely Pro. Made by Naveenkumar.
        </p>
        <div className="flex gap-8">
          <a href="https://www.linkedin.com/in/naveenkumar-m-4024b7245/" target="_blank" rel="noopener noreferrer" className="text-sm font-bold hover:text-primary transition-colors flex items-center gap-2">
            <Linkedin size={16} /> LinkedIn
          </a>
          <a href="https://github.com/naveenkumar752" target="_blank" rel="noopener noreferrer" className="text-sm font-bold hover:text-primary transition-colors flex items-center gap-2">
            <Github size={16} /> GitHub
          </a>
        </div>
      </footer>
    </div>
  );
};

export default App;
