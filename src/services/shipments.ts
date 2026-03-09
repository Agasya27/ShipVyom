import { shipments, type Shipment } from "@/data/shipments";

export class ShipmentNotFoundError extends Error {
  readonly trackingId: string;
  readonly code = "SHIPMENT_NOT_FOUND";

  constructor(trackingId: string) {
    super(`Shipment not found: ${trackingId}`);
    this.name = "ShipmentNotFoundError";
    this.trackingId = trackingId;
  }
}

function normalizeTrackingId(id: string) {
  return id.trim().toUpperCase();
}

function sleep(ms: number, signal?: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }
    const timeout = setTimeout(resolve, ms);
    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(timeout);
        reject(new DOMException("Aborted", "AbortError"));
      },
      { once: true },
    );
  });
}

function sampleLatencyMs() {
  // Small jitter makes loading states feel real without being annoying.
  return 250 + Math.floor(Math.random() * 450);
}

export async function listShipments(options?: { signal?: AbortSignal }): Promise<Shipment[]> {
  await sleep(sampleLatencyMs(), options?.signal);
  return [...shipments];
}

export async function getShipmentById(
  id: string,
  options?: { signal?: AbortSignal },
): Promise<Shipment> {
  const trackingId = normalizeTrackingId(id);
  await sleep(sampleLatencyMs(), options?.signal);

  const found = shipments.find((s) => s.id === trackingId);
  if (!found) {
    throw new ShipmentNotFoundError(trackingId);
  }
  return found;
}

