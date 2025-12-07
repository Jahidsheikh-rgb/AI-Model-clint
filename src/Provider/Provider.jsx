import React, { createContext, useState, useEffect } from "react";
import app, { auth } from "../Firebase/Firebase.config";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  onAuthStateChanged,
  signOut,
  signInWithPopup,
} from "firebase/auth";
import { GoogleAuthProvider } from "firebase/auth/web-extension";

export const AuthContext = createContext();
//const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

const Provider = ({ children }) => {
  const [user, setUser] = useState(null);

 const createUser = (email, password) => {
    if (!email || !password) {
      return Promise.reject(new Error("Email and password are required"));
    }
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const login = (email, password) => {
    signInWithEmailAndPassword(auth, email, password);
  };

   const updateUserData = (name, photoURL) => {
    if (!auth.currentUser) {
      return Promise.reject(new Error("No user is logged in"));
    }

    const data = {};
    if (name) data.displayName = name;
    if (photoURL) data.photoURL = photoURL;

    if (Object.keys(data).length === 0) {
      return Promise.resolve(); // Nothing to update
    }

    return updateProfile(auth.currentUser, data);
  };

    const signInWithGoogle = () => {
    return signInWithPopup(auth, googleProvider);
  };


  const logout = () => {
    return signOut(auth);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth,(currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        createUser,
        updateUserData,
        login,
        logout,
        signInWithGoogle,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default Provider;
