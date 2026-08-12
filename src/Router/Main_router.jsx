import { Route, Routes } from 'react-router-dom';

import Login from '../Pages/Login';
import Register from '../Pages/Register';

import PageNotFound from '../Pages/PageNotFound';

import Home from '../Pages/Home';
import Cart from '../Pages/Cart';
import Products from '../Pages/Products';

import CreateProduct from '../Pages/Admin/CreateProduct';
import ProductDetail from '../Pages/Admin/ProductDetail';

const Main_router = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={<Home />}
      />
      <Route
        path="/cart"
        element={<Cart />}
      />
      <Route
        path="/products"
        element={<Products />}
      />

      <Route
        path="/admin/create-product"
        element={<CreateProduct />}
      />
      <Route
        path="/product/:id"
        element={<ProductDetail />}
      />

      <Route
        path="/login"
        element={<Login />}
      />
      <Route
        path="/signup"
        element={<Register />}
      />

      <Route
        path="*"
        element={<PageNotFound />}
      />
    </Routes>
  );
};

export default Main_router;
