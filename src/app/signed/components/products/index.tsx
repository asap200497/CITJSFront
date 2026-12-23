"use client"
import { use } from 'react'
import styles from './styles.module.scss'
import { RefreshCcw } from 'lucide-react'
import { ProductProps } from '@/lib/product.type'
import { OrderContext } from "@/providers/order"
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'

 

interface Props {
    products: ProductProps[]
}

export function Produtos( { products }  : Props) {
    const { isOpen, onRequestOpen } = use(OrderContext)
    const router = useRouter();
    async function handleDetailOrder(order_id:string) {
        await onRequestOpen(order_id);
    }
    function handleRefresh() {
        router.refresh();
        toast.success("Atualizados com sucesso")
    }

    return(
        <>
        {/* <main className= { styles.container }> */}
            <section className={styles.containerHeader}>
                <h1>Ultimos Pedidos</h1>
                <button onClick={handleRefresh}>
                    <RefreshCcw size={24} color="#3fffa3" />
                </button>
            </section>

            <section className={styles.listOrders}>
                {products.length === 0 && (
                    <span> Nenhum pedido aberto </span>
                )}
            </section>

            <section className={styles.listOrders}>
               <section className={styles.listOrders}>
                {products.map( produto => (
                    <button key={produto.id} className={styles.orderItem} onClick={() => handleDetailOrder(produto.id)}>
                    <div  className={styles.tag}></div>
                    <span> Mesa {produto.table}</span>
                    </button>
                ))}


            </section>


            </section>

         
        {/* </main> */}
        </>
    )
}