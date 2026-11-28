import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";

// Story mounts its own first page: with Story on at load there is no Real-or-mock modal. (Own file: a test that mounts App with Story on leaves lazy state behind.)
vi.mock("./StoryRoot.jsx", () => ({ default: () => <div data-testid="story-root-stub" /> }));
import App from "./App";

afterEach(() => { cleanup(); vi.restoreAllMocks(); sessionStorage.clear(); localStorage.clear(); });

describe("Story on at load", () => {
  it("shows no Real-or-mock modal", async () => {
    localStorage.setItem("spiffe.story.view", "story");
    globalThis.fetch = vi.fn(async (url) => ({
      ok: true, status: 200,
      json: async () => (url === "/api/info" ? { source: "mock", realAvailable: false, realHint: null, version: "0.1.0", config: { apps: [], missing: [], problems: [], ttlSeconds: 120 } } : url === "/api/mint" ? { tokens: [], audience: "a" } : {}),
    }));
    render(<App />);
    expect(await screen.findByTestId("mode-badge")).toHaveTextContent("mock");
    expect(screen.queryByTestId("mode-modal")).toBeNull();
  });
});
