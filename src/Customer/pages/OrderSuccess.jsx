import Cfooter from "../component/Cfooter";
import Cheader from "../component/Cheader";
import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <>
      <Cheader />

      <div className="container text-center py-5">

        <h1 className="text-success">
          🎉 Order Placed Successfully!
        </h1>

        <p className="lead">
          Thank you for shopping with Bloomify.
        </p>

        <Link
          to="/products"
          className="btn btn-danger"
        >
          Continue Shopping
        </Link>

      </div>

      <Cfooter />
    </>
  );
}

export default OrderSuccess;