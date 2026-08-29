import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

import Cfooter from "../component/Cfooter";
import Cheader from "../component/Cheader";

import { useCart } from "../context/CartContext";

import { getProducts } from "../../services/productService";
import { getCategories } from "../../services/categoryService";

function ProductDetails() {
  const { id } = useParams();

  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [flower, setFlower] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const productResponse = await getProducts();
        const categoryResponse = await getCategories();

        const allProducts = productResponse.data;
        const allCategories = categoryResponse.data;

        setProducts(allProducts);
        setCategories(allCategories);

        const selectedProduct = allProducts.find(
          (item) => Number(item.id) === Number(id),
        );

        setFlower(selectedProduct || null);
      } catch (error) {
        console.log("Error loading product:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  const getCategoryName = (categoryId) => {
    const category = categories.find(
      (cat) => Number(cat.id) === Number(categoryId),
    );

    return category ? category.name : "Unknown";
  };

  const relatedProducts = products
    .filter(
      (item) =>
        Number(item.categoryId) === Number(flower?.categoryId) &&
        Number(item.id) !== Number(flower?.id),
    )
    .slice(0, 3);

  // Loading State
  if (loading) {
    return (
      <>
        <div className="app-wrapper">
          <Cheader />
          <main className="page-content">
              <div className="container py-5 text-center">
                <h3>Loading Product...</h3>
              </div>
          </main>
          <Cfooter />
        </div>
      </>
    );
  }

  // Product Not Found
  if (!flower) {
    return (
      <>
        <div className="app-wrapper">
          <Cheader />
          <main className="page-content">
              <div className="container py-5 text-center">
                <h2>Product Not Found 😢</h2>
                <Link to="/products" className="btn btn-danger mt-3">
                  Back To Products
                </Link>
              </div>
          </main>
          <Cfooter />
        </div>
      </>
    );
  }

  return (
    <>
      <div className="app-wrapper">
        <Cheader />
        <main className="page-content">
            {/* Product Details */}
            <div className="container py-5">
              <div className="row">
                <div className="col-md-6">
                  <img
                    src={flower.image}
                    alt={flower.name}
                    className="img-fluid rounded shadow"
                    style={{
                      width: "100%",
                      height: "500px",
                      objectFit: "cover",
                    }}
                  />
                </div>

                <div className="col-md-6">
                  <h1>{flower.name}</h1>

                  <p className="text-muted">
                    Category:
                    <strong> {getCategoryName(flower.categoryId)}</strong>
                  </p>

                  <h2 className="text-danger mb-4">₹{flower.price}</h2>

                  <p>{flower.description}</p>

                  <p>
                    Surprise your loved ones with our fresh, hand-picked
                    flowers. Carefully arranged by expert florists and delivered
                    with love.
                  </p>

                  <ul>
                    <li>Fresh Flowers</li>
                    <li>Same Day Delivery</li>
                    <li>Premium Packaging</li>
                    <li>Gift Message Included</li>
                  </ul>

                  <div className="mb-3 mt-4">
                    <label className="form-label">Quantity</label>

                    <input
                      type="number"
                      min="1"
                      defaultValue="1"
                      className="form-control w-25"
                    />
                  </div>

                  <div className="d-flex gap-3 mt-4">
                    <button
                      className="btn btn-danger btn-lg"
                      onClick={() => addToCart(flower)}
                    >
                      Add To Cart
                    </button>

                    <button className="btn btn-outline-dark btn-lg">
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Related Products */}
            <div className="container pb-5">
              <h2 className="mb-4 text-center">You May Also Like 🌷</h2>

              <div className="row">
                {relatedProducts.length > 0 ? (
                  relatedProducts.map((product) => (
                    <div className="col-md-4 mb-4" key={product.id}>
                      <div className="card shadow-sm h-100">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="card-img-top"
                          style={{
                            height: "250px",
                            objectFit: "cover",
                          }}
                        />

                        <div className="card-body text-center">
                          <h5>{product.name}</h5>

                          <p className="text-muted">
                            {getCategoryName(product.categoryId)}
                          </p>

                          <h4 className="text-danger">₹{product.price}</h4>

                          <Link
                            to={`/products/${product.id}`}
                            className="btn btn-outline-danger"
                          >
                            View Details
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center">
                    <p>No related products available.</p>
                  </div>
                )}
              </div>
            </div>
        </main>
        <Cfooter />
      </div>
    </>
  );
}

export default ProductDetails;
