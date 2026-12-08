import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "./Home";

test("Home page displays its heading and mission", () => {
  render(<Home />);
  expect(screen.getByText("Home Page")).toBeTruthy();
  expect(screen.getByText("Mission:")).toBeTruthy();
});
