import React from 'react';
import { Table, Button } from 'antd';

const ProductTable = ({ 
  products = [], 
  stock = [], 
  onAddToCart = () => {} 
}) => {
  const columns = [
    {
      title: 'Product Code',
      dataIndex: 'product_code',
      key: 'product_code',
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `$${price.toFixed(2)}`,
    },
    {
      title: 'Stock',
      dataIndex: 'product_id',
      key: 'stock',
      render: (product_id) => {
        const stockItem = stock.find(s => s.product_id === product_id);
        return stockItem ? stockItem.quantity : 0;
      },
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Button 
          onClick={() => onAddToCart(record, 1)}
          disabled={!stock.find(s => s.product_id === record.product_id)?.quantity}
        >
          Add
        </Button>
      ),
    },
  ];

  return (
    <Table 
      dataSource={products} 
      columns={columns} 
      rowKey="product_id"
      pagination={false}
    />
  );
};

export default ProductTable;