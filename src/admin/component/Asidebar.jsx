import { Link } from "react-router-dom";

function Asidebar() {
  return (
    <div
      className="bg-dark text-white"
      style={{
        width: "250px",
        minHeight: "100vh",
      }}
    >
      <div className="p-3">
        <h5 className="mb-4">Navigation</h5>

        <ul className="nav flex-column">
          <li className="nav-item mb-2">
            <Link to="/admin" className="nav-link text-white">
              📊 Dashboard
            </Link>
          </li>

          <li className="nav-item mb-2">
            <Link to="/admin/categories" className="nav-link text-white">
              🏷️ Categories
            </Link>
          </li>

          <li className="nav-item mb-2">
            <Link to="/admin/products" className="nav-link text-white">
              🌸 Products
            </Link>
          </li>

          <li className="nav-item mb-2">
            <Link to="/admin/orders" className="nav-link text-white">
              📦 Orders
            </Link>
          </li>

          <li className="nav-item mb-2">
            <Link to="/admin/reports" className="nav-link text-white">
              📈 Reports
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Asidebar;
