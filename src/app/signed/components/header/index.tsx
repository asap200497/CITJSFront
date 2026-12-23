"use client"
import Link from 'next/link'
import styles from './styles.module.scss'
import Image from 'next/image'
import { LogOutIcon } from 'lucide-react'
import { deleteCookie } from 'cookies-next'
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'

export function Header() {

    const router = useRouter();

    async function handleLogout() {
        deleteCookie("session", { path: "/" });
        toast.success("Logout com suceso");
        router.replace("/");


    }
    return (
        <header className={styles.headerContainer}>
            <div className={styles.headerContent}>

                <nav>
                    <form action={handleLogout}>
                        <button type="submit">
                            <LogOutIcon size={24} color="#800" />
                        </button>
                    </form>
                </nav>
            </div>

        </header>
    )

}