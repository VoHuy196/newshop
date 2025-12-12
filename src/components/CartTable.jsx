import React from 'react';
import { Table, Button } from 'antd';

const CartTable = ({ cartItems, onRemoveItem, onCheckout }) => {
  const columns = [
    {
      title: 'Product ID',
      dataIndex: 'product_id',
      key: 'product_id',
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `$${price.toFixed(2)}`,
    },
    {
      title: 'Quantity',
      dataIndex: 'quantity',
      key: 'quantity',
    },
    {
      title: 'Subtotal',
      key: 'subtotal',
      render: (_, record) => `$${(record.price * record.quantity).toFixed(2)}`,
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Button danger onClick={() => onRemoveItem(record.product_id)}>
          Remove
        </Button>
      ),
    },
  ];

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div>
      <Table 
        dataSource={cartItems} 
        columns={columns} 
        rowKey="product_id"
        pagination={false}
      />
      <div className="flex justify-between items-center mt-4 p-4 bg-gray-50">
        <div className="text-xl font-bold">
          Total: ${total.toFixed(2)}
        </div>
        <Button 
          type="primary" 
          size="large"
          onClick={onCheckout}
          disabled={cartItems.length === 0}
        >
          Checkout
        </Button>
      </div>
    </div>
  );
};

export default CartTable;