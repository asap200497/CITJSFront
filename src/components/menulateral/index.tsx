"use client"
import Link from 'next/link'
import React, { useState } from 'react';
import styles from './styles.module.scss'
import Image from 'next/image'

import { LogOutIcon } from 'lucide-react'
import { deleteCookie } from 'cookies-next'
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'
import { api } from  '@/services/api'
import { MenuAcesso } from "@/lib/menuacesso.type"
import { getCookieServer} from "@/lib/cookieServer"
import { useEffect, ReactNode } from "react"
import { usePathname } from "next/navigation";
import { getCookieClient } from '@/lib/cookieClient'

interface ProMenu {
    children2: ReactNode;
    menu: MenuAcesso[]
}
type MenuProvider = {
    children2: ReactNode;
}


  interface linemenu {
    texto: string,
    link: string,
    submenu: {
      texto: string,
      link: string
    }[]
  }



export function MenuLateral() {


const [configmenu, setConfigmenu] = useState<linemenu[]>([]);

useEffect(() => {
  async function fetchMenu() {
    try {
        const token = await getCookieClient();
        const response =  await api.get("/menuacesso", {
             headers: {
                 Authorization : `Bearer ${token}`
             }
        });      setConfigmenu(response.data);
    } catch (error) {
      console.error("Failed to fetch menu", error);
    }
  }

  fetchMenu();
}, []);

  const router = useRouter();




const pathname = usePathname(); // get current full path

const handleClick = (cont: number, menu: string, redirect: string) => {
  if (!cont) {
    const normalized = redirect.startsWith("/") ? redirect : `/${redirect}`;
    if (pathname !== normalized) {
      router.push(normalized);
    }
  } else {
    toggleMenu(menu);
  }
};
    const [expandedMenu, setExpandedMenu] = useState<string | null>('Administration');

    const toggleMenu = (menu: string) => {
     setExpandedMenu(expandedMenu === menu ? null : menu);
    };

  return (
    <aside className="w-64 bg-gray-100 border-r border-gray-300 flex-shrink-0 p-4 overflow-y-auto">
      <div className="mb-6">
        <nav className="space-y-2">
          {configmenu.map((menu: MenuAcesso, index) => (
            <div key={index}>
              <button
                className={styles.buttonmenu}
                onClick={() => handleClick(menu.submenu.length, menu.texto, menu.link)}
              >
                {menu.texto}
              </button>

              {expandedMenu === menu.texto &&
                menu.submenu.map((submenu, index) => (
                  <div key={index}>
                    <button className={styles.buttonsubmenu} onClick={() => handleClick(0, submenu.texto, submenu.link)}> {submenu.texto} </button>
                    <br />
                  </div>
                ))}
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );     
}