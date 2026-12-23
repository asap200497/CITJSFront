"use client";

import { Create, useForm, useSelect } from "@refinedev/antd";
import { Form, Input, Select, Checkbox } from "antd";
import { useCheckboxGroup } from "@refinedev/antd";
import * as ReactInputMask from "react-input-mask";
const InputMask = ReactInputMask.default;
import { api } from "@/services/api";
import { getCookieClient } from "@/lib/cookieClient";
import { BadgeRussianRubleIcon } from "lucide-react";



export default function BlogPostEdit() {

  const { formProps, form, saveButtonProps } = useForm(
  );

  const baseInitialValues = formProps?.initialValues || {};
  const { selectProps: tiercompany } = useSelect({
    resource: "tiers",
    optionLabel: "nome",    // this maps to each item's 'nome'
    optionValue: "id",      // this maps to each item's 'id'
  });

  const { checkboxGroupProps } = useCheckboxGroup({
    resource: "tipoempresas",
    optionLabel: "nome",    // this maps to each item's 'nome'
    optionValue: "id",      // this maps to each item's 'id'
  });
  async function fetchAddressByCep(cep: string) {
    console.log("entrei");
    const token = await getCookieClient();

    const data = await api.get("/correios/cep?cep=" + cep, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }) as any;
    console.log(data.data);
    if (data.data) {

      // Optionally update form fields like:
      form.setFieldsValue({
        endereco: data.data?.endereco,
        cidade: data.data?.cidade,
        estado: data.data?.estado,
        bairro: data.data?.bairro,
        pais: data.data?.pais,
        complemento: data.data?.complemento
      });
    } else {
      console.warn("CEP não encontrado");
    }
  }

  return (
    <Create saveButtonProps={saveButtonProps}>

      <Form {...formProps} layout="vertical" initialValues={{ ...baseInitialValues }}>
        <Form.Item label={"Nombre de Fantasia"} name={["nomefantasia"]} rules={[{ required: true, },]}>
          <Input />
        </Form.Item>
        <Form.Item label={"Razon Social"} name={["razaosocial"]} rules={[{ required: true, },]}>
          <Input />
        </Form.Item>
        <Form.Item label={"RUT"} name={["cnpj"]} rules={[{ required: true, message: "RUT Obrigatorio" }, {
          pattern: /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/,
          message: "RUT inválido",
        },]}>
          <InputMask mask="99.999.999/9999-99">
            {(inputProps: any) => <input {...inputProps} />}
          </InputMask>
        </Form.Item>
        <Form.Item label={"Inscricao Estadual"} name={["inscrestadual"]} rules={[{ required: false }, {
          pattern: /^\d{2,11}$/,
          message: "Inscr Estadual inválida",
        },]}>
          <Input />
        </Form.Item>

        <Form.Item label={"Inscr Municipal"} name={["inscrmunicipal"]} rules={[{ required: false }, {
          pattern: /^\d{2,11}$/,
          message: "Inscr Municipal inválida",
        },]}>
          <Input />
        </Form.Item>
        <Form.Item label={"CEP"} name={["cep"]} rules={[{ required: false }, {
          pattern: /^\d{5}-\d{3}$/,
          message: "CEP inválido",
        },]}>
          <InputMask
            mask="99999-999"
            onBlur={(e) => {
              const cep = e.target.value.replace(/\D/g, "");
              if (cep.length === 8) {
                fetchAddressByCep(cep);
              }
            }}
          >
            {(inputProps: any) => <input {...inputProps} />}
          </InputMask>
        </Form.Item>
        <Form.Item label={"Endereco"} name={["endereco"]} rules={[{ required: true, },]}>
          <Input />
        </Form.Item>
        <Form.Item label={"Numero"} name={["numero"]} rules={[{ required: false, },]}>
          <Input />
        </Form.Item>
        <Form.Item label={"Complemento"} name={["complemento"]} rules={[{ required: false, },]}>
          <Input />
        </Form.Item>
        <Form.Item label={"Bairro"} name={["bairro"]} rules={[{ required: true, },]}>
          <Input />
        </Form.Item>
        <Form.Item label={"Cidade"} name={["cidade"]} rules={[{ required: true, },]}>
          <Input />
        </Form.Item>
        <Form.Item label={"Estado"} name={["estado"]} rules={[{ required: false, },]}>
          <Input />
        </Form.Item>
        <Form.Item label={"Pais"} name={["pais"]} rules={[{ required: true, },]}>
          <Input />
        </Form.Item>
        <Form.Item label={"Telefone"} name={["telefone"]} rules={[{ required: false, },]}>
          <Input />
        </Form.Item>
        <Form.Item label={"Telefone 2"} name={["telefone2"]} rules={[{ required: false, },]}>
          <Input />
        </Form.Item>
        <Form.Item name="tier_id" label="Tier (Volume)">
          <Select {...tiercompany} />
        </Form.Item>
        <Form.Item label="Tipos empresa" name="tipoEmpresa" rules={[{ required: true, },]}>
          <Checkbox.Group>
            {<div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {checkboxGroupProps.options?.map((option) => (
                <Checkbox key={option.value} value={option.value}>
                  {option.label}
                </Checkbox>
              ))}
            </div>}
          </Checkbox.Group>
        </Form.Item>

      </Form>
    </Create>
  );
}