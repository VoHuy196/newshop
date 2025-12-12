import React, { useEffect } from 'react';
import { Form, Input, InputNumber, Button } from 'antd';

const ProductForm = ({ initialValues = {}, onSubmit, onCancel }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue({
      // product_code: '',
      name: '',
      price: 0,
      stock: 0,
      ...initialValues
    });
  }, [initialValues, form]);

  const submit = async () => {
    try {
      const values = await form.validateFields();
      onSubmit(values);
      form.resetFields();
    } catch (e) {
      // ignore
    }
  };

  return (
    <Form form={form} layout="vertical">
      {/* <Form.Item name="product_code" label="Product Code" rules={[{ required: true }]}>
        <Input />
      </Form.Item> */}
      <Form.Item name="name" label="Name" rules={[{ required: true }]}>
        <Input />
      </Form.Item>
      <Form.Item name="price" label="Price" rules={[{ required: true, type: 'number', min: 0 }]}>
        <InputNumber style={{ width: '100%' }} />
      </Form.Item>
      <Form.Item name="stock" label="Stock" rules={[{ required: true, type: 'number', min: 0 }]}>
        <InputNumber style={{ width: '100%' }} />
      </Form.Item>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
        <Button onClick={onCancel}>Cancel</Button>
        <Button type="primary" onClick={submit}>Save</Button>
      </div>
    </Form>
  );
};

export default ProductForm;



