import createClient from "openapi-fetch";
import type { paths } from "./generated/schema";

export const apiClient = createClient<paths>({ baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? "" });

apiClient.use({
  async onRequest({ request }) {
    if (process.env.NODE_ENV === "development") {
      request.headers.set("X-Dev-User", process.env.NEXT_PUBLIC_DEV_USER ?? "frontend-local");
    }
    return request;
  },
});
