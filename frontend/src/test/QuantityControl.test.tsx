import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import QuantityControl from "../components/QuantityControl";

describe("QuantityControl", () => {
  const defaultProps = {
    quantity: 1,
    maxStock: 10,
    disabled: false,
    onChange: () => {},
  };

  it("renders current quantity", () => {
    render(<QuantityControl {...defaultProps} />);
    expect(screen.getByText("1")).toBeInTheDocument();
  });

  it("shows stock info when stock > 0", () => {
    render(<QuantityControl {...defaultProps} maxStock={5} />);
    expect(screen.getByText("5 in stock")).toBeInTheDocument();
  });

  it("does not show stock info when stock is 0", () => {
    render(<QuantityControl {...defaultProps} maxStock={0} />);
    expect(screen.queryByText(/in stock/)).not.toBeInTheDocument();
  });

  it("calls onChange with incremented value on + click", () => {
    let value = 1;
    const onChange = (q: number) => {
      value = q;
    };
    const { rerender } = render(
      <QuantityControl {...defaultProps} quantity={value} onChange={onChange} />
    );
    fireEvent.click(screen.getByLabelText("Increase quantity"));
    rerender(
      <QuantityControl {...defaultProps} quantity={value} onChange={onChange} />
    );
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("calls onChange with decremented value on − click", () => {
    let value = 3;
    const onChange = (q: number) => {
      value = q;
    };
    const { rerender } = render(
      <QuantityControl {...defaultProps} quantity={value} onChange={onChange} />
    );
    fireEvent.click(screen.getByLabelText("Decrease quantity"));
    rerender(
      <QuantityControl {...defaultProps} quantity={value} onChange={onChange} />
    );
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("disables − button when quantity is 1", () => {
    render(<QuantityControl {...defaultProps} quantity={1} />);
    expect(screen.getByLabelText("Decrease quantity")).toBeDisabled();
  });

  it("disables + button when quantity equals maxStock", () => {
    render(<QuantityControl {...defaultProps} quantity={3} maxStock={3} />);
    expect(screen.getByLabelText("Increase quantity")).toBeDisabled();
  });

  it("disables all buttons when disabled prop is true", () => {
    render(<QuantityControl {...defaultProps} disabled={true} />);
    expect(screen.getByLabelText("Decrease quantity")).toBeDisabled();
    expect(screen.getByLabelText("Increase quantity")).toBeDisabled();
  });

  it("disables all buttons when maxStock is 0", () => {
    render(<QuantityControl {...defaultProps} maxStock={0} />);
    expect(screen.getByLabelText("Decrease quantity")).toBeDisabled();
    expect(screen.getByLabelText("Increase quantity")).toBeDisabled();
  });
});
