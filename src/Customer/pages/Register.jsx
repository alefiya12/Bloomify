import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { registerUser } from "../../services/authService";

import Cheader from "../component/Cheader";
import Cfooter from "../component/Cfooter";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await registerUser(formData);

    alert("Registration Successful");

    navigate("/login");
  };

  return (
    <>
      <Cheader />

      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="card p-4 shadow">
              <h2 className="text-center mb-4">Register</h2>

              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="name"
                  className="form-control mb-3"
                  placeholder="Name"
                  onChange={handleChange}
                  required
                />

                <input
                  type="email"
                  name="email"
                  className="form-control mb-3"
                  placeholder="Email"
                  onChange={handleChange}
                  required
                />

                <input
                  type="password"
                  name="password"
                  className="form-control mb-3"
                  placeholder="Password"
                  onChange={handleChange}
                  required
                />

                <button className="btn btn-danger w-100">Register</button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Cfooter />
    </>
  );
}

export default Register;
