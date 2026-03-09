import { motion } from "framer-motion";
import { X } from "lucide-react";
import type { Shipment } from "@/data/shipments";
import { ShipmentInfo } from "./ShipmentInfo";
import { ProgressTracker } from "./ProgressTracker";
import { RoutePreview } from "./RoutePreview";

interface ShipmentDetailProps {
  shipment: Shipment;
  onClose: () => void;
}

const panelVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4 },
  },
  exit: {
    opacity: 0,
    y: -20,
    scale: 0.98,
    transition: { duration: 0.25 },
  },
};

export const ShipmentDetail = ({ shipment, onClose }: ShipmentDetailProps) => {
  return (
    <motion.section
      className="py-8 scroll-mt-20"
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <div className="container mx-auto max-w-4xl">
        <motion.div
          className="bg-card rounded-xl border border-border shadow-elevated overflow-hidden"
          layoutId={`card-${shipment.id}`}
        >
          {/* Header */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-border">
            <div className="flex items-center gap-2">
              <motion.span
                className="w-2 h-2 rounded-full bg-accent"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
              />
              <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide">Shipment Details</h2>
            </div>
            <motion.button
              onClick={onClose}
              className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              aria-label="Close details"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <X className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Content */}
          <motion.div
            className="p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
          >
            <div className="space-y-8">
              <ShipmentInfo shipment={shipment} />

              <div className="border-t border-border pt-6">
                <RoutePreview shipment={shipment} />
              </div>

              <div className="border-t border-border pt-6">
                <ProgressTracker timeline={shipment.timeline} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};