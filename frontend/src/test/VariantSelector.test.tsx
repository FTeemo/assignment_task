import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import VariantSelector from "../components/VariantSelector";
import { VariantDimension } from "../types/product";

const colorDimension: VariantDimension = {
  name: "Color",
  options: [
    { label: "Black", value: "black" },
    { label: "Silver", value: "silver" },
    { label: "Blue", value: "blue" },
  ],
};

describe("VariantSelector", () => {
  it("renders all options", () => {
    render(
      <VariantSelector
        dimension={colorDimension}
        selectedValue={undefined}
        disabled={false}
        onChange={() => {}}
      />
    );
    expect(screen.getByText("Black")).toBeInTheDocument();
    expect(screen.getByText("Silver")).toBeInTheDocument();
    expect(screen.getByText("Blue")).toBeInTheDocument();
  });

  it("highlights the selected option", () => {
    render(
      <VariantSelector
        dimension={colorDimension}
        selectedValue="silver"
        disabled={false}
        onChange={() => {}}
      />
    );
    const silverBtn = screen.getByText("Silver").closest("button");
    expect(silverBtn).toHaveClass("selected");
  });

  it("calls onChange when an option is clicked", () => {
    let calledDim = "";
    let calledVal = "";
    render(
      <VariantSelector
        dimension={colorDimension}
        selectedValue={undefined}
        disabled={false}
        onChange={(dim, val) => {
          calledDim = dim;
          calledVal = val;
        }}
      />
    );
    fireEvent.click(screen.getByText("Blue"));
    expect(calledDim).toBe("Color");
    expect(calledVal).toBe("blue");
  });

  it("disables all buttons when disabled prop is true", () => {
    render(
      <VariantSelector
        dimension={colorDimension}
        selectedValue={undefined}
        disabled={true}
        onChange={() => {}}
      />
    );
    const buttons = screen.getAllByRole("button");
    buttons.forEach((btn) => expect(btn).toBeDisabled());
  });
});
