import React, { useEffect, useState } from "react";
import axios from "axios";
import { auth } from "../Firebase/Firebase.config.js";
import { onAuthStateChanged } from "firebase/auth";

const ModelPurchase = () => {
  const [currentUserEmail, setCurrentUserEmail] = useState(null);
  const [models, setModels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Listen to Firebase Auth to get logged-in user email
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUserEmail(user ? user.email : null);
    });
    return () => unsubscribe();
  }, []);

  // Fetch all models
  useEffect(() => {
    const fetchModels = async () => {
      if (!currentUserEmail) return; // wait until email is available

      try {
        const res = await axios.get("http://localhost:3000/api/models/all");
        // Filter models where current user is in buyers
        const purchasedModels = res.data.filter(
          (model) =>
            Array.isArray(model.buyers) &&
            model.buyers.some((b) => b.email === currentUserEmail)
        );
        setModels(purchasedModels);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch models");
      } finally {
        setLoading(false);
      }
    };

    fetchModels();
  }, [currentUserEmail]);

  if (loading) return <p className="text-white text-center py-20">Loading...</p>;
  if (error) return <p className="text-red-500 text-center py-20">{error}</p>;
  if (!models.length)
    return <p className="text-white text-center py-20">No purchased models found</p>;

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-start p-6">
      <div className="w-full max-w-4xl space-y-6 mt-10">
        {models.map((model) => {
          const userBuyerInfo = model.buyers.filter(
            (b) => b.email === currentUserEmail
          );

          return (
            <div key={model._id} className="bg-slate-900 rounded-xl shadow-xl p-6 space-y-4">
              {/* Header */}
              <div className="flex items-center gap-4">
                <img
                  src={model.image || `https://placehold.co/80x80/111827/FFFFFF?text=${model.name?.slice(0, 2)}`}
                  alt={model.name}
                  className="w-20 h-20 rounded-lg object-cover"
                />
                <h1 className="text-2xl font-bold">{model.name}</h1>
              </div>

              {/* Details */}
              <div className="grid grid-cols-2 gap-4 text-sm text-slate-300">
                <p><strong>Framework:</strong> {model.framework}</p>
                <p><strong>Use Case:</strong> {model.useCase}</p>
                <p><strong>Dataset:</strong> {model.dataset}</p>
                <p><strong>Purchased:</strong> {model.purchased}</p>
              </div>

              <p className="text-slate-400">{model.description}</p>

              {/* Buyer Info */}
              <div className="mt-2 p-4 bg-slate-800 rounded-lg border border-slate-700">
                <h2 className="font-bold text-lg text-blue-400">Your Purchase Info</h2>
                {userBuyerInfo.length > 0 ? (
                  <ul className="text-slate-300 space-y-1">
                    {userBuyerInfo.map((buyer) => (
                      <li key={buyer._id}>
                        <strong>Email:</strong> {buyer.email} | 
                        <strong> Method:</strong> {buyer.method} | 
                        <strong> Provider:</strong> {buyer.provider || "N/A"} | 
                        <strong> Purchased At:</strong> {new Date(buyer.purchasedAt).toLocaleString()}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-slate-400">You have not purchased this model yet.</p>
                )}
              </div>

              <p className="text-yellow-400 font-bold text-lg mt-2">
                Total Paid: BDT {(Number(model.price) || 2450.75).toFixed(2)}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ModelPurchase;
