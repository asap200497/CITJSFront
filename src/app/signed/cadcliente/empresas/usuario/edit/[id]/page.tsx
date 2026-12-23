"use client";

import { Edit, useForm, useSelect } from "@refinedev/antd";
import { Form, Input, Checkbox } from "antd";
import { useCheckboxGroup } from "@refinedev/antd";
import * as ReactInputMask from "react-input-mask";
const InputMask = ReactInputMask.default;

interface IGrupos {
  grupo: {
    id: string,
    nome: string

  }

}

interface ICHKOptions {
  label: string,
  value: string
}

const checkboxOptions = [
  { label: "Option A", value: "a" },
  { label: "Option B", value: "b" },
  { label: "Option C", value: "c" },
];

export default function BlogPostEdit() {

  const { formProps, saveButtonProps, queryResult } = useForm(
  );

  const baseInitialValues = formProps?.initialValues || {};

  const { checkboxGroupProps } = useCheckboxGroup({
    resource: "gruposusuario",
    optionLabel: "nome",    // this maps to each item's 'nome'
    optionValue: "id",      // this maps to each item's 'id'
  });


  const selectedGrupoIds = formProps?.initialValues?.grupos.map((g: IGrupos) => g.grupo.id);

  return (
    <Edit saveButtonProps={saveButtonProps}>

      <Form {...formProps} layout="vertical" initialValues={{ ...baseInitialValues, grupos: selectedGrupoIds }}>
        <Form.Item
          label={"Login"}
          name={["login"]}
          rules={[
            {

            },
          ]}
        >
          <Input disabled />
        </Form.Item>
        <Form.Item label={"Nome"} name={["name"]} rules={[{ required: true, },]}>
          <Input />
        </Form.Item>
        <Form.Item label={"CPF"} name={["cpf"]} rules={[{ required: true, message: "RUT Obrigatorio" }, {
          pattern: /^\d{3}\.\d{3}\.\d{3}-\d{2}$/,
          message: "RUT inválido",
        },]}>
          <InputMask mask="999.999.999-99">
            {(inputProps: any) => <input {...inputProps} />}
          </InputMask>
        </Form.Item>



        <Form.Item label={"E-Mail"} name={["telefone1"]} rules={[{ required: true, },]}>
          <Input />
        </Form.Item>
        <Form.Item label={"Telefone1"} name={["telefone1"]} rules={[{ required: true, },]}>
          <Input />
        </Form.Item>
        <Form.Item label={"Telefone2"} name={["telefone2"]} rules={[{ required: true, },]}>
          <Input />
        </Form.Item>

        <Form.Item label="Grupos" name="grupos">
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
    </Edit>
  );
}