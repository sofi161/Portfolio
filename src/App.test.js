import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

test("renders the hero and primary navigation", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/machinery behind it/i);
  expect(screen.getByRole("navigation", { name: /primary navigation/i })).toBeInTheDocument();
  expect(screen.getAllByRole("button", { name: /download resume/i }).length).toBeGreaterThan(0);
});

test("resume download asks for confirmation and cancel closes it", () => {
  render(<App />);
  fireEvent.click(screen.getAllByRole("button", { name: /download resume/i })[0]);

  expect(screen.getByRole("dialog", { name: /are you sure you want to download my resume/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /yes, download/i })).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: /^cancel\.$/i }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

test("experience no longer includes removed consulting work", () => {
  render(<App />);
  expect(screen.queryByText(/saksham global consulting/i)).not.toBeInTheDocument();
});
