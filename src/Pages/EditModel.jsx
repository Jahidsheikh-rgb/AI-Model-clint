import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const EditModel = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    framework: "",
    useCase: "",
    dataset: "",
    description: "",
    image: "",
    createdBy: "", // include this so owner info is preserved
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch model details on mount
  useEffect(() => {
    const fetchModel = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/models/${id}`);
        setFormData(res.data); // fetch all data including createdBy
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch model data");
        setLoading(false);
      }
    };
    fetchModel();
  }, [id]);

  // Handle input changes
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Handle form submission / update
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      // Remove _id to avoid MongoDB update issues
      const updateData = { ...formData };
      delete updateData._id;

      await axios.put(`http://localhost:3000/api/models/${id}`, updateData);
      alert("Model updated successfully!");
      navigate(`/AllModel/${id}`); // redirect to view page
    } catch (err) {
      console.error("Update error:", err.response || err);
      alert("Update failed!");
    }
  };

  if (loading) return <p className="text-center mt-10 text-white">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6 flex items-center justify-center">
      <form
        onSubmit={handleUpdate}
        className="bg-slate-800 p-6 rounded-md shadow-md space-y-4 w-full max-w-lg"
      >
        <h1 className="text-2xl font-bold text-center">Edit Model</h1>

        <div>
          <label>Name</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="input input-bordered w-full text-black"
            required
          />
        </div>

        <div>
          <label>Framework</label>
          <input
            name="framework"
            value={formData.framework}
            onChange={handleChange}
            className="input input-bordered w-full text-black"
            required
          />
        </div>

        <div>
          <label>Use Case</label>
          <input
            name="useCase"
            value={formData.useCase}
            onChange={handleChange}
            className="input input-bordered w-full text-black"
          />
        </div>

        <div>
          <label>Dataset</label>
          <input
            name="dataset"
            value={formData.dataset}
            onChange={handleChange}
            className="input input-bordered w-full text-black"
          />
        </div>

        <div>
          <label>Image URL</label>
          <input
            name="image"
            value={formData.image}
            onChange={handleChange}
            className="input input-bordered w-full text-black"
          />
        </div>

        <div>
          <label>Description</label>
          <textarea
            rows="3"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="textarea textarea-bordered w-full text-black"
          />
        </div>

        <button className="btn btn-primary w-full">Update Model</button>
      </form>
    </div>
  );
};

export default EditModel;
