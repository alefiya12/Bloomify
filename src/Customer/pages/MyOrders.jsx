import { useEffect, useState } from "react";
import Cheader from "../component/Cheader";
import Cfooter from "../component/Cfooter";
import { Link } from "react-router-dom";

function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];

    setOrders(savedOrders.reverse());
  }, []);

  return (
    <>
      <Cheader />

      <div className="container py-5">
        <h1 className="mb-4">My Orders 📦</h1>

        {orders.length === 0 ? (
          <div className="alert alert-info">No orders found.</div>
        ) : (
          orders.map((order) => (
            <div className="card mb-3 shadow-sm" key={order.id}>
              <div className="card-body">
                <div className="d-flex justify-content-between">
                  <div>
                    <h5>Order #{order.id}</h5>

                    <p>
                      Date:
                      {order.orderDate}
                    </p>

                    <p>Total: ₹{order.total}</p>
                  </div>

                  {order.items.map((item) => (
                    <div key={item.id}>
                      {item.name} x {item.quantity}
                    </div>
                  ))}

                  <div>
                    <span className="badge bg-warning">{order.status}</span>
                  </div>
                </div>

                <Link
                  to={`/order-tracking/${order.id}`}
                  className="btn btn-outline-danger mt-2"
                >
                  Track Order
                </Link>
                
              </div>
            </div>
          ))
        )}
      </div>

      <Cfooter />
    </>
  );
}

export default MyOrders;
