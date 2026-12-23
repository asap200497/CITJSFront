"use client";
import { useState } from "react";
import { api } from '@/services/api'
import { getCookieClient } from "@/lib/cookieClient"
import {
  BooleanField,
  DateField,
  DeleteButton,
  EditButton,
  List,
  ShowButton,
  useTable,
} from "@refinedev/antd";
import { type BaseRecord } from "@refinedev/core";
import { Button, Space, Table, Modal, Form, Input, message } from "antd";
import axios from "axios";
import * as ReactInputMask from "react-input-mask";
const InputMask = ReactInputMask.default;
const { TextArea } = Input;
import { useInvalidate } from "@refinedev/core";

export default function UsuarioList() {
  function formatHexWithSpaces(hex: string): string {
    return hex.replace(/[^0-9a-fA-F]/g, "") // remove non-hex
      .match(/.{1,2}/g)?.join(" ").toUpperCase() ?? "";
  }

  function hexWithSpacesToRawHex(line: string): string {
    return line.replace(/\s+/g, "").toUpperCase();
  }

  const { tableProps } = useTable({ syncWithLocation: true });

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedKey, setSelectedKey] = useState<BaseRecord | null>(null);
  const [selectedKCV, setSelectedKCV] = useState("");

  const handleCustomAction = (record: BaseRecord) => {
    setSelectedKey(record);
    setKeylenBytes(record?.algoritmo?.keylen || 8);
    setKeyInput("");

    setModalOpen(true);

  };


  const invalidate = useInvalidate();

  const handleAttachKey = async (values: { keyStream: string }) => {
    const key = values.keyStream?.trim();
    if (!key || !selectedKey?.id) return;
    const token = await getCookieClient();
    try {
      // 2. Attach user to Key
      const kcv = await api.post("/llaves/component", {
        key_id: selectedKey?.id,
        component: key,
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      invalidate({
        resource: "llaves",
        invalidates: ["list"],
      });


      message.success(`Key anexada: ${kcv.data.kcv}`);
      setModalOpen(false);
    } catch (err) {
      console.error(err);
      message.error("Erro ao anexar Key.");
    }
  };

  async function formatHexWithSpacesAndLines(hex: string, keylenBytes: number) {
    const cleaned = hex.replace(/[^0-9a-fA-F]/g, "").toUpperCase();

    const bytes = cleaned.match(/.{1,2}/g) || [];

    const lines: string[] = [];
    for (let i = 0; i < bytes.length; i += 8) {
      const group = bytes.slice(i, i + 8).join(" ");
      lines.push(group);
    }

    if (cleaned.length == keylenBytes*2) {
      const token = await getCookieClient();
      const kcv = await api.post("/llaves/calckcv", {
        key: cleaned,
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setSelectedKCV(kcv.data);
    }
    else
      setSelectedKCV("");


    return lines.join("\n");
  }

  const [keyInput, setKeyInput] = useState(""); // controlled value
  const [keylenBytes, setKeylenBytes] = useState<number>(8); // default to DES2
  const [form] = Form.useForm();
  const expectedFormattedLength = (keylenBytes * 3) - 1;
  const formattedLineLength = expectedFormattedLength; // already calculated
  const rows = Math.ceil((keylenBytes / 8)+1 ); // 8 bytes per line

  return (
    <List>
      <Table {...tableProps} rowKey="id">
        <Table.Column dataIndex="id" title="id" />
        <Table.Column dataIndex="label" title="Label" />
        <Table.Column dataIndex="kcv" title="KCV" />
        <Table.Column
          title="Componentes"
          dataIndex={["_count", "components"]}
          render={(_, record) => {
            if (record.kcv)
              return "----";
            const current = record._count?.components ?? 0;
            const expected = record.qty ?? "?";
            return `${current}/${expected}`;
          }}
        />
        <Table.Column
          title="Algoritmo"
          dataIndex={["algoritmo", "algoritmo"]}
          render={(_, record) => record.algoritmo?.algoritmo ?? 0}
        />
        <Table.Column
          dataIndex={["created_at"]}
          title="Criado"
          render={(value: any) => <DateField value={value} />}
        />
        <Table.Column
          title="Acoes"
          dataIndex="actions"
          render={(_, record: BaseRecord) => (
            <Space>
              <DeleteButton hideText size="small" recordItemId={record.id} />
              {
                !record.kcv && (
                  <Button size="small" onClick={() => handleCustomAction(record)}>
                    + Componente
                  </Button>
                )
              }
            </Space>
          )}
        />
      </Table>

      {/* ✅ Modal to attach key*/}
      <Modal
        open={modalOpen}
        title={`Anexar Key à ${selectedKey?.name} ${selectedKey?.algoritmo.keylen} Bytes`}
        onCancel={() => setModalOpen(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleAttachKey}>

          <Form.Item
            label={`Keys (${keylenBytes} bytes = ${expectedFormattedLength} chars)`}
            name="keyStream"
            rules={[{ required: true, message: "Please enter keys" }]}
          >
            <div style={{ display: "inline-block", width: `${formattedLineLength + 2}ch` }}>
              <TextArea
                rows={rows}
                value={keyInput}
                onChange={async (e) => {
                  const formatted = await formatHexWithSpacesAndLines(e.target.value, keylenBytes);
                  setKeyInput(formatted);
                  form.setFieldsValue({ keyStream: formatted });
                }}
                style={{
                  fontFamily: "monospace",
                  width: "600px",
                  whiteSpace: "pre",
                  overflowX: "auto",
                  resize: "none",
                }}
                //placeholder={`Exemplo:\n${"01 23 45 67 89 AB CD EF".slice(0, formattedLineLength)}`}
                maxLength={formattedLineLength * 10}
              />
            </div>
            {selectedKCV ? "KCV " + selectedKCV : ""}
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              Anexar Key
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </List>
  );
}
