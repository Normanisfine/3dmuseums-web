import type { components } from "./generated/schema";

type ErrorBody = components["schemas"]["Error"];

export class ApiError extends Error {
  constructor(message: string, public readonly code: string, public readonly status: number, public readonly details: unknown) {
    super(message);
    this.name = "ApiError";
  }
}

export function throwApiError(error: unknown, response: Response): never {
  const body = error as Partial<ErrorBody> | undefined;
  const detail = body?.error;
  throw new ApiError(detail?.message ?? "The request could not be completed.", detail?.code ?? "REQUEST_FAILED", response.status, detail?.details);
}
