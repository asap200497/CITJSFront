"use client";

import {
  DateField,
  DeleteButton,
  EditButton,
  List,
  MarkdownField,
  ShowButton,
  useTable,

} from "@refinedev/antd";
import { type BaseRecord, useMany } from "@refinedev/core";
import { Space, Table, Switch } from "antd";

export default function UsuarioList() {
  const { tableProps } = useTable({
    syncWithLocation: true,
    queryOptions: {
      refetchInterval: 5000
    }
  });


  interface ICMC {
    cmc: {
      id: string,
      hostname: string
    }
  }

  return (
    <List>
      <Table {...tableProps} rowKey="id">
        <Table.Column
          title="No."
          key="index"
          render={(_, __, index) => index + 1}
        />
        <Table.Column dataIndex="identificator" title={"Identificador"} />

        <Table.Column dataIndex={["status", "status"]} title={"Status"} />
        <Table.Column dataIndex="modelo" title={"Modelo"} />
        <Table.Column dataIndex="ribbon" title={"Ribbon"} />

        <Table.Column
          dataIndex={["created_at"]}
          title={"Created at"}
          render={(value: any) => <DateField value={value} />}
        />
        <Table.Column
          title={"Actions"}
          dataIndex="actions"
          render={(_, record: BaseRecord) => (
            <Space>
              <EditButton hideText size="small" recordItemId={record.id} />
              <ShowButton hideText size="small" recordItemId={record.id} />
              <DeleteButton hideText size="small" recordItemId={record.id} />
            </Space>
          )}
        />
      </Table>
    </List>
  );
}
