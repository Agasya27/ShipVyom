import { PackageOpen } from "lucide-react";

interface EmptyStateProps {
  message?: string;
  onClear?: () => void;
}

export const EmptyState = ({
  message = "No shipments match this filter",
  onClear,
}: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <PackageOpen className="w-10 h-10 text-muted-foreground/40 mb-3" />
      <p className="text-sm text-muted-foreground">{message}</p>
      {onClear && (
        <button
          onClick={onClear}
          className="mt-3 text-xs text-accent hover:text-accent/80 hover:underline font-semibold transition-colors"
        >
          Clear filter
        </button>
      )}
    </div>
  );
};