import { motion } from "framer-motion";
import type { Shipment } from "@/data/shipments";
import { statusConfig, type StatusType } from "@/utils/statusConfig";
import { cn } from "@/lib/utils";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

interface StatsRowProps {
  shipments: Shipment[];
  isLoading?: boolean;
  onStatClick?: (status: "All" | "In Transit" | "Delivered" | "Delayed") => void;
  activeFilter?: "All" | "In Transit" | "Delivered" | "Delayed";
}

export const StatsRow = ({ shipments, isLoading, onStatClick, activeFilter = "All" }: StatsRowProps) => {
  const stats = [
    { label: "Total", value: shipments.length, type: "total" as StatusType, filterValue: "All" as const },
    { label: "In Transit", value: shipments.filter((s) => s.status === "In Transit").length, type: "In Transit" as StatusType, filterValue: "In Transit" as const },
    { label: "Delivered", value: shipments.filter((s) => s.status === "Delivered").length, type: "Delivered" as StatusType, filterValue: "Delivered" as const },
    { label: "Delayed", value: shipments.filter((s) => s.status === "Delayed").length, type: "Delayed" as StatusType, filterValue: "Delayed" as const },
  ];

  return (
    <section id="stats" className="py-6 scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 flex justify-center">
        <motion.div
          className="w-full max-w-md sm:w-auto sm:max-w-none flex items-center justify-between sm:justify-center sm:gap-3 bg-card rounded-2xl border border-border shadow-card px-4 sm:px-4 py-3 sm:py-2.5"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {stats.map((stat) => {
            const config = statusConfig[stat.type];
            const isActive = activeFilter === stat.filterValue;
            return (
              <motion.button
                key={stat.label}
                variants={itemVariants}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onStatClick?.(stat.filterValue)}
                className={cn(
                  "flex flex-col sm:flex-row items-center gap-1 sm:gap-2.5 px-2 sm:px-4 py-2 sm:py-2 rounded-xl transition-all",
                  isActive
                    ? "bg-accent/10 text-foreground"
                    : "hover:bg-secondary/80 text-foreground"
                )}
              >
                <div className="flex items-center gap-1.5">
                  <div className={cn("w-2 h-2 rounded-full", config.dotColor)} />
                  <span className={cn("text-xl sm:text-2xl font-bold text-foreground", isLoading && "animate-shimmer rounded w-8 sm:w-10 h-6 sm:h-7 inline-block")} aria-hidden={isLoading}>
                    {!isLoading ? stat.value : null}
                  </span>
                </div>
                <span className={cn("text-[11px] sm:text-sm leading-tight", isActive ? "text-foreground font-medium" : "text-muted-foreground")}>{stat.label}</span>
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};