import { useEffect, useState } from "react";

import Alayout from "./component/Alayout";

import {
  getCategories,
  addCategory,
  updateCategory,
  deleteCategory,
} from "../services/categoryService";

function ManageCategories() {
  const [categories, setCategories] = useState([]);

  const [name, setName] = useState("");

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const response = await getCategories();

    setCategories(response.data);
  };

  const handleSubmit = async () => {
    if (!name.trim()) return;

    if (editingId) {
      await updateCategory(editingId, {
        name,
      });

      setEditingId(null);
    } else {
      await addCategory({
        name,
      });
    }

    setName("");

    fetchCategories();
  };

  const handleEdit = (category) => {
    setEditingId(category.id);
    setName(category.name);
  };

  const handleDelete = async (id) => {
    await deleteCategory(id);

    fetchCategories();
  };

  return (
    <Alayout>
      <h1 className="mb-4">Manage Categories 🏷️</h1>

      <div className="card p-4 mb-4">
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          className={editingId ? "btn btn-primary" : "btn btn-success"}
          onClick={handleSubmit}
        >
          {editingId ? "Update Category" : "Add Category"}
        </button>
      </div>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {categories.map((category) => (
            <tr key={category.id}>
              <td>{category.id}</td>

              <td>{category.name}</td>

              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => handleEdit(category)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(category.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Alayout>
  );
}

export default ManageCategories;
