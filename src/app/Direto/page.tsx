
import styles from './page.module.scss'
import Image from 'next/image'
import Link from 'next/link'
import { api } from '@/services/api'
import { MateriaisProps } from "@/lib/materiais.type"
import { OrderProps } from '@/lib/order.type'
import { getCookieServer } from "@/lib/cookieServer"
import { useEffect, useState } from 'react';



async function getMateriais(): Promise<MateriaisProps[] | []> {

  try {
    const token = await getCookieServer();
    const response = await api.get("/materiais", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  } catch (err) {
    console.log(err);
    return [];
  }

}

export default async function Page() {


  return (
    <>
      <div className={styles.containerCenter}>
        <section className={styles.login}>
          <h1> Lista de Produtos</h1>
          <form>
          </form>
        </section>
      </div>
    </>
  )
}