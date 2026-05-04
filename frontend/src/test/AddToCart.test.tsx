import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import AddToCart from "../components/AddToCart";

describe("AddToCart", () => {
  it("renders Add to Cart button when in stock", () => {
    render(
      <AddToCart
        disabled={false}
        outOfStock={false}
        loading={false}
        onAddToCart={async () => {}}
      />
    );
    expect(screen.getByText("Add to Cart")).toBeInTheDocument();
  });

  it("renders Out of Stock button when outOfStock is true", () => {
    render(
      <AddToCart
        disabled={false}
        outOfStock={true}
        loading={false}
        onAddToCart={async () => {}}
      />
    );
    expect(screen.getByText("Out of Stock")).toBeInTheDocument();
  });

  it("disables button when disabled prop is true", () => {
    render(
      <AddToCart
        disabled={true}
        outOfStock={false}
        loading={false}
        onAddToCart={async () => {}}
      />
    );
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("calls onAddToCart when clicked", async () => {
    let called = false;
    render(
      <AddToCart
        disabled={false}
        outOfStock={false}
        loading={false}
        onAddToCart={async () => {
          called = true;
        }}
      />
    );
    fireEvent.click(screen.getByText("Add to Cart"));
    // onAddToCart is async, wait a tick
    await new Promise((r) => setTimeout(r, 10));
    expect(called).toBe(true);
  });
});
