import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { sampleIds } from "@/data/shipments";

interface SearchBarProps {
  onSearch: (id: string) => void;
  isLoading?: boolean;
  error?: string | null;
}

export const SearchBar = ({ onSearch, isLoading, error }: SearchBarProps) => {
  const [inputValue, setInputValue] = useState("");
  const [hasShake, setHasShake] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!error) return;
    setHasShake(true);
    inputRef.current?.focus();
    const t = setTimeout(() => setHasShake(false), 500);
    return () => clearTimeout(t);
  }, [error]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) {
      triggerShake();
      return;
    }
    onSearch(inputValue.trim().toUpperCase());
  };

  const handleChipClick = (id: string) => {
    setInputValue(id);
    onSearch(id);
  };

  const triggerShake = () => {
    setHasShake(true);
    setTimeout(() => setHasShake(false), 500);
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <form onSubmit={handleSubmit}>
        <motion.div
          className={cn(
            "flex items-center bg-white rounded-full p-2 pl-5 transition-all shadow-elevated",
            error && "ring-2 ring-destructive/50"
          )}
          animate={hasShake ? { x: [0, -8, 8, -8, 8, 0] } : {}}
          transition={{ duration: 0.4 }}
        >
          <Search className="w-5 h-5 text-gray-400 flex-shrink-0 mr-3" />
          <input
            ref={inputRef}
            type="text"
            placeholder="SV-2024-001"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="flex-1 bg-transparent border-0 outline-none text-gray-900 text-base font-mono placeholder:text-gray-400 h-11"
          />
          <Button
            type="submit"
            disabled={isLoading}
            className="bg-accent hover:bg-accent/90 text-white font-bold h-11 sm:h-12 px-4 sm:px-6 gap-2 rounded-full text-sm sm:text-base"
          >
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  <Loader2 className="w-5 h-5 animate-spin" />
                </motion.div>
              ) : (
                <motion.div
                  key="track"
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  <span className="hidden sm:inline">Track Now</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.div>
              )}
            </AnimatePresence>
          </Button>
        </motion.div>
      </form>

      <AnimatePresence>
        {error && (
          <motion.p
            className="mt-3 text-sm text-red-400 text-center"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Sample ID Chips */}
      <motion.div
        className="mt-5 flex flex-wrap items-center justify-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <span className="text-xs text-white/50">Try:</span>
        {sampleIds.map((id, index) => (
          <motion.button
            key={id}
            onClick={() => handleChipClick(id)}
            className={cn(
              "px-2.5 py-1 text-xs font-mono rounded-full border border-white/25",
              "bg-white/[0.08] hover:bg-white/15 hover:border-accent/50 transition-all",
              "cursor-pointer text-white/60 hover:text-accent"
            )}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 + index * 0.05 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            {id}
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
};