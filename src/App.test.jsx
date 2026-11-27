import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { MemoryRouter } from "react-router";
import App from "./App.jsx";

test("shows the Book Catalog heading", () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  expect(
    screen.getByRole("heading", { name: "Book Catalog" })
  ).toBeInTheDocument();
});

test("renders the main landmark", () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole("main")).toBeInTheDocument();
});
test("shows the Page Not Found screen for an unknown route", () => {
  render(
    <MemoryRouter initialEntries={["/invalid-page"]}>
      <App />
    </MemoryRouter>
  );

  expect(
    screen.getByRole("heading", { name: "Page Not Found" })
  ).toBeInTheDocument();
});