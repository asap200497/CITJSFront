// components/CustomMenu.tsx
"use client";

import { Menu } from "antd";
import { useMenu } from "@refinedev/core";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { MenuProps } from "antd";

export const CustomMenu: React.FC = () => {
  const { menuItems, selectedKey } = useMenu();
  const router = useRouter();

  const [openKeys, setOpenKeys] = useState<string[]>([]); // default = collapsed

  const onOpenChange: MenuProps["onOpenChange"] = (keys) => {
    setOpenKeys(keys);
  };

  const onClick: MenuProps["onClick"] = ({ key }) => {
    const item = menuItems.find((i) => i.key === key);
    if (item) router.push(item.route || "/");
  };

  return (
    <Menu
      mode="inline"
      selectedKeys={[selectedKey]}
      openKeys={openKeys}
      onOpenChange={onOpenChange}
      onClick={onClick}
      items={menuItems}
    />
  );
};
