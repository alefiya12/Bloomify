import { Route, Routes } from "react-router-dom";
import Home from "./Customer/pages/Home";
import Products from "./Customer/pages/Products";
import ProductDetails from "./Customer/pages/ProductDetails";
import Cart from "./Customer/pages/Cart";
import Checkout from "./Customer/pages/Checkout";
import OrderSuccess from "./Customer/pages/OrderSuccess";
import MyOrders from "./Customer/pages/MyOrders";
import OrderTracking from "./Customer/pages/OrderTracking";
import ManageProducts from "./admin/ManageProducts";
import Dashboard from "./admin/Dashboard";
import ManageOrders from "./admin/ManageOrders";
import Reports from "./admin/Reports";
import ManageCategories from "./admin/ManageCategories";
import About from "./Customer/pages/About";
import Contact from "./Customer/pages/Contact";
import ProtectedRoute from "./Customer/routes/ProtectedRoute";
import Login from "./Customer/pages/Login";
import Register from "./Customer/pages/Register";
import Profile from "./Customer/pages/Profile";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>}/>
        <Route path="/products" element={<Products />}></Route>
        <Route path="/products/:id" element={<ProductDetails />}></Route>
        <Route path="/cart" element={<Cart />}></Route>
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/orders" element={<ProtectedRoute> <MyOrders /></ProtectedRoute>}/>
        <Route path="/order-tracking/:id" element={<OrderTracking />} />
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/categories" element={<ManageCategories />} />
        <Route path="/admin/products" element={<ManageProducts />} />
        <Route path="/admin/orders" element={<ManageOrders />} />
        <Route path="/admin/reports" element={<Reports />} />
      </Routes>
    </>
  );
}

export default App;
