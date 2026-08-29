import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import Cheader from "../component/Cheader";
import Cfooter from "../component/Cfooter";

import { useCart } from "../context/CartContext";

import { getProducts } from "../../services/productService";
import { getCategories } from "../../services/categoryService";

function Products() {
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState("");
  const [flowers, setFlowers] = useState([]);
  const [categories, setCategories] = useState([]);

  const [category, setCategory] = useState("All");

  const { addToCart } = useCart();

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await getProducts();
      setFlowers(response.data);
    } catch (error) {
      console.log("Error loading products:", error);
    }
  };

  const loadCategories = async () => {
    try {
      const response = await getCategories();
      setCategories(response.data);
    } catch (error) {
      console.log("Error loading categories:", error);
    }
  };

  const getCategoryName = (categoryId) => {
    const categoryObj = categories.find(
      (cat) => Number(cat.id) === Number(categoryId),
    );

    return categoryObj ? categoryObj.name : "Unknown";
  };

  const filteredFlowers = flowers.filter((flower) => {
    const matchesSearch = flower.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || Number(flower.categoryId) === Number(category);

    return matchesSearch && matchesCategory;
  });

  useEffect(() => {
    const categoryFromUrl = searchParams.get("category");

    setCategory(categoryFromUrl || "All");
  }, [searchParams]);

  return (
    <>
      <Cheader />

      <div className="container py-5">
        <h1 className="text-center mb-4">Our Flowers 🌸</h1>

        {/* Search + Filter */}
        <div className="row mb-4">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Search flowers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="col-md-6">
            <select
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="All">All Categories</option>

              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Products */}
        <div className="row">
          {filteredFlowers.length > 0 ? (
            filteredFlowers.map((flower) => (
              <div className="col-md-4 mb-4" key={flower.id}>
                <div className="card h-100 shadow-sm">
                  <img
                    src={flower.image}
                    alt={flower.name}
                    className="card-img-top"
                    style={{
                      height: "250px",
                      objectFit: "cover",
                    }}
                  />

                  <div className="card-body text-center">
                    <h5>{flower.name}</h5>

                    <p className="text-muted">
                      {getCategoryName(flower.categoryId)}
                    </p>

                    <h4 className="text-danger">₹{flower.price}</h4>

                    <div className="d-flex justify-content-center gap-2">
                      <Link
                        to={`/products/${flower.id}`}
                        className="btn btn-outline-danger"
                      >
                        View Details
                      </Link>

                      <button
                        className="btn btn-danger"
                        onClick={() => addToCart(flower)}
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
              <h4>No flowers found 🌹</h4>
            </div>
          )}
        </div>
      </div>

      <Cfooter />
    </>
  );
}

export default Products;
