import { useEffect, useState } from "react";
import Alayout from "./component/Alayout";

import {
  getOrders,
  updateOrderStatus,
} from "../services/orderService";


function ManageOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const response =
      await getOrders();

    setOrders(response.data);
  };

  const handleStatusChange =
    async (id, status) => {
      await updateOrderStatus(
        id,
        status
      );

      fetchOrders();
    };

  return (
    <>
      <Alayout>

      <div className="container py-5">

        <h1>
          Manage Orders 📦
        </h1>

        {orders.map((order) => (
          <div
            className="card mb-3"
            key={order.id}
          >
            <div className="card-body">

              <h5>
                Order #{order.id}
              </h5>

              <p>
                Customer:
                {order.customer?.name}
              </p>

              <p>
                Total:
                ₹{order.total}
              </p>

              <select
                className="form-select"
                value={order.status}
                onChange={(e) =>
                  handleStatusChange(
                    order.id,
                    e.target.value
                  )
                }
              >
                <option>
                  Pending
                </option>

                <option>
                  Confirmed
                </option>

                <option>
                  Packed
                </option>

                <option>
                  Out For Delivery
                </option>

                <option>
                  Delivered
                </option>

              </select>

            </div>
          </div>
        ))}

      </div>

      </Alayout>
    </>
  );
}

export default ManageOrders;