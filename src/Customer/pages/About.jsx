import Cheader from "../component/Cheader";
import Cfooter from "../component/Cfooter";

function About() {
  return (
    <div className="app-wrapper">
      <Cheader />

      <main className="page-content">
        {/* Hero Section */}
        <section className="bg-light py-5">
          <div className="container text-center">
            <h1 className="display-4 fw-bold">
              About Bloomify 🌹
            </h1>

            <p className="lead">
              Delivering happiness one bouquet at a time.
            </p>
          </div>
        </section>

        {/* Company Story */}
        <section className="container py-5">
          <div className="row align-items-center">
            <div className="col-md-6">
              <img
                src="https://images.unsplash.com/photo-1526045478516-99145907023c"
                alt="Bloomify"
                className="img-fluid rounded shadow"
              />
            </div>

            <div className="col-md-6">
              <h2>Our Story</h2>

              <p>
                Bloomify was founded with a simple mission:
                to bring fresh flowers and heartfelt gifts
                closer to people. Whether it's a birthday,
                anniversary, wedding, or just a gesture of
                love, our flowers help create unforgettable
                moments.
              </p>

              <p>
                We work directly with trusted growers to
                ensure every bouquet is fresh, beautiful,
                and delivered with care.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Vision */}
        <section className="bg-light py-5">
          <div className="container">
            <div className="row text-center">

              <div className="col-md-6">
                <div className="card shadow-sm p-4 h-100">
                  <h2>🎯 Our Mission</h2>

                  <p>
                    To make gifting flowers easy,
                    affordable, and memorable for
                    everyone.
                  </p>
                </div>
              </div>

              <div className="col-md-6">
                <div className="card shadow-sm p-4 h-100">
                  <h2>🌎 Our Vision</h2>

                  <p>
                    To become the most trusted flower
                    delivery platform, spreading happiness
                    across every city.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="container py-5">
          <h2 className="text-center mb-5">
            Why Choose Bloomify?
          </h2>

          <div className="row text-center">

            <div className="col-md-4">
              <div className="card p-4 shadow-sm">
                <h1>🌸</h1>
                <h5>Fresh Flowers</h5>
                <p>
                  Hand-picked flowers sourced daily.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-4 shadow-sm">
                <h1>🚚</h1>
                <h5>Fast Delivery</h5>
                <p>
                  Same-day delivery available in
                  selected cities.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-4 shadow-sm">
                <h1>💖</h1>
                <h5>Customer Satisfaction</h5>
                <p>
                  Thousands of happy customers trust us.
                </p>
              </div>
            </div>

          </div>
        </section>
      </main>

      <Cfooter />
    </div>
  );
}

export default About;