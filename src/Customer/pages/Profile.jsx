import { useState } from "react";

import Cheader from "../component/Cheader";
import Cfooter from "../component/Cfooter";

import { useAuth } from "../context/AuthContext";

import { updateUser } from "../../services/authService";

function Profile() {
  const { user, login } = useAuth();

  const [formData, setFormData] = useState({
    ...user,
    address: user?.address || {
      houseNo: "",
      building: "",
      area: "",
      landmark: "",
      city: "",
      state: "",
      pincode: "",
      country: "India",
    },
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddressChange = (e) => {
    setFormData({
      ...formData,
      address: {
        ...formData.address,
        [e.target.name]: e.target.value,
      },
    });
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude;

        const longitude = position.coords.longitude;

        console.log(latitude, longitude);

        alert(
          `Latitude: ${latitude}
Longitude: ${longitude}`,
        );
      },
      (error) => {
        console.log(error);
        alert("Location access denied");
      },
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateUser(user.id, formData);

      login(formData);

      alert("Profile Updated Successfully");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="app-wrapper">
      <Cheader />

      <main className="page-content">
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-md-8">
              <div className="card shadow p-4">
                <h2 className="mb-4">My Profile 👤</h2>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label>Full Name</label>

                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      value={formData.name || ""}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label>Email</label>

                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      value={formData.email || ""}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label>Phone</label>

                    <input
                      type="text"
                      name="phone"
                      className="form-control"
                      value={formData.phone || ""}
                      onChange={handleChange}
                    />
                  </div>

                  <div>
                    <h4 className="mt-4 mb-3">Delivery Address</h4>

                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label>House / Flat No.</label>
                        <input
                          type="text"
                          name="houseNo"
                          className="form-control"
                          value={formData.address.houseNo}
                          onChange={handleAddressChange}
                        />
                      </div>

                      <div className="col-md-6 mb-3">
                        <label>Building Name</label>
                        <input
                          type="text"
                          name="building"
                          className="form-control"
                          value={formData.address.building}
                          onChange={handleAddressChange}
                        />
                      </div>

                      <div className="col-md-6 mb-3">
                        <label>Area / Street</label>
                        <input
                          type="text"
                          name="area"
                          className="form-control"
                          value={formData.address.area}
                          onChange={handleAddressChange}
                        />
                      </div>

                      <div className="col-md-6 mb-3">
                        <label>Landmark</label>
                        <input
                          type="text"
                          name="landmark"
                          className="form-control"
                          value={formData.address.landmark}
                          onChange={handleAddressChange}
                        />
                      </div>

                      <div className="col-md-4 mb-3">
                        <label>City</label>
                        <input
                          type="text"
                          name="city"
                          className="form-control"
                          value={formData.address.city}
                          onChange={handleAddressChange}
                        />
                      </div>

                      <div className="col-md-4 mb-3">
                        <label>State</label>
                        <input
                          type="text"
                          name="state"
                          className="form-control"
                          value={formData.address.state}
                          onChange={handleAddressChange}
                        />
                      </div>

                      <div className="col-md-4 mb-3">
                        <label>Pincode</label>
                        <input
                          type="text"
                          name="pincode"
                          className="form-control"
                          value={formData.address.pincode}
                          onChange={handleAddressChange}
                        />
                      </div>
                      <button
                        type="button"
                        className="btn btn-outline-primary mb-3"
                        onClick={getCurrentLocation}
                      >
                        📍 Use Current Location
                      </button>
                    </div>
                  </div>

                  <hr />

                  <h4>Change Password</h4>

                  <div className="mb-3">
                    <label>New Password</label>

                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      value={formData.password || ""}
                      onChange={handleChange}
                    />
                  </div>

                  <button className="btn btn-danger">Save Changes</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Cfooter />
    </div>
  );
}

export default Profile;
