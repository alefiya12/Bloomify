import { useParams } from "react-router-dom";
import Cfooter from "../component/Cfooter";
import Cheader from "../component/Cheader";

function OrderTracking() {
  const { id } = useParams();

  const orders =
    JSON.parse(localStorage.getItem("orders")) || [];

  const order = orders.find(
    (item) => item.id === Number(id)
  );

  if (!order) {
    return (
      <>
        <Cheader />
        <div className="container py-5">
          <h2>Order Not Found</h2>
        </div>
        <Cfooter />
      </>
    );
  }

  const steps = [
    "Pending",
    "Confirmed",
    "Packed",
    "Out For Delivery",
    "Delivered",
  ];

  const currentStep =
    steps.indexOf(order.status);

  return (
    <>
      <Cheader />

      <div className="container py-5">

        <h1>
          Order Tracking 🚚
        </h1>

        <h4>
          Order #{order.id}
        </h4>

        <div className="mt-5">

          {steps.map((step, index) => (
            <div
              key={step}
              className={`mb-3 p-3 rounded ${
                index <= currentStep
                  ? "bg-success text-white"
                  : "bg-light"
              }`}
            >
              {step}
            </div>
          ))}

        </div>

      </div>

      <Cfooter />
    </>
  );
}

export default OrderTracking;