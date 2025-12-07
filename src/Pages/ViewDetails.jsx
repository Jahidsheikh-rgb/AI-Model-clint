import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { Cpu, Edit3, Trash2, XCircle } from "lucide-react";
import axios from "axios";

const ViewDetails = ({ userEmail }) => {
  const { id } = useParams(); // <-- This gets the _id from the URL
  const [model, setModel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch the model details using the id
    fetch(`http://localhost:3000/api/models/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setModel(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, [id]);

  const handlePurchase = async () => {
    try {
      // 1️⃣ Add model to purchased collection (example API call)
      await axios.post(`http://localhost:3000/api/purchases`, {
        modelId: id,
        userEmail,
      });

      // 2️⃣ Increment purchase count using $inc
      const res = await axios.patch(
        `http://localhost:3000/api/models/${id}/purchase`
      );

      // Update UI in real-time
      setModel((prev) => ({ ...prev, purchased: res.data.purchased }));
    } catch (err) {
      console.error("Purchase failed:", err);
      setError("Purchase failed. Please try again.");
    }
  };

  const handleEdit = () => {
    alert("Navigate to Edit page or open modal");
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this model?")) return;
    try {
      await axios.delete(`http://localhost:3000/api/models/${id}`);
      alert("Model deleted successfully!");
      // Optionally redirect to model list page
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  // --- Loading/Error ---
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

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
      <div className="bg-slate-900 rounded-xl shadow-xl p-6 w-full max-w-3xl space-y-6">
        {/* Model Image + Name */}
        <div className="flex items-center gap-4">
          <img
            src={
              image ||
              `https://placehold.co/80x80/111827/FFFFFF?text=${name.slice(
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
            <strong>Purchased:</strong> {purchased}{" "}
            {purchased === 1 ? "time" : "times"}
          </p>
        </div>

        {/* Description */}
        <p className="text-slate-400">{description}</p>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-4">
          <Link onClick={handlePurchase}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-md transition"
             to="/PurchaseModel"> <Cpu className="w-4 h-4" /> Purchase Model </Link>
            

          {/* Open the modal using document.getElementById('ID').showModal() method */}
          {/* <button
            className="btn"
            onClick={() => document.getElementById("my_modal_5").showModal()}
          >
            Purchase Model
          </button>
          <dialog
            id="my_modal_5"
            className="modal modal-bottom sm:modal-middle"
          >
            <div className="modal-box">
              <h3 className="font-bold text-lg">Hello!</h3>
              <p className="py-4">
                Press ESC key or click the button below to close
              </p>
              <div className="modal-action">
                <form method="dialog">
                  {/* if there is a button in form, it will close the modal */}
                  {/* <button className="btn">Close</button>
                </form> */}
              {/* </div>
            </div>
        //   </dialog> */}

          {createdBy === userEmail && (
            <>
              <button
                onClick={handleEdit}
                className="flex items-center gap-2 px-4 py-2 bg-yellow-500 hover:bg-yellow-600 rounded-md transition"
              >
                <Edit3 className="w-4 h-4" /> Edit
              </button>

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
};

export default ViewDetails;
