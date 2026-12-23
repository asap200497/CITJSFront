import type { Metadata } from "next";
//import { Geist, Geist_Mono } from "next/font/google";
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.scss";

import { Toaster } from 'react-hot-toast'



export const metadata: Metadata = {
  title: "CIT JS",
  description: "Vigatec Chile",
};

export default function RootLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="en">
      <body className={`${GeistSans} ${GeistMono}`}>
        {<Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              backgroundColor: "#f1f1f1",
              color: "#131313",
              borderColor: "rgba((255,255,255,0.5)"
            }
          }}
        />
        }

        {children}

      </body>
    </html>
  );
}