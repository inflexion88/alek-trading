import { motion } from 'motion/react';
import {
  Wind,
  ClipboardList,
  Moon,
  ShieldAlert,
  Heart,
  TrendingUp,
  ShieldX,
  Video,
  Brain,
  Crosshair,
  ArrowRight,
  TrendingDown
} from 'lucide-react';

const strategies = [
  {
    title: "Breathe",
    description: "Learn rhythmic breath control, deep belly breath control.",
    icon: Wind,
  },
  {
    title: "Pre-plan",
    description: "Pre-planning your moves for the day so you're not reacting while they're happening.",
    icon: ClipboardList,
  },
  {
    title: "Rest",
    description: "Getting enough sleep so you can be alert and proactive. Don't get buried by the wave, ride it.",
    icon: Moon,
  },
  {
    title: "Manage Risk",
    description: "Risk only half of your daily loss limit per position.",
    icon: ShieldAlert,
  },
  {
    title: "Detach Worth",
    description: "Understand that your self worth is not tied to every trade, and the outcome of every trade.",
    icon: Heart,
  },
  {
    title: "Think Long Term",
    description: "Trading is a marathon not a sprint, think long term.",
    icon: TrendingUp,
  },
  {
    title: "Embrace Being Wrong",
    description: "Learn how to lose and be wrong.",
    icon: ShieldX,
  },
  {
    title: "Review Tape",
    description: "Record yourself while trading so you can watch your reactions through the trading process.",
    icon: Video,
  },
  {
    title: "Acknowledge Emotion",
    description: "Understand that you don't have control over your emotions, your emotions have you.",
    icon: Brain,
  },
  {
    title: "Accept Risk",
    description: "Trying not to lose will guarantee that you lose.",
    icon: Crosshair,
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-zinc-300 font-sans selection:bg-emerald-500/30">
      
      {/* Hero Section */}
      <header className="relative overflow-hidden pt-24 pb-32 sm:pt-32 sm:pb-40 px-6 lg:px-8">
        {/* Subtle background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 text-emerald-400 text-sm font-medium mb-8">
              <TrendingDown className="w-4 h-4" />
              Trading Psychology Masterclass
            </div>
            
            <h1 className="text-5xl sm:text-7xl font-display font-medium text-white tracking-tight leading-[1.1] mb-8">
              Why Every Loss Feels <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">Personal</span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-4">
              You're so close to your goal, yet something's missing. You fight to push down the discomfort, but it keeps resurfacing.
            </p>
            
            <div className="p-6 sm:p-8 mt-12 bg-zinc-900/50 border border-zinc-800 rounded-2xl max-w-3xl mx-auto">
              <p className="text-lg sm:text-xl text-zinc-200">
                "Your mammalian brain treats trading losses like predators are about to kill you. <strong className="text-white font-semibold">There's no lion in the charts.</strong>"
              </p>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Strategies Grid */}
      <section className="py-24 px-6 lg:px-8 bg-zinc-950 border-y border-zinc-900">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 md:text-center">
            <h2 className="text-3xl sm:text-4xl font-display font-medium text-white mb-4">
              10 Ways to Overcome the Trading <span className="italic text-emerald-400">Boogieman</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {strategies.map((strategy, index) => {
              const Icon = strategy.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/50 hover:bg-zinc-900 hover:border-zinc-700 transition-colors"
                >
                  <div className="w-12 h-12 rounded-full bg-zinc-800/50 flex items-center justify-center mb-6 text-emerald-400">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-display font-medium text-zinc-100 mb-3">
                    {index + 1}. {strategy.title}
                  </h3>
                  <p className="text-zinc-400 leading-relaxed">
                    {strategy.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[400px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 sm:p-12 rounded-3xl bg-zinc-900 border border-zinc-800"
          >
            <h2 className="text-3xl sm:text-4xl font-display font-medium text-white mb-6">
              Ready to Master Your Mind?
            </h2>
            <p className="text-lg text-zinc-400 mb-8 max-w-xl mx-auto">
              If you would like to learn more about these strategies, register for our upcoming group training call.
            </p>
            <a 
              href="https://go.alekstradingpsycologoy.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold rounded-full transition-colors w-full sm:w-auto"
            >
              Register for Training
              <ArrowRight className="w-5 h-5" />
            </a>
            
            <div className="mt-8 pt-8 border-t border-zinc-800 text-zinc-500 font-display">
              <p>— Alek</p>
            </div>
          </motion.div>
        </div>
      </section>
      
    </div>
  );
}
