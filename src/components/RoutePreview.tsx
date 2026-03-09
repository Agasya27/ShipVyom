import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Plane, Truck } from "lucide-react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Shipment } from "@/data/shipments";

interface RoutePreviewProps {
  shipment: Shipment;
}

// Real lat/lng coordinates for Indian cities
const cityLatLng: Record<string, [number, number]> = {
  BOM: [19.076, 72.8777],   // Mumbai
  DEL: [28.6139, 77.209],   // Delhi
  BLR: [12.9716, 77.5946],  // Bengaluru
  MAA: [13.0827, 80.2707],  // Chennai
  CCU: [22.5726, 88.3639],  // Kolkata
  HYD: [17.385, 78.4867],   // Hyderabad
  PNQ: [18.5204, 73.8567],  // Pune
  AMD: [23.0225, 72.5714],  // Ahmedabad
  LKO: [26.8467, 80.9462],  // Lucknow
  JAI: [26.9124, 75.7873],  // Jaipur
  GOI: [15.4909, 73.8278],  // Goa
  KOC: [9.9312, 76.2673],   // Kochi
};

const createDotIcon = (color: string, size: number, pulse = false) =>
  L.divIcon({
    className: "",
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    html: `<div style="
      width:${size}px;height:${size}px;border-radius:50%;
      background:${color};border:2.5px solid white;
      box-shadow:0 0 0 2px ${color}40, 0 2px 8px rgba(0,0,0,0.3);
      ${pulse ? "animation:pulse-dot 2s infinite;" : ""}
    "></div>`,
  });

export const RoutePreview = ({ shipment }: RoutePreviewProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [showMap, setShowMap] = useState(false);

  // Delay map mount until parent framer-motion animation is done
  useEffect(() => {
    const t = setTimeout(() => setShowMap(true), 600);
    return () => clearTimeout(t);
  }, []);

  const completedSteps = shipment.timeline.filter((s) => s.done).length;
  const progressPct = Math.round((completedSteps / shipment.timeline.length) * 100);

  const originLatLng = cityLatLng[shipment.originCode] ?? [20, 78];
  const destLatLng = cityLatLng[shipment.destCode] ?? [20, 78];

  // Current position interpolated along the route
  const t = progressPct / 100;
  const currentLat = originLatLng[0] + t * (destLatLng[0] - originLatLng[0]);
  const currentLng = originLatLng[1] + t * (destLatLng[1] - originLatLng[1]);

  const isExpress = shipment.carrierType.toLowerCase().includes("express");
  const RouteIcon = isExpress ? Plane : Truck;

  // Generate curved route points
  const curvePoints = useMemo(() => {
    const points: [number, number][] = [];
    const steps = 50;
    for (let i = 0; i <= steps; i++) {
      const p = i / steps;
      const lat = originLatLng[0] + p * (destLatLng[0] - originLatLng[0]);
      const lng = originLatLng[1] + p * (destLatLng[1] - originLatLng[1]);
      // Add curve offset perpendicular to route
      const dx = destLatLng[1] - originLatLng[1];
      const dy = destLatLng[0] - originLatLng[0];
      const dist = Math.sqrt(dx * dx + dy * dy);
      const curvature = dist * 0.15;
      const offset = Math.sin(p * Math.PI) * curvature;
      const nx = -dy / (dist || 1);
      const ny = dx / (dist || 1);
      points.push([lat + offset * nx, lng + offset * ny]);
    }
    return points;
  }, [originLatLng[0], originLatLng[1], destLatLng[0], destLatLng[1]]);

  useEffect(() => {
    if (!showMap || !mapRef.current) return;

    // Clean up previous map
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    // Build bounds from all curve points (including the arc apex)
    const allLats = curvePoints.map(p => p[0]);
    const allLngs = curvePoints.map(p => p[1]);
    const sw: [number, number] = [Math.min(...allLats), Math.min(...allLngs)];
    const ne: [number, number] = [Math.max(...allLats), Math.max(...allLngs)];
    const bounds = L.latLngBounds([sw, ne]);
    const fitOpts = { padding: [40, 40] as [number, number], maxZoom: 7 };

    const map = L.map(mapRef.current, {
      zoomControl: false,
      attributionControl: false,
      dragging: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      touchZoom: false,
      boxZoom: false,
      keyboard: false,
    });

    // Use CartoDB Positron (clean light style)
    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      maxZoom: 19,
    }).addTo(map);

    map.fitBounds(bounds, fitOpts);

    // Re-fit once container layout has settled
    const timer = setTimeout(() => {
      map.invalidateSize();
      map.fitBounds(bounds, fitOpts);
    }, 500);

    // Dashed route line (curved)
    L.polyline(curvePoints, {
      color: "#f97316",
      weight: 3,
      dashArray: "10 6",
      opacity: 0.8,
    }).addTo(map);

    // Origin marker
    L.marker(originLatLng, {
      icon: createDotIcon("#f97316", 16),
    })
      .bindTooltip(shipment.originCode, {
        permanent: true,
        direction: "bottom",
        className: "route-label",
        offset: [0, 6],
      })
      .addTo(map);

    // Destination marker
    L.marker(destLatLng, {
      icon: createDotIcon("#f97316", 16),
    })
      .bindTooltip(shipment.destCode, {
        permanent: true,
        direction: "bottom",
        className: "route-label",
        offset: [0, 6],
      })
      .addTo(map);

    // Current position marker (only if not delivered)
    if (progressPct < 100) {
      L.marker([currentLat, currentLng], {
        icon: createDotIcon("#f97316", 20, true),
      })
        .bindTooltip("Current", {
          permanent: true,
          direction: "top",
          className: "route-label route-label-current",
          offset: [0, -8],
        })
        .addTo(map);
    }

    mapInstanceRef.current = map;

    return () => {
      clearTimeout(timer);
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [showMap, shipment.id]);

  return (
    <div className="space-y-4">
      {/* Section header */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Route Preview</h3>
        <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">{shipment.distance}</span>
      </div>

      {/* Map */}
      <div className="rounded-lg overflow-hidden border border-border relative z-0">
        {showMap ? (
          <div ref={mapRef} className="h-56 sm:h-64 w-full pointer-events-none" />
        ) : (
          <div className="h-56 sm:h-64 w-full bg-secondary/50 animate-pulse" />
        )}
      </div>

      {/* Route info + progress */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="text-center">
            <p className="text-base sm:text-lg font-bold text-foreground tracking-tight">{shipment.originCode}</p>
            <p className="text-[10px] sm:text-[11px] text-muted-foreground mt-0.5 truncate max-w-[80px] sm:max-w-none">{shipment.origin}</p>
          </div>
          <div className="flex-1 mx-2 sm:mx-4 flex items-center gap-2">
            <div className="flex-1 h-px bg-border" />
            <RouteIcon className="w-4 h-4 text-accent flex-shrink-0" />
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="text-center">
            <p className="text-base sm:text-lg font-bold text-foreground tracking-tight">{shipment.destCode}</p>
            <p className="text-[10px] sm:text-[11px] text-muted-foreground mt-0.5 truncate max-w-[80px] sm:max-w-none">{shipment.destination}</p>
          </div>
        </div>

        {/* Distance Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-semibold text-foreground">{progressPct}%</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-accent rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
