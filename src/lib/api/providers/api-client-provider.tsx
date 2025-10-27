"use client";

import React from "react";
import { ReactQueryProvider } from "./react-query-provider";
import { SessionProvider } from "@/components/providers/session-provider";
import Header from "@/components/layouts/Header";
import { Toaster } from "@/components/ui/sonner";
import Footer from "@/components/layouts/Footer";
import type { State } from "wagmi";

interface ApiClientProviderProps {
  children: React.ReactNode;
  initialState?: State;
}

const ApiClientProvider = ({
  children,
  initialState,
}: ApiClientProviderProps) => {
  return (
    <ReactQueryProvider initialState={initialState}>
      {/* <SessionProvider> */}
      <>
        <Header />
        {children}
        <Toaster richColors />
        <Footer />
      </>
      {/* <APISetup /> */}
      {/* </SessionProvider> */}
    </ReactQueryProvider>
  );
};

export default ApiClientProvider;
