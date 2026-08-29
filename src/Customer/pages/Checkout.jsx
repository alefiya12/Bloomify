import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Cheader from "../component/Cheader";
import Cfooter from "../component/Cfooter";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

import { addOrder } from "../../services/orderService";

function Checkout() {
  const { user } = useAuth();

  const { cartItems } = useCart();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",

    address: {
      houseNo: user?.address?.houseNo || "",
      building: user?.address?.building || "",
      area: user?.address?.area || "",
      landmark: user?.address?.landmark || "",
      city: user?.address?.city || "",
      state: user?.address?.state || "",
      pincode: user?.address?.pincode || "",
      country: user?.address?.country || "India",
    },

    payment: "COD",
  });

  const total = cartItems.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleAddressChange = (e) => {
    setFormData({
      ...formData,
      address: {
        ...formData.address,
        [e.target.name]:
          e.target.value,
      },
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const order = {
      customer: formData,

      items: cartItems,

      total,

      orderDate:
        new Date().toLocaleString(),

      status: "Pending",
    };

    try {
      await addOrder(order);

      navigate(
        "/order-success"
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Cheader />

      <div className="container py-5">

        <h1 className="mb-4">
          Checkout 💳
        </h1>

        <div className="row">

          {/* Customer Form */}

          <div className="col-md-7">

            <form
              onSubmit={
                handleSubmit
              }
            >

              <div className="card shadow-sm p-4">

                <h4 className="mb-4">
                  Customer Details
                </h4>

                <div className="mb-3">
                  <label>
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={
                      formData.name
                    }
                    onChange={
                      handleChange
                    }
                    required
                  />
                </div>

                <div className="mb-3">
                  <label>
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={
                      formData.email
                    }
                    onChange={
                      handleChange
                    }
                    required
                  />
                </div>

                <div className="mb-4">
                  <label>
                    Phone
                  </label>

                  <input
                    type="text"
                    name="phone"
                    className="form-control"
                    value={
                      formData.phone
                    }
                    onChange={
                      handleChange
                    }
                    required
                  />
                </div>

                <h4 className="mb-3">
                  Delivery Address
                </h4>

                <div className="row">

                  <div className="col-md-6 mb-3">
                    <label>
                      House / Flat No.
                    </label>

                    <input
                      type="text"
                      name="houseNo"
                      className="form-control"
                      value={
                        formData
                          .address
                          .houseNo
                      }
                      onChange={
                        handleAddressChange
                      }
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label>
                      Building Name
                    </label>

                    <input
                      type="text"
                      name="building"
                      className="form-control"
                      value={
                        formData
                          .address
                          .building
                      }
                      onChange={
                        handleAddressChange
                      }
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label>
                      Area / Street
                    </label>

                    <input
                      type="text"
                      name="area"
                      className="form-control"
                      value={
                        formData
                          .address
                          .area
                      }
                      onChange={
                        handleAddressChange
                      }
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label>
                      Landmark
                    </label>

                    <input
                      type="text"
                      name="landmark"
                      className="form-control"
                      value={
                        formData
                          .address
                          .landmark
                      }
                      onChange={
                        handleAddressChange
                      }
                    />
                  </div>

                  <div className="col-md-4 mb-3">
                    <label>
                      City
                    </label>

                    <input
                      type="text"
                      name="city"
                      className="form-control"
                      value={
                        formData
                          .address
                          .city
                      }
                      onChange={
                        handleAddressChange
                      }
                      required
                    />
                  </div>

                  <div className="col-md-4 mb-3">
                    <label>
                      State
                    </label>

                    <input
                      type="text"
                      name="state"
                      className="form-control"
                      value={
                        formData
                          .address
                          .state
                      }
                      onChange={
                        handleAddressChange
                      }
                      required
                    />
                  </div>

                  <div className="col-md-4 mb-3">
                    <label>
                      Pincode
                    </label>

                    <input
                      type="text"
                      name="pincode"
                      className="form-control"
                      value={
                        formData
                          .address
                          .pincode
                      }
                      onChange={
                        handleAddressChange
                      }
                      required
                    />
                  </div>

                </div>

                <div className="mb-3">

                  <label>
                    Payment Method
                  </label>

                  <select
                    className="form-select"
                    name="payment"
                    value={
                      formData.payment
                    }
                    onChange={
                      handleChange
                    }
                  >
                    <option value="COD">
                      Cash On Delivery
                    </option>

                    <option value="UPI">
                      UPI
                    </option>

                    <option value="Card">
                      Credit / Debit Card
                    </option>
                  </select>

                </div>

                <button
                  className="btn btn-danger btn-lg"
                  type="submit"
                >
                  Place Order
                </button>

              </div>

            </form>

          </div>

          {/* Order Summary */}

          <div className="col-md-5">

            <div className="card shadow-sm">

              <div className="card-body">

                <h4>
                  Order Summary
                </h4>

                <hr />

                {cartItems.map(
                  (item) => (
                    <div
                      key={item.id}
                      className="d-flex justify-content-between mb-2"
                    >
                      <span>
                        {item.name} ×{" "}
                        {item.quantity}
                      </span>

                      <span>
                        ₹
                        {item.price *
                          item.quantity}
                      </span>
                    </div>
                  )
                )}

                <hr />

                <h4>
                  Total: ₹{total}
                </h4>

              </div>

            </div>

          </div>

        </div>

      </div>

      <Cfooter />
    </>
  );
}

export default Checkout;