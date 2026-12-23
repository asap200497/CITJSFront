// src/components/CustomLayoutWrapper.tsx
"use client";

import { ThemedLayoutV2 } from "@refinedev/antd";
import logoImg from '/public/VigatecLogo.png'
import Image from 'next/image'
import { getCookie } from "cookies-next";
import { useEffect, useState } from "react";
import { api } from "@/services/api";




function GetIgpm() {
  const [igpm, setIgpm] = useState<string>("");

  useEffect(() => {
    const fetchIgpm = async () => {
      try {
        const response = await api.get("/igpm");
        setIgpm(response.data?.acumulado_percentual || "");
      } catch (err) {
      }
    };
    fetchIgpm();
  }, []);

  return (
    <div style={{ fontWeight: 500, fontSize: 14, color: "#888" }}>
    </div>
  );
}

function UserDisplay() {
  const [name, setName] = useState<string>("");

  useEffect(() => {
    const authCookie = getCookie("auth");

    if (authCookie && typeof authCookie === "string") {
      try {
        const decoded = decodeURIComponent(authCookie); // Convert %22 -> "
        const parsed = JSON.parse(decoded);
        setName(parsed.name || "Usuário");
      } catch (err) {
        console.error("Invalid auth cookie", err);
      }
    }
  }, []);

  return (
    <div style={{ fontWeight: 600, fontSize: 18 }}>
      {name}
    </div>
  );
}



export const CustomHeader = () => {
  return (
    <div
      style={{
        padding: "0 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        height: "64px",
        background: "#fff",
        borderBottom: "1px solid #f0f0f0",
      }}
    >
      <span style={{ fontWeight: 600 }}>👋 Bien Venido a CIT JS</span>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <GetIgpm />
        <UserDisplay />
      </div>
    </div>
  );
};



export const CustomLayoutWrapper = ({ children }: { children: React.ReactNode }) => {
  return (


    <ThemedLayoutV2
      Title={() => (

        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Image alt="Tecnologia de Impressao"
            src={logoImg}
            width={135}
          />
        </div>
      )}
      Header={CustomHeader}
    >
      {children}
    </ThemedLayoutV2>
  );
};
