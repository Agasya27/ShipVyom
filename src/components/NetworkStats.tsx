import { motion } from "framer-motion";
import { Globe, Activity } from "lucide-react";

export const NetworkStats = () => {
  return (
    <motion.div
      className="bg-card rounded-xl border border-border shadow-card p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <div className="flex items-center gap-2 mb-5">
        <Globe className="w-4 h-4 text-accent" />
        <h3 className="text-sm font-semibold text-foreground">Your Shipping Network</h3>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <motion.div
          className="text-center p-3 bg-secondary/50 rounded-lg"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <Activity className="w-3.5 h-3.5 text-accent" />
          </div>
          <p className="text-2xl font-bold text-foreground">12</p>
          <p className="text-xs text-muted-foreground mt-0.5">Active</p>
        </motion.div>

        <motion.div
          className="text-center p-3 bg-secondary/50 rounded-lg"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <Globe className="w-3.5 h-3.5 text-accent" />
          </div>
          <p className="text-2xl font-bold text-foreground">428</p>
          <p className="text-xs text-muted-foreground mt-0.5">Lifetime</p>
        </motion.div>
      </div>
    </motion.div>
  );
};
