import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { getUsers } from "../../services/authService";

import { useAuth } from "../context/AuthContext";

import Cheader from "../component/Cheader";
import Cfooter from "../component/Cfooter";

function Login() {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await getUsers();

    const user = response.data.find(
      (u) => u.email === email && u.password === password,
    );

    if (user) {
      login(user);

      navigate("/");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <>
      <Cheader />

      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="card p-4 shadow">
              <h2 className="text-center mb-4">Login</h2>

              <form onSubmit={handleSubmit}>
                <input
                  type="email"
                  className="form-control mb-3"
                  placeholder="Email"
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                <input
                  type="password"
                  className="form-control mb-3"
                  placeholder="Password"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button className="btn btn-danger w-100">Login</button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Cfooter />
    </>
  );
}

export default Login;
