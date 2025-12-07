import React from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../Firebase/firebase.config";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const SignbyG = ({ setError }) => {
  const navigate = useNavigate();

 const handleGoogleSignIn = () => {
  console.log("Google sign-in button clicked"); // check click
  setError(""); 
  signInWithPopup(auth, googleProvider)
    .then((result) => {
      console.log(result.user); // check user info
      toast.success(`Welcome ${result.user.displayName}`);
      navigate("/");
    })
    .catch((err) => {
      console.error("Google sign-in error:", err); // log full error
      setError(err.message); 
      toast.error(err.message);
    });
};


  return (
    <button
      onClick={handleGoogleSignIn}
      className="flex justify-center items-center gap-3 w-full bg-white border border-gray-300 px-5 py-2 rounded-lg shadow-md hover:shadow-lg transition"
    >
      <img
        src="https://developers.google.com/identity/images/g-logo.png"
        alt="Google"
        className="w-5 h-5"
      />
      <span>Sign in with Google</span>
    </button>
  );
};

export default SignbyG;
