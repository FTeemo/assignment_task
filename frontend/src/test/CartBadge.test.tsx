import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import CartBadge from "../components/CartBadge";

describe("CartBadge", () => {
  it("shows empty state when count is 0", () => {
    render(<CartBadge count={0} />);
    expect(screen.getByLabelText("Cart is empty")).toBeInTheDocument();
    expect(screen.queryByText(/\d+/)).not.toBeInTheDocument();
  });

  it("shows count badge when count > 0", () => {
    render(<CartBadge count={5} />);
    expect(screen.getByText("5")).toBeInTheDocument();
  });
});
