import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../Provider/Provider";

const BTN = () => {
  const { user, logout } = useContext(AuthContext);

  const handleLogout = async () => {
    try {
      await logout();
      alert("Logged out successfully!");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <>
      {!user ? (
        <div className="flex gap-3">
          <Link
            to="/Login"
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors duration-300 shadow-md"
          >
            Log in
          </Link>
          <Link
            to="/Register"
            className="px-4 py-2 rounded-lg bg-green-500 text-white font-semibold hover:bg-green-600 transition-colors duration-300 shadow-md"
          >
            Register
          </Link>
        </div>
      ) : (
        <div className="dropdown dropdown-end relative">
          {/* Profile Avatar */}
          <label tabIndex={0} className="btn btn-ghost btn-circle avatar group">
            <div className="w-12 rounded-full ring-2 ring-indigo-500 ring-offset-2 group-hover:ring-indigo-400 transition-all duration-300 overflow-hidden">
              <img
                src={user.photoURL || "/default-avatar.png"}
                alt="User Avatar"
                className="object-cover w-full h-full"
              />
            </div>
          </label>

          {/* Dropdown Menu */}
          <ul
            tabIndex={0}
            className="dropdown-content mt-3 p-3 shadow-lg menu menu-compact text-gray-800 rounded-xl w-60 border border-gray-0 z-50 animate-fadeIn"
          >
            {/* User Info */}
            <li className="mb-2">
              <div className="flex flex-col px-2 py-1">
                <span className="font-semibold text-white ">{user.displayName || "User"}</span>
                <span className="text-sm text-white truncate">{user.email}</span>
              </div>
            </li>

            <div className="divider my-1" />

            {/* Navigation Links */}
            <li>
              <Link
                to={`/ModelPurchase/${user.email}`}
                className="px-2 py-1 rounded-lg text-white hover:bg-indigo-100 hover:text-indigo-600 transition-colors duration-200"
              >
                Model Purchase
              </Link>
            </li>
            <li>
              <Link
                to="/MyModels"
                className="px-2 py-1 rounded-lg text-white hover:bg-indigo-100 hover:text-indigo-600 transition-colors duration-200"
              >
                My Models
              </Link>
            </li>

            <div className="divider my-1" />

            {/* Logout */}
            <li>
              <button
                onClick={handleLogout}
                className="w-full text-left px-2 py-1 text-white rounded-lg hover:bg-red-100 hover:text-red-600 transition-colors duration-200"
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      )}
    </>
  );
};

export default BTN;
