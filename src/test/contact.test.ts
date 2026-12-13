import { describe, expect, it } from "vitest";

import { createContactMailto } from "@/lib/contact";

describe("createContactMailto", () => {
  it("addresses Belinda and includes the topic, sender name, email and message", () => {
    const url = new URL(
      createContactMailto({
        name: "Taylor Reed",
        email: "taylor@example.com",
        topic: "Cloud security role",
        message: "I would like to discuss the position.",
      }),
    );

    expect(url.protocol).toBe("mailto:");
    expect(url.pathname).toBe("belindahtom@gmail.com");
    expect(url.searchParams.get("subject")).toBe("Cloud security role — Taylor Reed");
    expect(url.searchParams.get("body")).toBe(
      "I would like to discuss the position.\n\nName: Taylor Reed\nEmail: taylor@example.com",
    );
  });
});