import React from 'react';
import { Table, Button, Popconfirm, Tag } from 'antd';

const ProductList = ({ 
  products = [], 
  stock = [], 
  onEdit, 
  onDelete, 
  onAddToCart 
}) => {

  const columns = [
    { 
      title: 'ID', 
      dataIndex: 'product_id', 
      key: 'product_id',
      width: 80,
    },
    { 
      title: 'Name', 
      dataIndex: 'name', 
      key: 'name' 
    },
    { 
      title: 'Price', 
      dataIndex: 'price', 
      key: 'price', 
      render: (price) => `$${price.toLocaleString()}` 
    },
    {
      title: 'Stock',
      key: 'stock',
      render: (_, record) => {
        
        const stockItem = stock.find(s => s.product_id === record.product_id);
        const quantity = stockItem ? stockItem.quantity : 0;
        
        
        let color = quantity > 10 ? 'green' : quantity > 0 ? 'orange' : 'red';
        return (
          <Tag color={color}>
            {quantity} 
          </Tag>
        );
      },
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => {
        // Lấy số lượng để xử lý nút Add
        const stockItem = stock.find(s => s.product_id === record.product_id);
        const quantity = stockItem ? stockItem.quantity : 0;
        const isOutOfStock = quantity < 1;

        return (
          <div style={{ display: 'flex', gap: 8 }}>
            <Button onClick={() => onEdit(record)}>Edit</Button>

            <Button 
              type="primary" 
              onClick={() => onAddToCart(record)}
              disabled={isOutOfStock} 
              style={{ minWidth: 100 }}
            >
              {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <Table
      dataSource={products}
      columns={columns}
      rowKey="product_id"
      pagination={{ pageSize: 5 }} 
    />
  );
};


export default React.memo(ProductList);