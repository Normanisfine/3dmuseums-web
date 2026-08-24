"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { OrganizationProvider } from "@/features/organizations/organization-context";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () => new QueryClient({
      defaultOptions: {
        queries: { retry: 1, staleTime: 30_000, refetchOnWindowFocus: false },
      },
    }),
  );

  return <QueryClientProvider client={queryClient}><OrganizationProvider>{children}</OrganizationProvider></QueryClientProvider>;
}
