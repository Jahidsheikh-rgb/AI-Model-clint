import { useContext, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { AuthContext } from "../Provider/Provider";
import { getAuth } from "firebase/auth"; // Import Firebase auth
import {
  FiDatabase,
  FiCpu,
  FiFeather,
  FiSend,
  FiFileText,
} from "react-icons/fi";

const AddModel = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const [modelData, setModelData] = useState({
    name: "",
    framework: "",
    useCase: "",
    dataset: "",
    description: "",
    image: "",
  });

  const handleChange = (e) => {
    setModelData({ ...modelData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!modelData.name || !modelData.framework || !modelData.description) {
      toast.error("Name, Framework, and Description are required.");
      return;
    }

    setIsLoading(true);

    try {
      // Get current Firebase user
      const auth = getAuth();
      const currentUser = auth.currentUser;

      if (!currentUser) {
        toast.error("You must be logged in to deploy a model!");
        setIsLoading(false);
        return;
      }

      // Get Firebase ID token
      const idToken = await currentUser.getIdToken();

      // Prepare final data
      const finalData = {
        ...modelData,
        createdBy: user?.email || currentUser.email,
        createdAt: new Date().toISOString(),
      };

  // Axios POST with token in Authorization header
await axios.post(
  "http://localhost:3000/api/models/add-model",
  finalData,
  {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  }
);





      toast.success("🚀 AI Model successfully deployed!");

      // Reset form
      setModelData({
        name: "",
        framework: "",
        useCase: "",
        dataset: "",
        description: "",
        image: "",
      });

      navigate("/");
    } catch (err) {
      console.error("Error while adding model:", err);
      toast.error(
        `Deployment failed: ${err.response?.data?.error || err.message}`
      );
    } finally {
      setIsLoading(false);
    }
  };

  const InputField = ({
    icon: Icon,
    name,
    placeholder,
    required = false,
    type = "text",
  }) => (
    <div className="form-control">
      <div className="input-group">
        <span className="bg-indigo-500 text-white border-indigo-500">
          <Icon className="w-5 h-5" />
        </span>
        <input
          onChange={handleChange}
          value={modelData[name]}
          name={name}
          placeholder={placeholder}
          type={type}
          className="input input-bordered w-full focus:ring-indigo-500 focus:border-indigo-500"
          required={required}
        />
      </div>
    </div>
  );

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 font-sans p-4">
      {/* Background effects */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/30 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2 opacity-50 pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[150px] translate-x-1/2 translate-y-1/2 opacity-50 pointer-events-none animate-pulse-slow delay-500" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="w-full max-w-2xl mx-auto my-12 bg-white rounded-3xl shadow-2xl p-6 md:p-10 border border-gray-100 transform hover:shadow-3xl transition duration-300">
        <div className="text-center mb-8">
          <div className="badge badge-lg badge-primary badge-outline text-indigo-600 border-indigo-200 bg-indigo-50 mb-2">
            New Deployment
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800">
            <FiCpu className="inline-block mr-2 text-indigo-600 align-text-bottom" />
            Register AI Model
          </h2>
          <p className="text-gray-500 mt-2">
            Input the essential metadata for your new machine learning asset.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <h3 className="text-lg font-semibold text-gray-700 border-b pb-2 mb-4">
            Core Model Definition
          </h3>
          <InputField
            icon={FiFeather}
            name="name"
            placeholder="* Model Name (e.g., BERT, YOLOv8)"
            required
          />
          <InputField
            icon={FiCpu}
            name="framework"
            placeholder="* Framework (e.g., PyTorch, TensorFlow)"
            required
          />

          <h3 className="text-lg font-semibold text-gray-700 border-b pb-2 pt-4 mb-4">
            Usage & Dataset
          </h3>
          <InputField
            icon={FiFileText}
            name="useCase"
            placeholder="Use Case (e.g., NLP, Object Detection)"
          />
          <InputField
            icon={FiDatabase}
            name="dataset"
            placeholder="Dataset (e.g., ImageNet, WikiText)"
          />
          <InputField
            icon={FiDatabase}
            name="image"
            placeholder="Image URL (Diagram link, optional)"
            type="url"
          />

          <h3 className="text-lg font-semibold text-gray-700 border-b pb-2 pt-4 mb-4">
            Description
          </h3>
          <textarea
            onChange={handleChange}
            value={modelData.description}
            name="description"
            placeholder="* Detailed Description (Summary of function and architecture)"
            className="textarea textarea-bordered w-full h-32 focus:ring-indigo-500 focus:border-indigo-500 text-base"
            required
          ></textarea>

          <div className="pt-4">
            <button
              type="submit"
              className={`btn w-full text-white font-bold text-lg transition duration-300 
                ${
                  isLoading
                    ? "bg-indigo-400 cursor-not-allowed"
                    : "btn-primary bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-300"
                }`}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="loading loading-spinner loading-sm"></span>
                  Deploying Model...
                </>
              ) : (
                <>
                  <FiSend className="w-5 h-5" />
                  Finalize Model Registration
                </>
              )}
            </button>
          </div>
        </form>

        <p className="text-xs text-gray-400 mt-6 text-center">
          *Required fields. Created by: {user?.email || "Anonymous User"}.
        </p>
      </div>
    </div>
  );
};

export default AddModel;
