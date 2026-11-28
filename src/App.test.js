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

test("uses concise section headings without decorative filler", () => {
  render(<App />);

  ["Experience", "Selected Work", "Tools / Tech", "Achievements", "Contact"].forEach((heading) => {
    expect(screen.getByRole("heading", { name: heading })).toBeInTheDocument();
  });

  [
    /the internet is a creative place/i,
    /the plot so far/i,
    /real products, real people/i,
    /things I reach for/i,
    /receipts & little wins/i,
    /the last hello/i,
    /say hi at/i,
  ].forEach((copy) => {
    expect(screen.queryByText(copy)).not.toBeInTheDocument();
  });
});

test("attaches the supplied live demos to the correct projects", () => {
  render(<App />);

  const trendflow = screen.getByRole("heading", { name: "Trendflow AI" }).closest("article");
  const eOffice = screen.getByRole("heading", { name: "E-Office Workflow System" }).closest("article");

  expect(trendflow.querySelector('a[href="https://trendflow-ai-alpha.vercel.app/"]')).toHaveTextContent(/live demo/i);
  expect(eOffice.querySelector('a[href="https://e-office-vert.vercel.app/login"]')).toHaveTextContent(/live demo/i);
});
