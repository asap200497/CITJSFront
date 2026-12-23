"use client"
import { use } from 'react'
import styles from './page.module.scss'
import { Delete, Download, RefreshCcw } from 'lucide-react'
import { ProductProps } from '@/lib/product.type'
import { ModalOrder } from '@/app/signed/components/modal'
import { OrderContext } from "@/providers/order"
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'
import { api } from  '@/services/api'
import { getCookieClient} from "@/lib/cookieClient"
import { DeleteButton } from '@refinedev/antd'

 

interface Props {
    produtos: ProductProps[]
}

export function Produtos( { produtos }  : Props) {
    const { isOpen, onRequestOpen } = use(OrderContext)
    const router = useRouter();
    async function handleDetailOrder(order_id:string) {
        await onRequestOpen(order_id);
    }
    function handleRefresh() {
        router.refresh();
        toast.success("Atualizados com sucesso")
    }

    async function handleApagar(id:string) {
           const token = await getCookieClient();
           const response =  await api.delete("/product/" + id, {
                headers: {
                    Authorization : `Bearer ${token}`
                }
           });
        router.refresh();
    }
    async function handleBaixar(id:string) {
           const token = await getCookieClient();
           const response =  await api.get("/product/" + id, {
                headers: {
                    Authorization : `Bearer ${token}`
                }
           });
           const x  = response.data as ProductProps;
         const fileUrl = x.banner;

               if (fileUrl) {
            const link = document.createElement("a");
            link.href = fileUrl;
            link.download = ""; // optional: you can provide a filename here
            link.target = "_blank"; // optional: open in new tab if you want
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } else {
            console.warn("No file URL found.");
        }
    }
    return(
        <>
            <section className={styles.containerHeader}>
                <h1>Ultimos Produtos</h1>
                <button onClick={handleRefresh}>
                    <RefreshCcw size={24} color="#3fffa3" />
                </button>
            </section>

            <section className={styles.listOrders}>
                {produtos.length === 0 && (
                    <span> Nenhum Produto aberto </span>
                )}
            </section>
            <div className={styles.containerCenter2}>
                <section className={styles.login}>
                <table>
                <th>Produto</th><th>Arquivo</th><th>acao1</th><th>acao2</th><tr />

                {produtos.map(  produto => (
                    <>           
                            <td>
                                 <span>{produto.name}</span>
                            </td>                            <td>
                                 <span>{produto.originalbanner}</span>
                            </td>
                            <td>
                            <section className={styles.containerHeader}>
                                <button onClick={ () => handleBaixar(produto.id)}>
                                    <Download size={24} color="#3fffa3" />
                                    <br />Baixar
                                </button>
                            </section>
                            </td>
                            <td>
                            <section className={styles.containerHeader}>
                                <button onClick={ () => handleApagar(produto.id)}>
                                    <Delete size={24} color="#3fffa3" />
                                    <br />Apagar
                                </button>
                            </section>
                            </td>

                            <tr></tr>


                    </>
                ))}
                    </table>
          
            </section>
              </div>|
        

        </>
    )
}