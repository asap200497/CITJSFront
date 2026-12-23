"use client";

import { Edit, useForm, useSelect } from "@refinedev/antd";
import { Form, Input, Checkbox, Select, Switch } from "antd";
import { useCheckboxGroup } from "@refinedev/antd";
import * as ReactInputMask from "react-input-mask";
const InputMask = ReactInputMask.default;


export default function BlogPostEdit() {

  const { formProps, saveButtonProps, queryResult } = useForm(
  );

  const baseInitialValues = formProps?.initialValues || {};

  const { selectProps } = useSelect({
    resource: "cmc",
    optionLabel: "hostname",
    optionValue: "id",
    pagination: {
      pageSize: 100,
      mode: "off",
    },
  });

  return (
    <Edit saveButtonProps={saveButtonProps}>
      <Form {...formProps} layout="vertical">
        <Form.Item label="Controladora" name={["controller_id"]} rules={[{ required: true }]}>
          <Select {...selectProps} placeholder="Selecione o CMC" />
        </Form.Item>
        <Form.Item
          label={"Identificador"}
          name={["identificator"]}
          rules={[
            {
              required: true,
            },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item label={"Fabricante"} name={["manufacturer"]} rules={[{ required: true, },]}>
          <Input />
        </Form.Item>
        <Form.Item
          label={"Modelo"}
          name={["modelo"]}
          rules={[
            {
              required: true,
            },
          ]}>
          <Input />
        </Form.Item>
        <Form.Item
          label="Duplex"
          name="duplex"
          rules={[{ required: false }]}
        >
          <Switch />
        </Form.Item>
        <Form.Item
          label="Chip"
          name="chip"
          rules={[{ required: false }]}
        >
          <Switch />
        </Form.Item>
        <Form.Item
          label="Banda"
          name="bandamagnetica"
          rules={[{ required: false }]}
        >
          <Switch />
        </Form.Item>

        <Form.Item label={"Nombre Dispositivo"} name={["printdevicename"]} rules={[{ required: true, },]}>
          <Input />
        </Form.Item>
      </Form>

    </Edit >
  );
}