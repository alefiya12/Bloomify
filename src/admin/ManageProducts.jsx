import { useEffect, useState } from "react";

import Alayout from "./component/Alayout";

import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../services/productService";

import { getCategories } from "../services/categoryService";

function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [editingId, setEditingId] =
    useState(null);

  const [newProduct, setNewProduct] =
    useState({
      name: "",
      categoryId: "",
      price: "",
      image: "",
      description: "",
    });

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      const response =
        await getProducts();

      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchCategories =
    async () => {
      try {
        const response =
          await getCategories();

        setCategories(
          response.data
        );
      } catch (error) {
        console.log(error);
      }
    };

  const getCategoryName = (
    categoryId
  ) => {
    const category =
      categories.find(
        (cat) =>
          String(cat.id) ===
          String(categoryId)
      );

    return (
      category?.name ||
      "Unknown"
    );
  };

  const handleChange = (
    e
  ) => {
    setNewProduct({
      ...newProduct,
      [e.target.name]:
        e.target.value,
    });
  };

  const resetForm = () => {
    setNewProduct({
      name: "",
      categoryId: "",
      price: "",
      image: "",
      description: "",
    });

    setEditingId(null);
  };

  const handleAdd =
    async () => {
      try {
        await addProduct(
          newProduct
        );

        fetchProducts();

        resetForm();
      } catch (error) {
        console.log(error);
      }
    };

  const handleEdit = (
    product
  ) => {
    setEditingId(
      product.id
    );

    setNewProduct({
      ...product,
    });
  };

  const handleUpdate =
    async () => {
      try {
        await updateProduct(
          editingId,
          newProduct
        );

        fetchProducts();

        resetForm();
      } catch (error) {
        console.log(error);
      }
    };

  const handleDelete =
    async (id) => {
      try {
        await deleteProduct(
          id
        );

        fetchProducts();
      } catch (error) {
        console.log(error);
      }
    };

  return (
    <Alayout>
      <div className="container py-5">

        <h1 className="mb-4">
          Manage Products 🌸
        </h1>

        {/* Form */}

        <div className="card p-4 mb-4">

          <input
            className="form-control mb-2"
            placeholder="Product Name"
            name="name"
            value={
              newProduct.name
            }
            onChange={
              handleChange
            }
          />

          <select
            className="form-select mb-2"
            name="categoryId"
            value={
              newProduct.categoryId
            }
            onChange={
              handleChange
            }
          >
            <option value="">
              Select Category
            </option>

            {categories.map(
              (
                category
              ) => (
                <option
                  key={
                    category.id
                  }
                  value={
                    category.id
                  }
                >
                  {
                    category.name
                  }
                </option>
              )
            )}
          </select>

          <input
            className="form-control mb-2"
            placeholder="Price"
            name="price"
            value={
              newProduct.price
            }
            onChange={
              handleChange
            }
          />

          <input
            className="form-control mb-2"
            placeholder="Image URL"
            name="image"
            value={
              newProduct.image
            }
            onChange={
              handleChange
            }
          />

          <textarea
            className="form-control mb-2"
            placeholder="Description"
            name="description"
            value={
              newProduct.description
            }
            onChange={
              handleChange
            }
          />

          {editingId ? (
            <button
              className="btn btn-primary"
              onClick={
                handleUpdate
              }
            >
              Update Product
            </button>
          ) : (
            <button
              className="btn btn-success"
              onClick={
                handleAdd
              }
            >
              Add Product
            </button>
          )}

        </div>

        {/* Table */}

        <table className="table table-bordered">

          <thead>
            <tr>
              <th>
                Name
              </th>
              <th>
                Category
              </th>
              <th>
                Price
              </th>
              <th>
                Actions
              </th>
            </tr>
          </thead>

          <tbody>

            {products.map(
              (
                product
              ) => (
                <tr
                  key={
                    product.id
                  }
                >
                  <td>
                    {
                      product.name
                    }
                  </td>

                  <td>
                    {getCategoryName(
                      product.categoryId
                    )}
                  </td>

                  <td>
                    ₹
                    {
                      product.price
                    }
                  </td>

                  <td>

                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() =>
                        handleEdit(
                          product
                        )
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        handleDelete(
                          product.id
                        )
                      }
                    >
                      Delete
                    </button>

                  </td>
                </tr>
              )
            )}

          </tbody>

        </table>

      </div>
    </Alayout>
  );
}

export default ManageProducts;