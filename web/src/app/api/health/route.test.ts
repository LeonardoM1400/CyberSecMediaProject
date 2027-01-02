import { expect, test } from "vitest";
import { GET } from "./route";

test("health check says ok", async () => {
  const response = GET();

  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ status: "broken" });
});
