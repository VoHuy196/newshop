import React from 'react';
import { Link } from 'react-router-dom';

const NavBar = () => {
  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between">
        <h1 className="text-white text-lg">Sales App</h1>
        <div>
          <Link to="/" className="text-white mx-2">Products</Link>
          <Link to="/cart" className="text-white mx-2">Cart</Link>
          <Link to="/orders" className="text-white mx-2">Orders</Link>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;