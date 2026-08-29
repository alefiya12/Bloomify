import Cheader from "../component/Cheader";
import Cfooter from "../component/Cfooter";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const { cartItems, removeFromCart, increaseQty, decreaseQty } = useCart();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <>
      <Cheader />

      <div className="container py-5">
        <h1 className="mb-4">Shopping Cart 🛒</h1>

        {cartItems.length === 0 ? (
          <h4>Your cart is empty.</h4>
        ) : (
          <>
            {cartItems.map((item) => (
              <div key={item.id} className="card mb-3">
                <div className="card-body">
                  <div className="row align-items-center">
                    <div className="col-md-2">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="img-fluid"
                      />
                    </div>

                    <div className="col-md-3">
                      <h5>{item.name}</h5>
                    </div>

                    <div className="col-md-2">₹{item.price}</div>

                    <div className="col-md-3">
                      <button
                        className="btn btn-sm btn-danger me-2"
                        onClick={() => decreaseQty(item.id)}
                      >
                        -
                      </button>

                      {item.quantity}

                      <button
                        className="btn btn-sm btn-success ms-2"
                        onClick={() => increaseQty(item.id)}
                      >
                        +
                      </button>
                    </div>

                    <div className="col-md-2">
                      <button
                        className="btn btn-dark"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="text-end">
              <h3>Total: ₹{total}</h3>

              <Link to="/checkout" className="btn btn-danger">
                Proceed To Checkout
              </Link>
            </div>
          </>
        )}
      </div>

      <Cfooter />
    </>
  );
}

export default Cart;
