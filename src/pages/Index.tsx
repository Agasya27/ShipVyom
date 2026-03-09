import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { HeroSearch } from "@/components/HeroSearch";
import { StatsRow } from "@/components/StatsRow";
import { ShipmentDetail } from "@/components/ShipmentDetail";
import { SkeletonLoader } from "@/components/SkeletonLoader";
import { ShipmentsTable } from "@/components/ShipmentsTable";
import { SupportCard } from "@/components/SupportCard";
import { NetworkStats } from "@/components/NetworkStats";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { getShipmentById, listShipments, ShipmentNotFoundError } from "@/services/shipments";
import { toast } from "sonner";
import { Package } from "lucide-react";

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.4, staggerChildren: 0.1 } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
};

const Index = () => {
  const navigate = useNavigate();
  const { id: routeId } = useParams<{ id?: string }>();
  const detailRef = useRef<HTMLDivElement>(null);
  const [tableFilter, setTableFilter] = useState<"All" | "In Transit" | "Delivered" | "Delayed">("All");

  const trackingId = useMemo(() => routeId?.trim().toUpperCase() ?? "", [routeId]);

  const shipmentsQuery = useQuery({
    queryKey: ["shipments"],
    queryFn: ({ signal }) => listShipments({ signal }),
    staleTime: 60_000,
  });

  const shipmentQuery = useQuery({
    queryKey: ["shipment", trackingId],
    enabled: trackingId.length > 0,
    queryFn: ({ signal }) => getShipmentById(trackingId, { signal }),
    retry: false,
  });

  const errorMessage = useMemo(() => {
    if (!shipmentQuery.error) return null;
    if (shipmentQuery.error instanceof ShipmentNotFoundError) {
      return `We couldn't find shipment "${shipmentQuery.error.trackingId}". Please double-check and try again.`;
    }
    return "Something went wrong while loading this shipment. Please try again.";
  }, [shipmentQuery.error]);

  useEffect(() => {
    if (!shipmentQuery.data) return;
    toast.success(`Tracking ${shipmentQuery.data.id}`, {
      description: `Status: ${shipmentQuery.data.status} · ETA: ${shipmentQuery.data.eta}`,
    });
    // Scroll once details are ready.
    const t = setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
    return () => clearTimeout(t);
  }, [shipmentQuery.data]);

  const handleSearch = (id: string) => {
    const normalized = id.trim().toUpperCase();
    if (!normalized) return;
    navigate(`/track/${encodeURIComponent(normalized)}`);
  };

  const handleClose = () => {
    navigate("/");
  };

  const handleStatClick = useCallback((status: "All" | "In Transit" | "Delivered" | "Delayed") => {
    setTableFilter(status);
    document.getElementById("shipments")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <motion.div
      className="min-h-screen bg-background"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
    >
      <Navbar />
      <HeroSearch onSearch={handleSearch} isLoading={shipmentQuery.isFetching} error={errorMessage} />
      <StatsRow shipments={shipmentsQuery.data ?? []} isLoading={shipmentsQuery.isLoading} onStatClick={handleStatClick} activeFilter={tableFilter} />

      <div ref={detailRef} className="scroll-mt-20">
        <AnimatePresence mode="wait">
          {shipmentQuery.isFetching && trackingId && (
            <motion.section
              key="skeleton"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="py-8"
            >
              <div className="container mx-auto">
                <SkeletonLoader />
              </div>
            </motion.section>
          )}
          {shipmentQuery.data && !shipmentQuery.isFetching && (
            <ShipmentDetail
              key={shipmentQuery.data.id}
              shipment={shipmentQuery.data}
              onClose={handleClose}
            />
          )}
        </AnimatePresence>
      </div>

      <ShipmentsTable
        shipments={shipmentsQuery.data ?? []}
        isLoading={shipmentsQuery.isLoading}
        onSelectShipment={handleSearch}
        selectedId={shipmentQuery.data?.id}
        activeFilter={tableFilter}
        onFilterChange={setTableFilter}
      />

      {/* Sidebar widgets */}
      <section id="support" className="py-8 scroll-mt-20">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            <SupportCard />
            <NetworkStats />
          </div>
        </div>
      </section>

      <motion.footer
        className="py-10 text-white"
        style={{ backgroundColor: '#0f172a' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="container mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <Package className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-bold tracking-tight">
                SHIP<span className="text-accent">VYOM</span>
              </span>
            </div>
            <div className="flex items-center flex-wrap justify-center gap-4 sm:gap-6 text-xs text-white/50">
              <span className="hover:text-white/70 cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-white/70 cursor-pointer transition-colors">Terms of Service</span>
              <span className="hover:text-white/70 cursor-pointer transition-colors">Network Status</span>
            </div>
            <span className="text-xs text-white/30">© 2026 ShipVyom. All rights reserved.</span>
          </div>
        </div>
      </motion.footer>
    </motion.div>
  );
};

export default Index;