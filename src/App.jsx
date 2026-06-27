import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";

import Dashboard from "./pages/admin/Dashboard";
import ManageProducts from "./pages/admin/ManageProducts";
import AddProduct from "./pages/admin/AddProduct";
import EditProduct from "./pages/admin/EditProduct";

import AdminLayout from "./layouts/AdminLayout";

import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>

      {/* STORE */}

      <Route path="/" element={<Home />} />

      <Route
        path="/products/:id"
        element={<ProductDetail />}
      
      />
      <Route
  path="/login"
  element={<Login />}
/>

      {/* ADMIN */}
<Route
  path="/admin"
  element={
    <ProtectedRoute>
      <AdminLayout />
    </ProtectedRoute>
  }
>
        <Route index element={<Dashboard />} />

        <Route
          path="products"
          element={<ManageProducts />}
        />

        <Route
          path="products/new"
          element={<AddProduct />}
        />

        <Route
          path="products/:id/edit"
          element={<EditProduct />}
        />
      </Route>

    </Routes>
  );
}

export default App;