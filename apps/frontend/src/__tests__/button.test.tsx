import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { Button } from "@/components/ui/button";

describe("Button", () => {
  it("debe renderizar con texto", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole("button", { name: "Click me" })).toBeInTheDocument();
  });

  it("debe renderizar en estado loading", () => {
    render(<Button loading>Cargando</Button>);
    const button = screen.getByRole("button");

    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(screen.getByText("Cargando")).toBeInTheDocument();
  });

  it("debe llamar onClick al hacer clic", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click</Button>);

    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("debe estar deshabilitado cuando disabled es true", () => {
    render(<Button disabled>No click</Button>);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("debe aplicar variante outline correctamente", () => {
    render(<Button variant="outline">Outline</Button>);
    const button = screen.getByRole("button");
    expect(button.className).toContain("border-input");
  });
});
