import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { StatusBadge } from "@/components/StatusBadge";
import { EmptyState } from "@/components/EmptyState";

describe("StatusBadge Component", () => {
    it("renders In Transit badge", () => {
        render(<StatusBadge status="In Transit" />);
        expect(screen.getByText("In Transit")).toBeInTheDocument();
    });

    it("renders Delivered badge", () => {
        render(<StatusBadge status="Delivered" />);
        expect(screen.getByText("Delivered")).toBeInTheDocument();
    });

    it("renders Delayed badge", () => {
        render(<StatusBadge status="Delayed" />);
        expect(screen.getByText("Delayed")).toBeInTheDocument();
    });

    it("applies custom className", () => {
        const { container } = render(<StatusBadge status="Delivered" className="custom-class" />);
        expect(container.firstChild).toHaveClass("custom-class");
    });
});

describe("EmptyState Component", () => {
    it("renders default message", () => {
        render(<EmptyState />);
        expect(screen.getByText("No shipments match this filter")).toBeInTheDocument();
    });

    it("renders custom message", () => {
        render(<EmptyState message="Nothing here" />);
        expect(screen.getByText("Nothing here")).toBeInTheDocument();
    });

    it("renders clear button when onClear is provided", () => {
        const onClear = vi.fn();
        render(<EmptyState onClear={onClear} />);
        const clearButton = screen.getByText("Clear filter");
        expect(clearButton).toBeInTheDocument();
        fireEvent.click(clearButton);
        expect(onClear).toHaveBeenCalledTimes(1);
    });

    it("does not render clear button without onClear", () => {
        render(<EmptyState />);
        expect(screen.queryByText("Clear filter")).not.toBeInTheDocument();
    });
});
