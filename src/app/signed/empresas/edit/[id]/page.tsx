"use client";
import { ITipoEmpresa } from "../../../../../interfaces"

import { Edit, useForm } from "@refinedev/antd";
import { Form, Input, Checkbox, Select, Button } from "antd";
import { useCheckboxGroup } from "@refinedev/antd";
import { useQuery } from "@tanstack/react-query";
import * as ReactInputMask from "react-input-mask";
const InputMask = ReactInputMask.default;
import { useSelect } from "@refinedev/antd"; // from Refine
import { api } from '@/services/api'
import { getCookieClient } from "@/lib/cookieClient"
import { Switch } from "antd/lib";


interface ICHKOptions {
  label: string,
  value: string
}



export default function BlogPostEdit() {

  const { formProps, saveButtonProps } = useForm(
  );

  const baseInitialValues = formProps?.initialValues || {};

  const { checkboxGroupProps } = useCheckboxGroup({
    resource: "tipoempresas",
    optionLabel: "nome",    // this maps to each item's 'nome'
    optionValue: "id",      // this maps to each item's 'id'
  });
  const { selectProps: tiercompany } = useSelect({
    resource: "tiers",
    optionLabel: "nome",    // this maps to each item's 'nome'
    optionValue: "id",      // this maps to each item's 'id'
  });


  const selectedTiposIds = formProps?.initialValues?.tipoEmpresa.map((g: ITipoEmpresa) => g.tipo.id);
  const selectedUsuariosIds =
    formProps?.initialValues?.usuariosEmpresa?.map((g: any) => g.usuario.id) || [];
  return (
    <Edit saveButtonProps={saveButtonProps}>

      <Form {...formProps} layout="vertical" initialValues={{ ...baseInitialValues, tipoEmpresa: selectedTiposIds, usuariosEmpresa: selectedUsuariosIds }}>
        <Form.Item label={"Nome Fantasia"} name={["nomefantasia"]} rules={[{ required: true, },]}>
          <Input />
        </Form.Item>
        <Form.Item label={"Razao Social"} name={["razaosocial"]} rules={[{ required: true, },]}>
          <Input />
        </Form.Item>
        <Form.Item label={"Habilitada"} name={["habilitada"]} rules={[{ required: true, },]}>
          <Switch />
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
          <InputMask mask="99999-999">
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
        <Form.Item label={"Cidade"} name={["cidade"]} rules={[{ required: true, },]}>
          <Input />
        </Form.Item>
        <Form.Item label={"Bairro"} name={["bairro"]} rules={[{ required: true, },]}>
          <Input />
        </Form.Item>
        <Form.Item label={"Estado"} name={["estado"]} rules={[{ required: false, },]}>
          <Input />
        </Form.Item>
        <Form.Item label={"Telefone"} name={["telefone"]} rules={[{ required: false, },]}>
          <Input />
        </Form.Item>
        <Form.Item label={"Telefone 2"} name={["telefone2"]} rules={[{ required: false, },]}>
          <Input />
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
        <Form.Item name="tier_id" label="Tier (Volume)">
          <Select {...tiercompany} />
        </Form.Item>
        <Form.Item label="Pessoas" name="usuariosEmpresa">
          <Checkbox.Group>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {formProps.initialValues?.usuariosEmpresa?.map((u: any) => (
                <Checkbox key={u.usuario.id} value={u.usuario.id}>
                  {u.usuario.name}
                </Checkbox>
              ))}
            </div>
          </Checkbox.Group>
        </Form.Item>


      </Form>
    </Edit>
  );
}