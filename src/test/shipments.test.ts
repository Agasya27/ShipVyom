import { describe, it, expect } from "vitest";
import { shipments, sampleIds } from "@/data/shipments";
import { statusConfig, getStatusConfig } from "@/utils/statusConfig";

describe("Shipment Data", () => {
    it("should have at least 3 shipments", () => {
        expect(shipments.length).toBeGreaterThanOrEqual(3);
    });

    it("sampleIds should be first 5 shipment IDs", () => {
        const ids = shipments.slice(0, 5).map((s) => s.id);
        expect(sampleIds).toEqual(ids);
    });

    it("each shipment should have required fields", () => {
        for (const shipment of shipments) {
            expect(shipment.id).toBeTruthy();
            expect(shipment.customer).toBeTruthy();
            expect(shipment.origin).toBeTruthy();
            expect(shipment.destination).toBeTruthy();
            expect(shipment.carrier).toBeTruthy();
            expect(shipment.weight).toBeTruthy();
            expect(shipment.eta).toBeTruthy();
            expect(shipment.lastLocation).toBeTruthy();
            expect(shipment.updatedAt).toBeTruthy();
            expect(["In Transit", "Delivered", "Delayed"]).toContain(shipment.status);
        }
    });

    it("each shipment should have a timeline with 5 stages", () => {
        for (const shipment of shipments) {
            expect(shipment.timeline).toHaveLength(5);
            expect(shipment.timeline[0].stage).toBe("Order Placed");
            expect(shipment.timeline[4].stage).toBe("Delivered");
        }
    });

    it("delivered shipments should have all timeline steps done", () => {
        const delivered = shipments.filter((s) => s.status === "Delivered");
        expect(delivered.length).toBeGreaterThan(0);
        for (const shipment of delivered) {
            expect(shipment.timeline.every((step) => step.done)).toBe(true);
        }
    });

    it("in-transit/delayed shipments should have some incomplete steps", () => {
        const inProgress = shipments.filter((s) => s.status !== "Delivered");
        expect(inProgress.length).toBeGreaterThan(0);
        for (const shipment of inProgress) {
            expect(shipment.timeline.some((step) => !step.done)).toBe(true);
        }
    });

    it("should have at least one shipment per status", () => {
        const statuses = new Set(shipments.map((s) => s.status));
        expect(statuses.has("In Transit")).toBe(true);
        expect(statuses.has("Delivered")).toBe(true);
        expect(statuses.has("Delayed")).toBe(true);
    });
});

describe("Status Config", () => {
    it("should have config for all statuses", () => {
        expect(statusConfig["In Transit"]).toBeDefined();
        expect(statusConfig["Delivered"]).toBeDefined();
        expect(statusConfig["Delayed"]).toBeDefined();
        expect(statusConfig["total"]).toBeDefined();
    });

    it("each config should have required fields", () => {
        for (const key of Object.keys(statusConfig)) {
            const config = statusConfig[key as keyof typeof statusConfig];
            expect(config.label).toBeTruthy();
            expect(config.color).toBeTruthy();
            expect(config.bgColor).toBeTruthy();
            expect(config.dotColor).toBeTruthy();
            expect(config.icon).toBeDefined();
        }
    });

    it("getStatusConfig should return correct config", () => {
        expect(getStatusConfig("Delivered").label).toBe("Delivered");
        expect(getStatusConfig("In Transit").label).toBe("In Transit");
        expect(getStatusConfig("Delayed").label).toBe("Delayed");
    });

    it("getStatusConfig should fallback for unknown status", () => {
        const fallback = getStatusConfig("Unknown");
        expect(fallback.label).toBe("In Transit");
    });
});
