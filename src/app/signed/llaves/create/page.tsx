"use client";

import { Create, useForm, useSelect } from "@refinedev/antd";
import { Alert, Card, Checkbox, Col, Form, Input, InputNumber, Radio, Row, Select, Space, Typography } from "antd";
import type { BaseRecord, HttpError } from "@refinedev/core";

const usages = [
  { name: "encrypt", label: "Encrypt", attribute: "CKA_ENCRYPT" },
  { name: "decrypt", label: "Decrypt", attribute: "CKA_DECRYPT" },
  { name: "sign", label: "Sign / MAC", attribute: "CKA_SIGN" },
  { name: "verify", label: "Verify", attribute: "CKA_VERIFY" },
  { name: "wrap", label: "Wrap", attribute: "CKA_WRAP" },
  { name: "unwrap", label: "Unwrap", attribute: "CKA_UNWRAP" },
  { name: "derive", label: "Derive", attribute: "CKA_DERIVE" },
];

const properties = [
  { name: "private", label: "Private", attribute: "CKA_PRIVATE", description: "Requires user authentication to access the object." },
  { name: "sensitive", label: "Sensitive", attribute: "CKA_SENSITIVE", description: "Protects the plaintext key value from reading." },
  { name: "extractable", label: "Extractable", attribute: "CKA_EXTRACTABLE", description: "Permits wrapped export, subject to HSM policy." },
/*  { name: "modifiable", label: "Modifiable", attribute: "CKA_MODIFIABLE", description: "Allows permitted attribute changes." },
  { name: "copyable", label: "Copyable", attribute: "CKA_COPYABLE", description: "Allows object duplication, subject to HSM policy." },
  { name: "destroyable", label: "Destroyable", attribute: "CKA_DESTROYABLE", description: "Allows object destruction." },
  { name: "token", label: "Token object", attribute: "CKA_TOKEN", description: "Persists after the session closes." },-*/
];
interface KeyFormValues {
    label: string;
    qty?: number;
    type: number;
    random: boolean;

    // PKCS#11 usage permissions
    encrypt: boolean;
    decrypt: boolean;
    sign: boolean;
    verify: boolean;
    wrap: boolean;
    unwrap: boolean;
    derive: boolean;

    // PKCS#11 security properties
    private: boolean;
    sensitive: boolean;
    extractable: boolean;
    modifiable: boolean;
    copyable: boolean;
    destroyable: boolean;
    token: boolean;
}

const defaults = {
  random: false,
  qty: 3,
  encrypt: true, decrypt: true, sign: false, verify: false,
  wrap: false, unwrap: false, derive: false,
  private: true, sensitive: true, extractable: false,
  modifiable: true, copyable: false, destroyable: true, token: true,
};

export default function KeyCreate() {
const { formProps, form, saveButtonProps } =
    useForm<BaseRecord, HttpError, KeyFormValues>();
  const { selectProps: algoritmos } = useSelect({
    resource: "algoritmos",
    optionLabel: "algoritmo",
    optionValue: "id",
    filters: [{ field: "enabled", operator: "eq", value: true }],
  });
  const random = Form.useWatch("random", form) === true;
  const isPrivate = Form.useWatch("private", form);
  const sensitive = Form.useWatch("sensitive", form);
  const extractable = Form.useWatch("extractable", form);
  const token = Form.useWatch("token", form);

  return (
    <Create saveButtonProps={saveButtonProps}>
      <Form {...formProps} form={form} layout="vertical"
        onFinish={(values: KeyFormValues) =>
            formProps.onFinish?.({
                ...values,
                random: values.random === true,
                qty: values.random === true ? 0 : values.qty,
            })
        }
        initialValues={{ ...defaults, ...formProps.initialValues }}>
        <Space direction="vertical" size="middle" style={{ width: "100%" }}>
          <Card title="Key identification" size="small">
            <Form.Item label="Label" name="label" rules={[{ required: true, whitespace: true }]}>
              <Input />
            </Form.Item>
            <Form.Item label="Key creation method" name="random" rules={[{ required: true }]}>
              <Radio.Group>
                <Radio value={false}>Insert components</Radio>
                <Radio value={true}>Generate random key in HSM</Radio>
              </Radio.Group>
            </Form.Item>
            <Row gutter={16}>
              {!random && <Col xs={24} sm={12}>
                <Form.Item label="# Components" name="qty" rules={[{ required: true, type: "integer", min: 1 }]}>
                  <InputNumber min={1} precision={0} style={{ width: "100%" }} />
                </Form.Item>
              </Col>}
              <Col xs={24} sm={random ? 24 : 12}>
                <Form.Item name="type" label="Algorithm" rules={[{ required: true }]}>
                  <Select {...algoritmos} />
                </Form.Item>
              </Col>
            </Row>
          </Card>
          <Card title="Key usage permissions" size="small">
            <Row gutter={[16, 8]}>
              {usages.map(({ name, label, attribute }) => (
                <Col xs={24} sm={12} lg={8} key={name}>
                  <Form.Item name={name} valuePropName="checked" style={{ marginBottom: 0 }}>
                    <Checkbox>{label}</Checkbox>
                  </Form.Item>
                </Col>
              ))}
            </Row>
          </Card>
          <Card title="Key security properties" size="small">
            <Row gutter={[16, 16]}>
              {properties.map(({ name, label, attribute, description }) => (
                <Col xs={24} md={12} key={name}>
                  <Form.Item name={name} valuePropName="checked" style={{ marginBottom: 0 }}>
                    <Checkbox>{label}</Checkbox>
                  </Form.Item>
                 
                </Col>
              ))}
            </Row>
            <Space direction="vertical" style={{ width: "100%", marginTop: 16 }}>
              {isPrivate === false && <Alert type="warning" showIcon message="Non-private objects may be accessible without HSM user login." />}
              {sensitive === false && <Alert type="warning" showIcon message="Disabling sensitivity reduces protection of key material." />}
              {extractable === true && <Alert type="warning" showIcon message="This key may be exported through wrapping." />}
              {token === false && <Alert type="warning" showIcon message="Session objects disappear when their creating session closes. Do not use for persistent key records." />}
            </Space>
          </Card>
        </Space>
      </Form>
    </Create>
  );
}