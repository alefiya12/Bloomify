import { useState } from "react";

import Cheader from "../component/Cheader";
import Cfooter from "../component/Cfooter";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      "Thank you! Your message has been submitted."
    );

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="app-wrapper">
      <Cheader />

      <main className="page-content">

        {/* Hero */}
        <section className="bg-light py-5">
          <div className="container text-center">
            <h1 className="display-4 fw-bold">
              Contact Us 📞
            </h1>

            <p className="lead">
              We'd love to hear from you.
            </p>
          </div>
        </section>

        <section className="container py-5">

          <div className="row">

            {/* Contact Info */}
            <div className="col-md-5">

              <div className="card shadow-sm p-4">

                <h3>Get In Touch</h3>

                <p>
                  🌹 Bloomify Flower Shop
                </p>

                <p>
                  📍 Ahmedabad, Gujarat
                </p>

                <p>
                  📞 +91 9876543210
                </p>

                <p>
                  ✉ support@bloomify.com
                </p>

                <hr />

                <h5>Business Hours</h5>

                <p>
                  Monday - Saturday
                </p>

                <p>
                  9:00 AM - 8:00 PM
                </p>

              </div>

            </div>

            {/* Contact Form */}
            <div className="col-md-7">

              <div className="card shadow-sm p-4">

                <h3 className="mb-4">
                  Send a Message
                </h3>

                <form onSubmit={handleSubmit}>

                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    className="form-control mb-3"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    className="form-control mb-3"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    className="form-control mb-3"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />

                  <textarea
                    rows="5"
                    name="message"
                    placeholder="Your Message"
                    className="form-control mb-3"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />

                  <button
                    className="btn btn-danger"
                    type="submit"
                  >
                    Send Message
                  </button>

                </form>

              </div>

            </div>

          </div>

        </section>

      </main>

      <Cfooter />
    </div>
  );
}

export default Contact;