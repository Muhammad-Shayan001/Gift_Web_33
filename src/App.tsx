import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Heart, 
  Star, 
  Activity, 
  Calendar, 
  MapPin, 
  ChevronRight, 
  Play, 
  Mail, 
  Zap,
  Clock,
  Target
} from 'lucide-react';
import confetti from 'canvas-confetti';

// --- Types ---
interface StatProps {
  label: string;
  value: number;
  icon: React.ReactNode;
  color: string;
}

interface Highlight {
  id: number;
  title: string;
  description: string;
  date: string;
  icon: React.ReactNode;
}

// --- Components ---

const StatCard = ({ label, value, icon, color }: StatProps) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      let start = 0;
      const duration = 1500;
      const increment = value / (duration / 16);
      
      const counter = setInterval(() => {
        start += increment;
        if (start >= value) {
          setDisplayValue(value);
          clearInterval(counter);
        } else {
          setDisplayValue(Math.floor(start));
        }
      }, 16);
    }, 500);
    return () => clearTimeout(timer);
  }, [value]);

  const colorClasses: Record<string, string> = {
    'neon-green': 'text-neon-green bg-neon-green/10 shadow-[0_0_10px_rgba(57,255,20,0.5)]',
    'cricket-gold': 'text-cricket-gold bg-cricket-gold/10 shadow-[0_0_10px_rgba(255,215,0,0.5)]',
    'white': 'text-white bg-white/10 shadow-[0_0_10px_rgba(255,255,255,0.5)]'
  };

  const textGlowClasses: Record<string, string> = {
    'neon-green': 'text-neon-green text-glow-green',
    'cricket-gold': 'text-cricket-gold text-glow-gold',
    'white': 'text-white'
  };

  const bgClasses: Record<string, string> = {
    'neon-green': 'bg-neon-green',
    'cricket-gold': 'bg-cricket-gold',
    'white': 'bg-white'
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-stadium-card border border-white/5 p-6 rounded-2xl relative overflow-hidden group"
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
          {icon}
        </div>
        <div className="text-xs font-mono text-white/40 uppercase tracking-widest">Live Data</div>
      </div>
      <div className="space-y-1">
        <h3 className="text-white/60 text-sm font-medium uppercase tracking-wider">{label}</h3>
        <div className="flex items-baseline gap-2">
          <span className={`text-4xl font-display font-extrabold ${textGlowClasses[color]}`}>
            {displayValue}
          </span>
          <span className="text-white/20 font-mono text-sm">%</span>
        </div>
      </div>
      <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className={`h-full ${bgClasses[color]}`}
        />
      </div>
    </motion.div>
  );
};

const HighlightItem = ({ highlight }: { highlight: Highlight }) => (
  <motion.div 
    whileHover={{ x: 10 }}
    className="flex items-center gap-4 p-4 border-b border-white/5 last:border-0 group cursor-pointer"
  >
    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-neon-green group-hover:bg-neon-green group-hover:text-black transition-colors">
      {highlight.icon}
    </div>
    <div className="flex-1">
      <div className="flex justify-between items-center">
        <h4 className="font-semibold text-white group-hover:text-neon-green transition-colors">{highlight.title}</h4>
        <span className="text-xs font-mono text-white/30">{highlight.date}</span>
      </div>
      <p className="text-sm text-white/50 line-clamp-1">{highlight.description}</p>
    </div>
    <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-neon-green" />
  </motion.div>
);

