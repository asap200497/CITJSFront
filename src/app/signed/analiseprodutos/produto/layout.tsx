import { Header } from "@/components/header";
import { ThemedLayoutV2 } from "@refinedev/antd";
import { Title } from "@/components/Title";
import React from "react";

export default async function Layout({ children }: React.PropsWithChildren) {
  return (
    <ThemedLayoutV2 Header={Header} Title={Title}>
      {children}
    </ThemedLayoutV2>
  );
}