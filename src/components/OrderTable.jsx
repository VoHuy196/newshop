import React from 'react';
import { Table, Button } from 'antd';

const OrderTable = ({ orders, onCancelOrder }) => {
  const columns = [
    { title: 'Order ID', dataIndex: 'order_id', key: 'order_id' },
    { title: 'Sale Date', dataIndex: 'sale_date', key: 'sale_date' },
    { title: 'Total', dataIndex: 'total', key: 'total', render: t => `$${t}` },
    { title: 'Status', dataIndex: 'status', key: 'status' },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Button danger onClick={() => onCancelOrder(record.order_id)}>
          Cancel
        </Button>
      ),
    },
  ];

  return (
    <Table
      dataSource={orders}
      columns={columns}
      rowKey="order_id"
      pagination={false}
    />
  );
};

export default OrderTable;