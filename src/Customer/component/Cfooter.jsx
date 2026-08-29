function Cfooter() {
  return (
    <footer className="bg-dark text-light mt-auto pt-4 pb-3">
      <div className="container">
        <div className="row">

          <div className="col-md-4">
            <h4>🌹 Bloomify</h4>
            <p>
              Delivering fresh flowers and gifts to make every occasion
              special.
            </p>
          </div>

          <div className="col-md-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li>Home</li>
              <li>Flowers</li>
              <li>Gifts</li>
              <li>Contact Us</li>
            </ul>
          </div>

          <div className="col-md-4">
            <h5>Contact Info</h5>
            <p>Email: support@bloomify.com</p>
            <p>Phone: +91 9876543210</p>
            <p>Ahmedabad, Gujarat</p>
          </div>

        </div>

        <hr />

        <div className="text-center">
          <p className="mb-0">
            © 2026 Bloomify. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Cfooter;