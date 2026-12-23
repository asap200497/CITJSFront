"use client";

import { Create, useForm, useSelect } from "@refinedev/antd";
import { Form, Input, Select, Button, Upload, Progress, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { api } from "@/services/api";
import { getCookieClient } from "@/lib/cookieClient";
import { useEffect, useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from 'next/navigation'
interface MaterialOption {
    id: string;
    produto: string;
    empresamaterial: {
        nomefantasia: string
    }
    // Add more fields if needed (e.g., unit, code, etc.)
}
interface CustoProducao {
    id: string;
    descricao: string;
}
export default function ProductCreate() {
    const router =  useRouter();
    const searchParams = useSearchParams();
    const ticket_id = searchParams.get("ticket");

    const { selectProps } = useSelect({
        resource: "categorybyticket",
        optionLabel: "name",
        optionValue: "id",
        filters: ticket_id
            ? [{
                field: "ticked_id",
                operator: "eq",
                value: ticket_id,
            }]
            : [],
    });

    const { formProps, form, saveButtonProps, redirect } = useForm({
        submitOnEnter: true,
        redirect: false,
        onMutationSuccess: () => {
            redirect("list", "products");
        },
        resource: "product"
    });

    const [progress, setProgress] = useState(0);
    const [uploading, setUploading] = useState(false);
    const abortControllerRef = useRef<AbortController | null>(null);

    const handleCancelUpload = () => {
        abortControllerRef.current?.abort();
        setUploading(false);
        setProgress(0);
        message.warning("Upload cancelado.");
    };

    const handleSubmit = async (values: any) => {
        const formData = new FormData();
        formData.append("category_id", values.category_id);

        formData.append("ticket_id", ticket_id || "");;
        formData.append("name", values.name);
        formData.append("description", values.description || "");
        (values.items || []).forEach((item: any, index: number) => {
            formData.append(`items[${index}][material_id]`, item.material_id);
            formData.append(`items[${index}][quantity]`, String(item.quantity));
        });
        (values.files || []).forEach((file: any) => {
            formData.append("files", file.originFileObj);
        });

        try {
            const token = await getCookieClient();
            const controller = new AbortController();
            abortControllerRef.current = controller;
            setUploading(true);

            await api.post("/product", formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                signal: controller.signal,
                onUploadProgress: (event) => {
                    const percent = Math.round((event.loaded * 100) / (event.total || 1));
                    setProgress(percent);
                },
            });

            message.success("Upload concluído com sucesso!");
//            redirect("list", "products");
            router.push("/signed/ticketrevisor/tomado")
        } catch (error: any) {
            if (error.name === "CanceledError" || error.code === "ERR_CANCELED") {
                message.warning("Upload cancelado.");
            } else {
                message.error("Falha no upload.");
                console.error(error);
            }
        } finally {
            setUploading(false);
        }
    };

    const [custoOptions, setCustoOptions] = useState<CustoProducao[]>([]);

    useEffect(() => {
        const fetchCustoOptions = async () => {
            const token = await getCookieClient();
            const res = await api.get<{ data: CustoProducao[] }>("/custosprod", {
                headers: { Authorization: `Bearer ${token}` },
            });
            setCustoOptions(res.data.data);

            // Set default if not selected
            if (!form.getFieldValue("custos_id") && res.data.data.length > 0) {
                form.setFieldValue("custos_id", res.data.data[0].id);
            }
        };

        fetchCustoOptions();
    }, [form]);

    const [materialOptions, setMaterialOptions] = useState([]);
    const [custoProducaoId, setCustoProducaoId] = useState<string>();

        const { selectProps: custoProducaoSelectProps } = useSelect<CustoProducao>({
            resource: "custosprod",
            optionLabel: "descricao",
            optionValue: "id",

        });
        useEffect(() => {
            if (
                custoProducaoSelectProps.options &&
                custoProducaoSelectProps.options.length > 0 &&
                !form.getFieldValue("custos_id")
            ) {
                form.setFieldValue("custos_id", custoProducaoSelectProps.options[0].value);
            }
        }, [custoProducaoSelectProps.options, form]);

        const fetchMaterialOptions = async (search: string = "") => {
            const token = await getCookieClient();
            const filters: any[] = [];

            if (search) {
                filters.push({
                    field: "produto",
                    operator: "contains",
                    value: search,
                });
            }
            const selectedCustoId = form.getFieldValue("custos_id"); // ✅ read from form
            if (selectedCustoId) {
                filters.push({
                    field: "custos_id",
                    operator: "eq",
                    value: selectedCustoId,
                });
            }

            const queryString = filters
                .map((f, i) => `filters[${i}][field]=${f.field}&filters[${i}][operator]=${f.operator}&filters[${i}][value]=${encodeURIComponent(f.value)}`)
                .join("&");

            const res = await api.get(`/materiais?page=1&pageSize=10&${queryString}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setMaterialOptions(
                res.data.data.map((mat: MaterialOption) => ({
                    label: mat.produto + " | " + mat.empresamaterial.nomefantasia,
                    value: mat.id,
                }))
            );
        };

    return (
        <Create saveButtonProps={{ ...saveButtonProps, disabled: uploading }}>
            <Form {...formProps} form={form} layout="vertical" onFinish={handleSubmit}>
                <Form.Item label="Categoria" name="category_id" rules={[{ required: true }]}>
                    <Select {...selectProps} placeholder="Selecione a categoria" />
                </Form.Item>

                <Form.Item label="Nome" name="name">
                    <Input />
                </Form.Item>
                <Form.Item label="Descricao" name="description">
                  <Input.TextArea rows={4} placeholder="Digite aqui..." />
                </Form.Item>
                    <Form.Item label="Filtrar por Custo de Produção" required>
                        <div style={{ display: "flex", gap: "0.5rem" }}>
                            {custoOptions.map((option) => {
                                const isSelected = form.getFieldValue("custos_id") === option.id;
                                return (
                                    <Button
                                        key={option.id}
                                        type={isSelected ? "primary" : "default"}
                                        onClick={() => {
                                            form.setFieldValue("custos_id", option.id);
                                            setMaterialOptions([]); // clear search results
                                        }}
                                    >
                                        {option.descricao}
                                    </Button>
                                );
                            })}
                        </div>
                    </Form.Item>
                    <Form.List name="items">
                    {(fields, { add, remove }) => (
                        <>
                            <Form.Item>
                                <Button type="dashed" onClick={() => add()} block>
                                    + Adicionar Material
                                </Button>
                            </Form.Item>

                            {[...fields].reverse().map(({ key, name, ...restField }) => (
                                <div key={key} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                                    <Form.Item
                                        {...restField}
                                        name={[name, "material_id"]}
                                        rules={[{ required: true, message: "Selecione o material" }]}
                                        style={{ flex: 2 }}
                                    >
                                        <Select
                                            placeholder="Buscar material"
                                            showSearch
                                            filterOption={false}
                                            onSearch={(value) => {
                                                // Call your own search API or useSelect with debounce
                                                fetchMaterialOptions(value);
                                            }}
                                            options={materialOptions}
                                        />
                                    </Form.Item>
                                    <Form.Item
                                        {...restField}
                                        name={[name, "quantity"]}
                                        rules={[{ required: true, message: "Informe a quantidade" }]}
                                        style={{ flex: 1 }}
                                    >
                                        <Input type="number" placeholder="Quantidade" />
                                    </Form.Item>
                                    <Button danger onClick={() => remove(name)}>Remover</Button>
                                </div>
                            ))}
                        </>
                    )}
                </Form.List>

                <Form.Item
                    label="Upload de Arquivos"
                    name="files"
                    valuePropName="fileList"
                    getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
                >
                    <Upload multiple beforeUpload={() => false}>
                        <Button icon={<UploadOutlined />}>Selecionar Arquivos</Button>
                    </Upload>
                </Form.Item>

                {uploading && <Progress percent={progress} />}

                {uploading && (
                    <Form.Item>
                        <Button danger onClick={handleCancelUpload}>
                            Cancelar Upload
                        </Button>
                    </Form.Item>
                )}


            </Form>
        </Create>
    );
}
