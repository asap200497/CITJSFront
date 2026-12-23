"use client";

import { Create, useForm, useSelect } from "@refinedev/antd";
import { Form, Input, Select, Checkbox, InputNumber } from "antd";
import * as ReactInputMask from "react-input-mask";
const InputMask = ReactInputMask.default;



export default function BlogPostEdit() {

  const { formProps, form, saveButtonProps } = useForm(
  );

  const baseInitialValues = formProps?.initialValues || {};
  const { selectProps: algoritmos } = useSelect({
    resource: "algoritmos",
    optionLabel: "algoritmo",    // this maps to each item's 'nome'
    optionValue: "id",      // this maps to each item's 'id'
  });


  return (
    <Create saveButtonProps={saveButtonProps}>

      <Form {...formProps} layout="vertical" initialValues={{ ...baseInitialValues }}>
        <Form.Item label={"Label"} name={["label"]} rules={[{ required: true, },]}>
          <Input />
        </Form.Item>

        <Form.Item label={"# Components"} name={["qty"]} rules={[{ required: true, },]}>
          <InputNumber placeholder="Cantidad" style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item name="type" label="Algoritmo">
          <Select {...algoritmos} />
        </Form.Item>

      </Form>
    </Create>
  );
}