import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Calendar } from "lucide-react";
import type { Shipment } from "@/data/shipments";
import { StatusBadge } from "./StatusBadge";
import { EmptyState } from "./EmptyState";
import { cn } from "@/lib/utils";

type FilterType = "All" | "In Transit" | "Delivered" | "Delayed";

const PAGE_SIZE = 6;

interface ShipmentsTableProps {
  shipments: Shipment[];
  isLoading?: boolean;
  onSelectShipment: (id: string) => void;
  selectedId?: string | null;
  activeFilter?: FilterType;
  onFilterChange?: (filter: FilterType) => void;
}

const filterTabs: FilterType[] = ["All", "In Transit", "Delivered", "Delayed"];

const tableVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.03 },
  },
};

const rowVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

export const ShipmentsTable = ({ shipments, isLoading, onSelectShipment, selectedId, activeFilter: externalFilter, onFilterChange }: ShipmentsTableProps) => {
  const [internalFilter, setInternalFilter] = useState<FilterType>("All");
  const activeFilter = externalFilter ?? internalFilter;
  const setActiveFilter = (f: FilterType) => {
    if (onFilterChange) onFilterChange(f);
    else setInternalFilter(f);
  };
  const [page, setPage] = useState(1);

  const filteredShipments = useMemo(() => {
    let result = [...shipments];
    if (activeFilter !== "All") {
      result = result.filter((s) => s.status === activeFilter);
    }
    return result;
  }, [activeFilter, shipments]);

  const totalPages = Math.max(1, Math.ceil(filteredShipments.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedShipments = filteredShipments.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  // Reset page when filter changes
  useMemo(() => { setPage(1); }, [activeFilter]);

  return (
    <motion.section
      id="shipments"
      className="py-8 scroll-mt-20"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="container mx-auto">
        <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-6 py-3 sm:py-4 border-b border-border">
            <div className="flex items-center gap-3">
              <h2 className="text-base font-semibold text-foreground">Recent Shipments</h2>
              <motion.span
                key={filteredShipments.length}
                className="px-2 py-0.5 text-xs font-mono font-medium text-muted-foreground bg-secondary rounded-full"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {isLoading ? "…" : filteredShipments.length}
              </motion.span>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-1.5 overflow-x-auto scrollbar-none pb-1 sm:pb-0">
              {filterTabs.map((tab) => (
                <motion.button
                  key={tab}
                  onClick={() => setActiveFilter(tab)}
                  className={cn(
                    "px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors whitespace-nowrap relative flex-shrink-0",
                    activeFilter === tab
                      ? "bg-accent text-white"
                      : "text-muted-foreground hover:bg-secondary"
                  )}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10">{tab}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Tracking ID</th>
                  <th className="px-6 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Destination</th>
                  <th className="px-6 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                  <th className="px-6 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Date</th>
                </tr>
              </thead>
              <AnimatePresence mode="wait">
                <motion.tbody
                  key={`${activeFilter}-${currentPage}`}
                  variants={tableVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                >
                  {isLoading ? (
                    [...Array(PAGE_SIZE)].map((_, i) => (
                      <tr key={i} className="border-b border-border last:border-b-0">
                        <td className="px-6 py-3.5" colSpan={4}>
                          <div className="h-4 w-full max-w-[600px] animate-shimmer rounded" />
                        </td>
                      </tr>
                    ))
                  ) : paginatedShipments.length === 0 ? (
                    <tr>
                      <td colSpan={4}>
                        <EmptyState onClear={() => { setActiveFilter("All"); }} />
                      </td>
                    </tr>
                  ) : (
                    paginatedShipments.map((shipment, index) => (
                      <motion.tr
                        key={shipment.id}
                        variants={rowVariants}
                        custom={index}
                        onClick={() => onSelectShipment(shipment.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            onSelectShipment(shipment.id);
                          }
                        }}
                        role="button"
                        tabIndex={0}
                        aria-selected={selectedId === shipment.id}
                        className={cn(
                          "border-b border-border last:border-b-0 cursor-pointer transition-all outline-none",
                          "hover:bg-accent/[0.05]",
                          "focus-visible:bg-accent/[0.06] focus-visible:ring-2 focus-visible:ring-accent/20 focus-visible:ring-inset",
                          selectedId === shipment.id && "bg-accent/[0.05] border-l-2 border-l-accent"
                        )}
                      >
                        <td className="px-6 py-4">
                          <span className="font-mono text-sm font-semibold text-foreground">{shipment.id}</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1.5 text-sm text-foreground">
                            <MapPin className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                            {shipment.destination}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge status={shipment.status} />
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">{shipment.updatedAt}</td>
                      </motion.tr>
                    ))
                  )}
                </motion.tbody>
              </AnimatePresence>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeFilter}-${currentPage}`}
                className="divide-y divide-border"
                variants={tableVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
              >
                {isLoading ? (
                  [...Array(3)].map((_, i) => (
                    <div key={i} className="p-4 space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="h-4 w-24 animate-shimmer rounded" />
                        <div className="h-5 w-16 animate-shimmer rounded-md" />
                      </div>
                      <div className="h-3 w-3/4 animate-shimmer rounded" />
                    </div>
                  ))
                ) : paginatedShipments.length === 0 ? (
                  <EmptyState onClear={() => { setActiveFilter("All"); }} />
                ) : (
                  paginatedShipments.map((shipment, index) => (
                    <motion.div
                      key={shipment.id}
                      variants={rowVariants}
                      custom={index}
                      onClick={() => onSelectShipment(shipment.id)}
                      className={cn(
                        "p-4 cursor-pointer transition-all active:bg-accent/[0.04]",
                        selectedId === shipment.id && "bg-accent/[0.04] border-l-2 border-l-accent"
                      )}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-sm font-bold text-foreground">{shipment.id}</span>
                        <StatusBadge status={shipment.status} />
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-foreground mb-1.5">
                        <MapPin className="w-3.5 h-3.5 text-accent" />
                        {shipment.destination}
                      </div>
                      <div className="flex items-center justify-between mt-2 text-xs">
                        <span className="flex items-center gap-1 text-muted-foreground">
                          {shipment.origin}
                          <ArrowRight className="w-3 h-3" />
                          {shipment.destination}
                        </span>
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          {shipment.updatedAt}
                        </span>
                      </div>
                    </motion.div>
                  ))
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Pagination */}
          {!isLoading && filteredShipments.length > PAGE_SIZE && (
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-t border-border">
              <p className="text-xs text-muted-foreground">
                {(currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, filteredShipments.length)} of {filteredShipments.length}
              </p>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage <= 1}
                  className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={cn(
                      "w-8 h-8 rounded-md text-xs font-medium transition-colors",
                      p === currentPage
                        ? "bg-accent text-white"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    )}
                  >
                    {p}
                  </button>
                ))}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage >= totalPages}
                  className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  aria-label="Next page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
};