export default function App() {
  const [view, setView] = useState<'dashboard' | 'highlights' | 'letter' | 'celebration'>('dashboard');
  const [showCelebration, setShowCelebration] = useState(false);

  const highlights: Highlight[] = [
    { id: 1, title: "The First Innings", description: "The day we first met and started our partnership.", date: "2018-05-12", icon: <Star className="w-5 h-5" /> },
    { id: 2, title: "World Cup Moment", description: "Our wedding day - the ultimate championship win.", date: "2021-11-24", icon: <Trophy className="w-5 h-5" /> },
    { id: 3, title: "Away Series Victory", description: "That unforgettable trip to the mountains.", date: "2023-08-15", icon: <MapPin className="w-5 h-5" /> },
    { id: 4, title: "Century Partnership", description: "Every day spent building our home together.", date: "DAILY", icon: <Activity className="w-5 h-5" /> },
  ];

  const handleCelebration = () => {
    setShowCelebration(true);
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  return (
    <div className="min-h-screen relative stadium-gradient selection:bg-neon-green selection:text-black">
      <div className="scanline" />
      
      {/* --- Navigation / Header --- */}
      <header className="border-b border-white/10 bg-stadium-dark/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-neon-green rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(57,255,20,0.4)]">
              <Trophy className="text-black w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-xl tracking-tight uppercase italic">
                Cric<span className="text-neon-green italic">Love</span> Pro
              </h1>
              <p className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em]">Analytics Dashboard v2.0</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => setView('dashboard')} className={`text-xs font-bold uppercase tracking-widest transition-colors ${view === 'dashboard' ? 'text-neon-green' : 'text-white/60 hover:text-white'}`}>Profile</button>
            <button onClick={() => setView('highlights')} className={`text-xs font-bold uppercase tracking-widest transition-colors ${view === 'highlights' ? 'text-neon-green' : 'text-white/60 hover:text-white'}`}>Highlights</button>
            <button onClick={() => setView('letter')} className={`text-xs font-bold uppercase tracking-widest transition-colors ${view === 'letter' ? 'text-neon-green' : 'text-white/60 hover:text-white'}`}>Letter</button>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <p className="text-[10px] font-mono text-white/40 uppercase">Match Status</p>
              <p className="text-xs font-bold text-neon-green animate-pulse">LIVE: BIRTHDAY CELEBRATION</p>
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-neon-green p-0.5 overflow-hidden">
              <img src="https://picsum.photos/seed/cricket/100/100" alt="Profile" className="w-full h-full rounded-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {view === 'dashboard' && (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-12"
            >
              {/* Hero Section */}
              <div className="grid lg:grid-cols-3 gap-8 items-center">
                <div className="lg:col-span-2 space-y-6">
                  <motion.div 
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-green/10 border border-neon-green/20 text-neon-green text-[10px] font-bold uppercase tracking-widest"
                  >
                    <Zap className="w-3 h-3" /> Player of the Decade
                  </motion.div>
                  <motion.h2 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-6xl md:text-8xl font-display font-black uppercase italic leading-none"
                  >
                    My <span className="text-neon-green text-glow-green">Captain</span>
                  </motion.h2>
                  <motion.p 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-white/60 font-medium italic"
                  >
                    "The Love of My Life & The MVP of our Home"
                  </motion.p>
                  
                  <div className="flex flex-wrap gap-4 pt-4">
                    <button 
                      onClick={() => setView('highlights')}
                      className="px-8 py-4 bg-neon-green text-black font-bold uppercase tracking-widest rounded-xl hover:scale-105 transition-transform flex items-center gap-2 glow-green"
                    >
                      <Play className="w-4 h-4 fill-current" /> View Match Highlights
                    </button>
                    <button 
                      onClick={() => setView('letter')}
                      className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold uppercase tracking-widest rounded-xl hover:bg-white/10 transition-colors flex items-center gap-2"
                    >
                      <Mail className="w-4 h-4" /> Open Love Letter
                    </button>
                  </div>
                </div>

                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="relative aspect-square rounded-3xl overflow-hidden border-2 border-white/10 group"
                >
                  <img 
                    src="https://picsum.photos/seed/husband/800/800" 
                    alt="The Champion" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stadium-dark via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-[10px] font-mono text-neon-green uppercase">Current Form</p>
                        <p className="text-2xl font-display font-black italic">UNBEATABLE</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-mono text-white/40 uppercase">Jersey No.</p>
                        <p className="text-2xl font-display font-black italic text-cricket-gold">#01</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard label="Love Score" value={100} icon={<Heart className="w-6 h-6" />} color="neon-green" />
                <StatCard label="Happiness Index" value={100} icon={<Star className="w-6 h-6" />} color="cricket-gold" />
                <StatCard label="Care Level" value={100} icon={<Target className="w-6 h-6" />} color="white" />
              </div>

              {/* Secondary Stats */}
              <div className="bg-stadium-card border border-white/5 rounded-3xl p-8">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-display font-bold uppercase italic flex items-center gap-2">
                    <Activity className="text-neon-green" /> Performance Analytics
                  </h3>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 rounded-md bg-white/5 text-[10px] font-mono text-white/40">SEASON 2026</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  {[
                    { label: "Smiles Delivered", val: "10K+", sub: "Top 0.1%" },
                    { label: "Bad Moods Defended", val: "99.9%", sub: "Wall of Fame" },
                    { label: "Support Average", val: "∞", sub: "World Record" },
                    { label: "Best Partnership", val: "US", sub: "Lifetime Contract" }
                  ].map((item, i) => (
                    <div key={i} className="space-y-1">
                      <p className="text-[10px] font-mono text-white/40 uppercase tracking-wider">{item.label}</p>
                      <p className="text-2xl font-display font-black text-white italic">{item.val}</p>
                      <p className="text-[10px] font-bold text-neon-green">{item.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {view === 'highlights' && (
            <motion.div 
              key="highlights"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-3xl mx-auto space-y-8"
            >
              <div className="text-center space-y-4">
                <h2 className="text-5xl font-display font-black uppercase italic">Career <span className="text-neon-green">Highlights</span></h2>
                <p className="text-white/60">A timeline of our greatest match moments together.</p>
              </div>
              <div className="bg-stadium-card border border-white/5 rounded-3xl overflow-hidden">
                {highlights.map((h) => (
                  <div key={h.id}>
                    <HighlightItem highlight={h} />
                  </div>
                ))}
              </div>
              <div className="flex justify-center">
                <button 
                  onClick={() => setView('dashboard')}
                  className="text-neon-green font-bold uppercase tracking-widest text-sm hover:underline"
                >
                  Back to Dashboard
                </button>
              </div>
            </motion.div>
          )}

          {view === 'letter' && (
            <motion.div 
              key="letter"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="max-w-2xl mx-auto"
            >
              <div className="bg-stadium-card border-2 border-neon-green/30 rounded-3xl p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4">
                  <Mail className="text-neon-green/20 w-24 h-24 rotate-12" />
                </div>
                <div className="relative space-y-8">
                  <div className="space-y-2">
                    <p className="text-neon-green font-mono text-xs uppercase tracking-[0.3em]">Confidential Message</p>
                    <h2 className="text-4xl font-display font-black uppercase italic">To My Favorite <span className="text-neon-green">Teammate</span></h2>
                  </div>
                  <div className="space-y-6 text-lg text-white/80 leading-relaxed font-medium italic">
                    <p>Happy Birthday to the man who makes every day feel like a championship win. You are the captain of our home, the MVP of my heart, and the most consistent player in the game of life.</p>
                    <p>Whether we're facing a difficult "over" or celebrating a "century" of happiness, there's no one else I'd rather have at the non-striker's end. Your strength, your kindness, and your love are the stats that truly matter.</p>
                    <p>Here's to another year of great partnerships, unforgettable boundaries, and a love that remains unbeaten.</p>
                  </div>
                  <div className="pt-8 border-t border-white/10">
                    <p className="text-white/40 text-sm italic">Signed with all my love,</p>
                    <p className="text-2xl font-display font-black text-neon-green uppercase italic">Your Biggest Fan ❤️</p>
                  </div>
                  <div className="flex justify-center pt-8">
                    <button 
                      onClick={handleCelebration}
                      className="px-10 py-5 bg-neon-green text-black font-black uppercase tracking-[0.2em] rounded-2xl hover:scale-105 transition-transform glow-green"
                    >
                      Play Celebration
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* --- Celebration Overlay --- */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-6"
          >
            <div className="max-w-4xl w-full text-center space-y-12">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", damping: 12 }}
                className="relative inline-block"
              >
                <div className="absolute -inset-8 bg-neon-green/20 blur-3xl rounded-full animate-pulse" />
                <Trophy className="w-48 h-48 text-neon-green mx-auto relative z-10 drop-shadow-[0_0_30px_rgba(57,255,20,0.6)]" />
              </motion.div>
              
              <div className="space-y-6">
                <motion.h2 
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-7xl md:text-9xl font-display font-black uppercase italic leading-none"
                >
                  Match <span className="text-neon-green text-glow-green">Won!</span>
                </motion.h2>
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-2xl md:text-4xl font-display font-bold italic text-white/80"
                >
                  "With you, I’ve already won the biggest match ❤️"
                </motion.p>
              </div>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="flex flex-col items-center gap-6"
              >
                <div className="flex gap-4">
                  <div className="w-3 h-3 rounded-full bg-neon-green animate-bounce" />
                  <div className="w-3 h-3 rounded-full bg-cricket-gold animate-bounce [animation-delay:0.2s]" />
                  <div className="w-3 h-3 rounded-full bg-white animate-bounce [animation-delay:0.4s]" />
                </div>
                <button 
                  onClick={() => setShowCelebration(false)}
                  className="text-white/40 hover:text-white font-mono text-xs uppercase tracking-widest transition-colors"
                >
                  [ Close Stadium View ]
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- Footer Decoration --- */}
      <footer className="py-12 border-t border-white/5 mt-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <p className="text-[10px] font-mono text-white/20 uppercase tracking-[0.3em]">System Status</p>
            <p className="text-xs font-bold text-white/40">ALL SYSTEMS OPERATIONAL // LOVE LEVELS NOMINAL</p>
          </div>
          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-neon-green" />
              <span className="text-xs font-mono text-white/40">EST. 2018</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-neon-green" />
              <span className="text-xs font-mono text-white/40">FOREVER</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
