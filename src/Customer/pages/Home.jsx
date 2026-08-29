import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Cheader from "../component/Cheader";
import Cfooter from "../component/Cfooter";

import { getCategories } from "../../services/categoryService";
import { getProducts } from "../../services/productService";

import { useCart } from "../context/CartContext";

function Home() {
  const [categories, setCategories] = useState([]);
  const [flowers, setFlowers] = useState([]);

  const { addToCart } = useCart();

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await getCategories();
      setCategories(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await getProducts();

      // Latest products first
      setFlowers([...response.data].reverse());
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="app-wrapper">
      <Cheader />

      <main className="page-content">

        {/* Hero Section */}
        <section
          className="text-center text-white d-flex align-items-center"
          style={{
            height: "80vh",
            backgroundImage:
              "url('https://images.unsplash.com/photo-1526045478516-99145907023c')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="container">
            <h1 className="display-3 fw-bold">
              Fresh Flowers Delivered Daily 🌸
            </h1>

            <p className="lead">
              Beautiful bouquets for every special occasion.
            </p>

            <Link
              to="/products"
              className="btn btn-danger btn-lg mt-3"
            >
              Shop Now
            </Link>
          </div>
        </section>

        {/* Categories */}
        <section className="container py-5">
          <h2 className="text-center mb-5">
            Shop By Category
          </h2>

          <div className="row">
            {categories.length > 0 ? (
              categories.map((category) => (
                <div
                  key={category.id}
                  className="col-md-3 mb-4"
                >
                  <Link
                    to={`/products?category=${category.id}`}
                    className="text-decoration-none"
                  >
                    <div className="card text-center p-4 shadow-sm h-100">

                      <h5 className="text-dark">
                        {category.name}
                      </h5>

                    </div>
                  </Link>
                </div>
              ))
            ) : (
              <div className="text-center">
                <p>No categories found.</p>
              </div>
            )}
          </div>
        </section>

        {/* Statistics */}
        <section className="container py-5">
          <div className="row text-center">

            <div className="col-md-4">
              <h1 className="text-danger">
                {flowers.length}+
              </h1>
              <h5>Products</h5>
            </div>

            <div className="col-md-4">
              <h1 className="text-danger">
                {categories.length}+
              </h1>
              <h5>Categories</h5>
            </div>

            <div className="col-md-4">
              <h1 className="text-danger">
                100%
              </h1>
              <h5>Fresh Flowers</h5>
            </div>

          </div>
        </section>

        {/* Featured Products */}
        <section className="bg-light py-5">
          <div className="container">

            <h2 className="text-center mb-5">
              Featured Flowers
            </h2>

            <div className="row">

              {flowers.length > 0 ? (
                flowers.slice(0, 6).map((flower) => (
                  <div
                    className="col-md-4 mb-4"
                    key={flower.id}
                  >
                    <div className="card shadow-sm h-100">

                      <img
                        src={flower.image}
                        alt={flower.name}
                        height="250"
                        className="card-img-top"
                        style={{
                          objectFit: "cover",
                        }}
                      />

                      <div className="card-body text-center">

                        <h5>{flower.name}</h5>

                        <h6 className="text-danger">
                          ₹{flower.price}
                        </h6>

                        <div className="d-flex justify-content-center gap-2">

                          <Link
                            to={`/products/${flower.id}`}
                            className="btn btn-outline-secondary"
                          >
                            View
                          </Link>

                          <button
                            className="btn btn-outline-danger"
                            onClick={() =>
                              addToCart(flower)
                            }
                          >
                            Add To Cart
                          </button>

                        </div>

                      </div>

                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center">
                  <p>No products available.</p>
                </div>
              )}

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
              <h1>🚚</h1>
              <h5>Fast Delivery</h5>
              <p>
                Same-day flower delivery available.
              </p>
            </div>

            <div className="col-md-4">
              <h1>🌸</h1>
              <h5>Fresh Flowers</h5>
              <p>
                Hand-picked and freshly arranged.
              </p>
            </div>

            <div className="col-md-4">
              <h1>💖</h1>
              <h5>Made With Love</h5>
              <p>
                Perfect gifts for your loved ones.
              </p>
            </div>

          </div>

        </section>

        {/* Reviews */}
        <section className="bg-light py-5">

          <div className="container">

            <h2 className="text-center mb-5">
              Customer Reviews
            </h2>

            <div className="row">

              <div className="col-md-4">
                <div className="card p-3 shadow-sm h-100">
                  ⭐⭐⭐⭐⭐
                  <p>
                    Beautiful flowers and quick delivery.
                  </p>
                  <strong>- Priya</strong>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card p-3 shadow-sm h-100">
                  ⭐⭐⭐⭐⭐
                  <p>
                    My wife loved the bouquet.
                  </p>
                  <strong>- Rahul</strong>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card p-3 shadow-sm h-100">
                  ⭐⭐⭐⭐⭐
                  <p>
                    Excellent quality and service.
                  </p>
                  <strong>- Ayesha</strong>
                </div>
              </div>

            </div>

          </div>

        </section>

      </main>

      <Cfooter />
    </div>
  );
}

export default Home;