import { describe, expect, it } from "vitest";
import { contactSchema, feedbackSchema, HONEYPOT, parseForm, subscriptionSchema } from "./forms";

const fd = (entries: [string, string][]) => {
  const f = new FormData();
  for (const [k, v] of entries) f.append(k, v);
  return f;
};

describe("forms", () => {
  it("accepts a valid contact message and normalises the email", () => {
    const r = parseForm(contactSchema, fd([["name", " Ada "], ["email", " Ada@Example.COM "], ["topic", "media"], ["message", "Hello, a question about the annual report."]]));
    expect(r.ok && r.data).toEqual({ name: "Ada", email: "ada@example.com", topic: "media", message: "Hello, a question about the annual report." });
  });

  it("returns field errors and the submitted values", () => {
    const r = parseForm(contactSchema, fd([["name", ""], ["email", "not-an-email"], ["topic", "other"], ["message", "short"]]));
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(Object.keys(r.errors).sort()).toEqual(["email", "message", "name", "topic"]);
      expect(r.values.email).toBe("not-an-email");
    }
  });

  it("treats an empty optional email as absent", () => {
    const r = parseForm(feedbackSchema, fd([["message", "The holidays page is useful."], ["email", ""]]));
    expect(r.ok && r.data.email).toBeNull();
  });

  it("flags the honeypot without failing validation", () => {
    const r = parseForm(feedbackSchema, fd([["message", "The holidays page is useful."], ["email", ""], [HONEYPOT, "http://spam.example"]]));
    expect(r.ok && r.spam).toBe(true);
  });

  it("reads multiple topics and allows none, which unsubscribes", () => {
    const some = parseForm(subscriptionSchema, fd([["email", "a@b.example"], ["topics", "capital-markets"], ["topics", "institute"]]), ["topics"]);
    expect(some.ok && some.data.topics).toEqual(["capital-markets", "institute"]);
    const none = parseForm(subscriptionSchema, fd([["email", "a@b.example"]]), ["topics"]);
    expect(none.ok && none.data.topics).toEqual([]);
    const bad = parseForm(subscriptionSchema, fd([["email", "a@b.example"], ["topics", "lottery"]]), ["topics"]);
    expect(bad.ok).toBe(false);
  });
});
