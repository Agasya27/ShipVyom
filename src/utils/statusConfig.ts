import { Package, Truck, CheckCircle2, AlertTriangle } from "lucide-react";

export type StatusType = "In Transit" | "Delivered" | "Delayed" | "total";

interface StatusConfig {
  label: string;
  color: string;
  bgColor: string;
  borderColor: string;
  dotColor: string;
  icon: typeof Package;
}

export const statusConfig: Record<StatusType, StatusConfig> = {
  "In Transit": {
    label: "In Transit",
    color: "text-info",
    bgColor: "bg-info/[0.12]",
    borderColor: "border-info",
    dotColor: "bg-info",
    icon: Truck,
  },
  "Delivered": {
    label: "Delivered",
    color: "text-success",
    bgColor: "bg-success/[0.12]",
    borderColor: "border-success",
    dotColor: "bg-success",
    icon: CheckCircle2,
  },
  "Delayed": {
    label: "Delayed",
    color: "text-warning",
    bgColor: "bg-warning/[0.12]",
    borderColor: "border-warning",
    dotColor: "bg-warning",
    icon: AlertTriangle,
  },
  "total": {
    label: "Total",
    color: "text-primary",
    bgColor: "bg-primary/10",
    borderColor: "border-primary",
    dotColor: "bg-primary",
    icon: Package,
  },
};

export const getStatusConfig = (status: StatusType | string): StatusConfig => {
  const key = status as StatusType;
  return statusConfig[key] || statusConfig["In Transit"];
};