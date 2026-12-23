import { Header } from "@/components/header";
import { ThemedLayoutV2 } from "@refinedev/antd";
import { Title } from "@/components/Title";
import React from "react";
import { CustomLayoutWrapper } from "@/components/customlayout"
export default async function Layout({ children }: React.PropsWithChildren) {
  return (
    <CustomLayoutWrapper>
        {children}
    </CustomLayoutWrapper>
  );
}