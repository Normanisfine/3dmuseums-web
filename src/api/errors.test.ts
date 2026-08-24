import { describe, expect, it } from "vitest";
import { ApiError, throwApiError } from "./errors";

describe("throwApiError", () => {
  it("preserves the standard API error contract", () => {
    const body = { error: { code: "VALIDATION_ERROR", message: "Check the submitted values.", details: { name: ["Required"] }, request_id: "00000000-0000-0000-0000-000000000001" } };
    expect(() => throwApiError(body, new Response(null, { status: 400 }))).toThrowError(ApiError);
    try { throwApiError(body, new Response(null, { status: 400 })); } catch (error) { expect(error).toMatchObject({ code: "VALIDATION_ERROR", status: 400, message: "Check the submitted values." }); }
  });
});
