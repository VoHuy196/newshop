import React, { useState, useRef, useMemo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Modal, Space, Input, message } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import ProductList from '../components/ProductList';
import ProductForm from '../components/ProductForm';
import { addProduct, updateProductInfo, deleteProductItem, reduceStock } from '../redux/slices/productsSlice';
import { addToCart } from '../redux/slices/cartSlice';
import { getProducts as getProductsFromStorage, addProduct as addProductToStorage, updateProduct as updateProductInStorage, deleteProduct as deleteProductFromStorage } from '../services/storage';

const ProductsPage = () => {
  const dispatch = useDispatch();
  const { items: products, stocks } = useSelector(state => state.products);
  
  const [modalVisible, setModalVisible] = useState(false);
  const [editing, setEditing] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const searchInputRef = useRef(null);

  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [products, searchTerm]);

  const handleAddClick = () => {
    setEditing(null);
    setModalVisible(true);
  };

  const handleSubmit = (values) => {
    if (editing) {
      // Update product
      const updatedProduct = updateProductInStorage(editing.product_id, values);
      dispatch(updateProductInfo({ product_id: editing.product_id, updates: values }));
    } else {
      // Add new product
      const newProduct = addProductToStorage(values);
      dispatch(addProduct(newProduct));
    }
    setModalVisible(false);
    setEditing(null);
  };

  const handleEdit = (product) => {
    const stockItem = stocks.find(s => s.product_id === product.product_id);
    setEditing({ ...product, stock: stockItem ? stockItem.quantity : 0 });
    setModalVisible(true);
  };

  const handleDelete = (product_id) => {
    deleteProductFromStorage(product_id);
    dispatch(deleteProductItem(product_id));
  };

  const handleAddToCart = (product) => {
    const stockItem = stocks.find(s => s.product_id === product.product_id);
    if (!stockItem || stockItem.quantity < 1) {
      message.error('Out of stock!');
      return;
    }

    // Add to cart
    dispatch(addToCart({ product, quantity: 1 }));
    
    // Reduce stock
    dispatch(reduceStock({ product_id: product.product_id, quantity: 1 }));

    message.success(`${product.name} added to cart!`);
  };

  const handleDeleteInModal = () => {
    if (!editing) return;
    if (!window.confirm(`Delete product "${editing.name}"?`)) return;
    deleteProductFromStorage(editing.product_id);
    dispatch(deleteProductItem(editing.product_id));
    setModalVisible(false);
    setEditing(null);
  };

  return (
    <div className="container mx-auto p-4">
      <Space style={{ marginBottom: 16, justifyContent: 'space-between', display: 'flex' }}>
        <Button type="primary" onClick={handleAddClick}>Add Product</Button>
        <Input
          ref={searchInputRef}
          placeholder="Search products..."
          prefix={<SearchOutlined />}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ width: 300 }}
        />
      </Space>

      <ProductList
        products={filteredProducts}
        stock={stocks}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onAddToCart={handleAddToCart}
      />

      <Modal
        title={editing ? 'Edit Product' : 'Create Product'}
        open={modalVisible}
        onCancel={() => { setModalVisible(false); setEditing(null); }}
        footer={null}
        // destroyOnClose
      >
        <ProductForm
          initialValues={editing || {}}
          onSubmit={handleSubmit}
          onCancel={() => { setModalVisible(false); setEditing(null); }}
        />
        {editing && (
          <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end' }}>
            <Button danger onClick={handleDeleteInModal}>Delete Product</Button>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ProductsPage;