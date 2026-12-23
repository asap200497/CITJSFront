"use client";

import { Create, useForm, useSelect, } from "@refinedev/antd";
import { Form, Input, Checkbox} from "antd";
import { useCheckboxGroup } from "@refinedev/antd";


interface IEmpresas {
     
      id: string,
      nomefantasia: string
    
}


export default function BlogPostCreate() {
  const { formProps, saveButtonProps } = useForm({});
     const { checkboxGroupProps } = useCheckboxGroup<IEmpresas> ({
         resource: "empresas/related",
         optionLabel: "nomefantasia",    // this maps to each item's 'nome'
         optionValue: "id",      // this maps to each item's 'id'
      });
      

  return (
    <Create saveButtonProps={saveButtonProps}>
      <Form {...formProps} layout="vertical">
        <Form.Item label={"Nome"} name={["name"]} rules={[ { required: true, },]}>
          <Input />
        </Form.Item>
            <Form.Item label="Empresas" name="empresas">
              <Checkbox.Group>
                { <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {checkboxGroupProps.options?.map((option) => (
                    <Checkbox key={option.value} value={option.value}>
                      {option.label}
                    </Checkbox>
                  ))}
                </div> }
              </Checkbox.Group>
            </Form.Item>

      </Form>
    </Create>
  );
}
