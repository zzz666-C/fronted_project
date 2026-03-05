import React from 'react';
import { Form, Input, Button } from 'antd';

/**
 * CustomForm - 通用表单组件
 * @param {Array} items - 表单项配置数组 [{ name, label, rules, component }]
 * @param {function} onFinish - 提交回调
 * @param {string} submitText - 提交按钮文字
 */
const CustomForm = ({ items = [], onFinish, submitText = '提交' }) => {
  const [form] = Form.useForm();

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onFinish}
      autoComplete="off"
    >
      {items.map((item) => (
        <Form.Item
          key={item.name}
          label={item.label}
          name={item.name}
          rules={item.rules}
        >
          {item.component || <Input />}
        </Form.Item>
      ))}

      <Form.Item>
        <Button type="primary" htmlType="submit" block>
          {submitText}
        </Button>
      </Form.Item>
    </Form>
  );
};

export default CustomForm;
