// src/app/providers.tsx
"use client";

import { Refine } from "@refinedev/core";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";
import routerProvider from "@refinedev/nextjs-router";
import { dataProvider } from "@/providers/data-provider";

import { Toaster } from "react-hot-toast";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <RefineKbarProvider>
        <Refine
          routerProvider={routerProvider}
          dataProvider={dataProvider}

        >
          <RefineKbar />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                backgroundColor: "#f1f1f1",
                color: "#131313",
                borderColor: "rgba(255,255,255,0.5)",
              },
            }}
          />
          {children}
        </Refine>
      </RefineKbarProvider>
    </QueryClientProvider>
  );
}
