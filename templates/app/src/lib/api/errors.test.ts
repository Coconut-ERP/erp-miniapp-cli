import { expect, test } from "bun:test";
import { ErpApiError } from "erp-sdk";
import { errorResponse } from "./errors";

test("keeps the ERP status for ordinary ERP errors", () => {
  expect(errorResponse(new ErpApiError(404, "gone")).status).toBe(404);
});

test("an ERP 401/403 is the app's own key, not the user's initData → 502", () => {
  expect(errorResponse(new ErpApiError(401, "bad key")).status).toBe(502);
  expect(errorResponse(new ErpApiError(403, "no access")).status).toBe(502);
});
