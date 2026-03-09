import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Calendar, ArrowRight, Copy, Check, Navigation } from "lucide-react";
import type { Shipment } from "@/data/shipments";
import { StatusBadge } from "./StatusBadge";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface ShipmentInfoProps {
  shipment: Shipment;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0 },
};

export const ShipmentInfo = ({ shipment }: ShipmentInfoProps) => {
  const [copied, setCopied] = useState(false);
  const isDelayed = shipment.status === "Delayed";

  const handleCopy = async () => {
    await navigator.clipboard.writeText(shipment.id);
    setCopied(true);
    toast.success("Tracking ID copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header: ID + Badge */}
      <motion.div variants={itemVariants} className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-lg sm:text-xl font-bold text-foreground tracking-tight">{shipment.id}</span>
          <motion.button
            onClick={handleCopy}
            className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            aria-label="Copy tracking ID"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {copied ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}
          </motion.button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={shipment.status} />
          <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-accent/10 text-accent border border-accent/20">
            {shipment.carrierType}
          </span>
        </div>
      </motion.div>

      {/* Destination */}
      <motion.div variants={itemVariants} className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg">
        <MapPin className="w-4 h-4 text-accent flex-shrink-0" />
        <div>
          <p className="text-xs text-muted-foreground">Destination</p>
          <p className="text-sm font-semibold text-foreground">{shipment.destination}</p>
        </div>
      </motion.div>

      {/* Info Grid */}
      <div className="space-y-3">
        {[
          { label: "Customer", value: shipment.customer },
          {
            label: "Route",
            value: (
              <span className="flex items-center gap-1.5">
                <span className="font-medium">{shipment.origin}</span>
                <ArrowRight className="w-3 h-3 text-muted-foreground" />
                <span className="font-medium">{shipment.destination}</span>
              </span>
            ),
          },
          { label: "Carrier", value: shipment.carrier },
          { label: "Weight", value: shipment.weight },
          {
            label: "ETA",
            value: (
              <span className={cn("flex items-center gap-1", isDelayed && "text-warning font-semibold")}>
                <Calendar className="w-3 h-3" />
                {shipment.eta}
                {isDelayed && <span className="text-xs ml-1 px-1.5 py-0.5 bg-warning/10 rounded text-warning">Delayed</span>}
              </span>
            ),
          },
        ].map((item, index) => (
          <motion.div
            key={item.label}
            variants={itemVariants}
            className="flex items-start gap-3"
            custom={index}
          >
            <span className="text-xs font-medium text-muted-foreground w-16 sm:w-20 flex-shrink-0 pt-0.5 uppercase tracking-wide">
              {item.label}
            </span>
            <span className="text-sm text-foreground">{item.value}</span>
          </motion.div>
        ))}
      </div>

      {/* Current Location */}
      <motion.div
        variants={itemVariants}
        className="p-4 bg-accent/[0.07] border border-accent/15 rounded-lg"
      >
        <div className="flex items-center gap-2 mb-2">
          <Navigation className="w-4 h-4 text-accent" />
          <span className="text-xs font-semibold uppercase tracking-wider text-accent">Current Location</span>
        </div>
        <p className="text-sm font-semibold text-foreground flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-info" />
          {shipment.lastLocation}
        </p>
        <p className="text-xs text-muted-foreground mt-1">Updated {shipment.updatedAt}</p>
      </motion.div>
    </motion.div>
  );
};