import { motion } from "framer-motion";
import { SearchBar } from "./SearchBar";

interface HeroSearchProps {
  onSearch: (id: string) => void;
  isLoading?: boolean;
  error?: string | null;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export const HeroSearch = ({ onSearch, isLoading, error }: HeroSearchProps) => {
  return (
    <>
    <section id="track" className="relative overflow-hidden scroll-mt-16" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)' }}>
      {/* Subtle decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Soft accent glow — very subtle */}
        <div className="absolute -top-40 -right-40 w-60 h-60 rounded-full opacity-[0.035]" style={{ background: '#f97316', filter: 'blur(80px)' }} />
        {/* Grid dots pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }} />
      </div>

      {/* Bottom edge fade inside hero */}
      <div className="absolute -bottom-px left-0 right-0 h-40 pointer-events-none" style={{
        background: 'linear-gradient(to bottom, transparent 0%, rgba(15,23,42,0.5) 40%, #0f172a 100%)'
      }} />

      <div className="container mx-auto py-10 md:py-24 relative">
        <motion.div
          className="max-w-2xl mx-auto text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.15] mb-4 text-white"
          >
            Where is your cargo?
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-base text-white/70 mb-6 md:mb-10 max-w-md mx-auto leading-relaxed"
          >
            Enter your tracking number for real-time sky-high logistics intelligence.
          </motion.p>

          {/* Search Bar */}
          <motion.div variants={itemVariants}>
            <SearchBar onSearch={onSearch} isLoading={isLoading} error={error} />
          </motion.div>
        </motion.div>
      </div>
    </section>
    {/* Bridge: smooth navy → page background transition */}
    <div className="h-12 -mt-px" style={{
      background: 'linear-gradient(to bottom, #0f172a, hsl(var(--background)))'
    }} />
    </>
  );
};