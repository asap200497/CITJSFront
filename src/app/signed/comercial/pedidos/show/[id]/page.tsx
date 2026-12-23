"use client";

import { Show, TextField } from "@refinedev/antd";
import { useShow } from "@refinedev/core";
import { Typography, Space } from "antd";

const { Title } = Typography;

interface IProdutos {
    preco: string;
    quantidade: number;
    produtos: {
        id: string;
        name: string;
    };
}

export default function BlogPostShow() {
    const { queryResult } = useShow({});
    const { data, isLoading } = queryResult;

    const record = data?.data;

    return (
        <Show isLoading={isLoading}>
            <Title level={5}>ID</Title>
            <TextField value={record?.id} />

            <Title level={5}>Número</Title>
            <TextField value={record?.numero} />

            <Title level={5}>Total</Title>
            <TextField value={`R$ ${parseFloat(record?.total || 0).toFixed(2)}`} />

            <Title level={5}>Produtos</Title>
            {record?.produtos?.map((item: IProdutos, index: number) => (
                <div key={index} style={{ marginBottom: 12 }}>
                    <Space direction="vertical">
                        <TextField value={`Produto: ${item.produtos.name}`} />
                        <TextField value={`Quantidade: ${item.quantidade}`} />
                        <TextField value={`Preço unitário: R$ ${parseFloat(item.preco).toFixed(2)}`} />
                        <TextField value={`Subtotal: R$ ${(item.quantidade * parseFloat(item.preco)).toFixed(2)}`} />
                    </Space>
                </div>
            ))}
        </Show>
    );
}
