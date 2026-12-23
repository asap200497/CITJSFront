"use client";

import React, { createContext, useState, useContext, ReactNode } from "react";

type GlobalState = {
  value: string;
  setValue: (v: string) => void;
};

const GlobalStateContext = createContext<GlobalState | undefined>(undefined);

export default function GlobalStateProvider({
  children,
  initialValue,
}: {
  children: ReactNode;
  initialValue: string;
}) {
  const [value, setValue] = useState(initialValue);

  return (
    <GlobalStateContext.Provider value={{ value, setValue }}>
      {children}
    </GlobalStateContext.Provider>
  );
}

export const useGlobalState = () => {
  const context = useContext(GlobalStateContext);
  if (!context) {
    throw new Error("useGlobalState must be used within GlobalStateProvider");
  }
  return context;
};
