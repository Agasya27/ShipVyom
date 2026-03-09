import { motion } from "framer-motion";
import { Check, ClipboardCheck, UserCheck, Truck, PackageCheck, CircleCheckBig } from "lucide-react";
import type { TimelineStep } from "@/data/shipments";
import { cn } from "@/lib/utils";

const stageIcons: Record<string, typeof Truck> = {
  "Order Placed": ClipboardCheck,
  "Picked Up": UserCheck,
  "In Transit": Truck,
  "Out for Delivery": PackageCheck,
  "Delivered": CircleCheckBig,
};

interface ProgressTrackerProps {
  timeline: TimelineStep[];
}

export const ProgressTracker = ({ timeline }: ProgressTrackerProps) => {
  const completedSteps = timeline.filter((step) => step.done).length;
  const progress = Math.round((completedSteps / timeline.length) * 100);
  const currentStepIndex = timeline.findIndex((step) => !step.done);
  const activeIndex = Math.max(0, currentStepIndex === -1 ? timeline.length - 1 : currentStepIndex - 1);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <motion.p
          className="text-xs font-semibold uppercase tracking-widest text-muted-foreground"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Delivery Progress
        </motion.p>
        <motion.span
          className="text-sm font-bold text-accent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {progress}%
        </motion.span>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1">
        <div className="h-2 bg-secondary rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-accent rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <div className="flex justify-between">
          <span className="text-[10px] text-muted-foreground">{completedSteps}/{timeline.length} steps</span>
        </div>
      </div>

      {/* Horizontal stepper — desktop */}
      <div className="hidden md:flex items-start justify-between relative pt-4">
        <div className="absolute top-[2.15rem] left-8 right-8 h-0.5 bg-border" />
        <motion.div
          className="absolute top-[2.15rem] left-8 h-0.5 bg-accent"
          initial={{ width: 0 }}
          animate={{ width: `${Math.max(0, ((completedSteps - 1) / (timeline.length - 1)) * 100)}%` }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{ maxWidth: 'calc(100% - 4rem)' }}
        />

        {timeline.map((step, index) => {
          const isCompleted = step.done;
          const isCurrent = index === activeIndex && !timeline[timeline.length - 1].done;
          const Icon = stageIcons[step.stage] || ClipboardCheck;

          return (
            <motion.div
              key={step.stage}
              className="flex flex-col items-center relative z-10 flex-1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.08 }}
            >
              {isCurrent && (
                <motion.span
                  className="absolute -top-3 text-[9px] font-bold uppercase tracking-widest text-accent"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  Now
                </motion.span>
              )}
              <motion.div
                className={cn(
                  "w-9 h-9 rounded-full flex items-center justify-center transition-all",
                  isCompleted
                    ? "bg-accent text-white"
                    : isCurrent
                    ? "bg-accent text-white"
                    : "bg-secondary border-2 border-dashed border-muted-foreground/30 text-muted-foreground"
                )}
                whileHover={{ scale: 1.15 }}
                animate={isCurrent ? { boxShadow: ["0 0 0 0 hsl(var(--accent) / 0.4)", "0 0 0 10px hsl(var(--accent) / 0)", "0 0 0 0 hsl(var(--accent) / 0.4)"] } : {}}
                transition={isCurrent ? { duration: 2, repeat: Infinity } : {}}
              >
                {isCompleted ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
              </motion.div>

              <div className="mt-2.5 text-center max-w-[80px]">
                <p className="text-[11px] font-semibold text-foreground leading-tight">{step.stage}</p>
                <p className="text-[9px] text-muted-foreground mt-0.5">{step.time}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Vertical stepper — mobile */}
      <div className="md:hidden space-y-0">
        {timeline.map((step, index) => {
          const isCompleted = step.done;
          const isCurrent = index === activeIndex && !timeline[timeline.length - 1].done;
          const isLast = index === timeline.length - 1;
          const Icon = stageIcons[step.stage] || ClipboardCheck;

          return (
            <motion.div
              key={step.stage}
              className="flex gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + index * 0.08 }}
            >
              <div className="flex flex-col items-center">
                <motion.div
                  className={cn(
                    "w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all",
                    isCompleted
                      ? "bg-accent text-white"
                      : isCurrent
                      ? "bg-accent text-white"
                      : "bg-secondary border-2 border-dashed border-muted-foreground/30 text-muted-foreground"
                  )}
                  animate={isCurrent ? { boxShadow: ["0 0 0 0 hsl(var(--accent) / 0.4)", "0 0 0 10px hsl(var(--accent) / 0)", "0 0 0 0 hsl(var(--accent) / 0.4)"] } : {}}
                  transition={isCurrent ? { duration: 2, repeat: Infinity } : {}}
                >
                  {isCompleted ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                </motion.div>
                {!isLast && (
                  <motion.div
                    className={cn("w-0.5 flex-1 min-h-[20px]", isCompleted ? "bg-accent" : "bg-border")}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: 0.2 + index * 0.08 }}
                    style={{ originY: 0 }}
                  />
                )}
              </div>

              <div className="pb-4">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-foreground">{step.stage}</p>
                  {isCurrent && (
                    <motion.span
                      className="text-[9px] font-bold uppercase tracking-widest text-accent bg-accent/10 px-1.5 py-0.5 rounded"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      Now
                    </motion.span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{step.time}</p>
                <p className="text-xs text-info font-medium">{step.location}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};