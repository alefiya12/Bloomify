import { useEffect, useState } from "react";

import Alayout from "./component/Alayout";

import { getProducts } from "../services/productService";
import { getOrders } from "../services/orderService";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const productResponse = await getProducts();

      const orderResponse = await getOrders();

      setProducts(productResponse.data);
      setOrders(orderResponse.data);
    } catch (error) {
      console.log(error);
    }
  };

  const totalProducts = products.length;

  const totalOrders = orders.length;

  const totalRevenue = orders.reduce(
    (sum, order) => sum + Number(order.total || 0),
    0,
  );

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending",
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered",
  ).length;

  return (
    <Alayout>
      <h1 className="mb-4">Dashboard 📊</h1>

      <div className="row">
        <div className="col-md-3 mb-4">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h2>{totalProducts}</h2>
              <p>Total Products</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h2>{totalOrders}</h2>
              <p>Total Orders</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h2>₹{totalRevenue}</h2>
              <p>Total Revenue</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h2>{pendingOrders}</h2>
              <p>Pending Orders</p>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h2>{deliveredOrders}</h2>
              <p>Delivered Orders</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders */}

      <div className="card dashboard-card shadow-sm border-0">
        <div className="card-header bg-white">
          <h4 className="mb-0">Recent Orders</h4>
        </div>

        <div className="row mt-4">
          <div className="col-md-4">
            <div className="alert alert-info">
              Average Order Value: ₹
              {totalOrders ? Math.round(totalRevenue / totalOrders) : 0}
            </div>
          </div>

          <div className="col-md-4">
            <div className="alert alert-success">
              Delivered:
              {deliveredOrders}
            </div>
          </div>

          <div className="col-md-4">
            <div className="alert alert-warning">
              Pending:
              {pendingOrders}
            </div>
          </div>
        </div>

        <div className="card-body">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {orders
                .slice(-5)
                .reverse()
                .map((order) => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>

                    <td>{order.customer?.name}</td>

                    <td>₹{order.total}</td>

                    <td>
                      <span
                        className={`badge ${
                          order.status === "Delivered"
                            ? "bg-success"
                            : order.status === "Pending"
                              ? "bg-warning text-dark"
                              : "bg-primary"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </Alayout>
  );
}

export default Dashboard;
