import React, { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Cpu, Edit3, Trash2, XCircle } from "lucide-react";
import axios from "axios";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../Firebase/firebase.config";

export default function ViewDetails() {
  const [model, setModel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Get logged user
  const [currentUser] = useAuthState(auth);
  const userEmail = currentUser?.email?.trim().toLowerCase();

  // Get model ID from URL properly
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchModel = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/models/${id}`);
        setModel(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load model details");
      } finally {
        setLoading(false);
      }
    };

    fetchModel();
  }, [id]);



const handlePurchase = async () => {
  try {
    await axios.post(`http://localhost:3000/api/purchases`, {
      modelId: id,
      userEmail,
    });

    const res = await axios.patch(
      `http://localhost:3000/api/models/${id}/purchase`
    );

    const updatedModel = { ...model, purchased: res.data.purchased };
    setModel(updatedModel);

    // Navigate to ModelPurchase page with state
    navigate(`/parce/${id}`, { state: { model: updatedModel } });
  } catch (err) {
    console.error(err);
    setError("Purchase failed");
  }
};


  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this model?")) return;

    try {
      await axios.delete(`http://localhost:3000/api/models/${id}`);
      alert("Model deleted successfully!");
      // Redirect to My Models page
      window.location.href = "/MyModels";
    } catch (err) {
      console.error(err);
      alert("Delete failed!");
    }
  };

  if (loading)
    return <p className="text-white text-center py-20">Loading...</p>;
  if (error || !model)
    return (
      <p className="text-red-500 text-center py-20">
        {error || "Model not found"}
      </p>
    );

  const {
    name,
    framework,
    useCase,
    dataset,
    description,
    purchased,
    createdBy,
    image,
  } = model;

  const isOwner =
    createdBy?.trim().toLowerCase() === userEmail?.trim().toLowerCase();

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
      <div className="bg-slate-900 rounded-xl shadow-xl p-6 w-full max-w-3xl space-y-6">
        {/* Image and name */}
        <div className="flex items-center gap-4">
          <img
            src={
              image ||
              `https://placehold.co/80x80/111827/FFFFFF?text=${name?.slice(
                0,
                2
              )}`
            }
            alt={name}
            className="w-20 h-20 rounded-lg object-cover"
          />
          <h1 className="text-3xl font-bold">{name}</h1>
        </div>

        {/* Details */}
        <div className="grid grid-cols-2 gap-4 text-sm text-slate-300">
          <p>
            <strong>Framework:</strong> {framework}
          </p>
          <p>
            <strong>Use Case:</strong> {useCase}
          </p>
          <p>
            <strong>Dataset:</strong> {dataset}
          </p>
          <p>
            <strong>Purchased:</strong> {purchased} times
          </p>
          <p>
            <strong>Created By:</strong> {createdBy}
          </p>
        </div>

        <p className="text-slate-400">{description}</p>

        {/* Buttons */}
        <div className="flex gap-4 mt-4">
          {!isOwner && (
            <Link to="/PurchaseModel" state={{ model }}>
              <button
                onClick={handlePurchase}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-md transition"
              >
                <Cpu className="w-4 h-4" /> Purchase Model
              </button>
            </Link>
          )}

          {/* Only show for model owner */}
          {isOwner && (
            <>
              <Link
                to={`/edit/${id}`}
                className="flex items-center gap-2 px-4 py-2 bg-yellow-500 hover:bg-yellow-600 rounded-md transition"
              >
                <Edit3 className="w-4 h-4" /> Edit
              </Link>

              <button
                onClick={handleDelete}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-md transition"
              >
                <Trash2 className="w-4 h-4" /> Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
