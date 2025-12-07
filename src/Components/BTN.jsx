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
        <>
          <Link to="/Login" className="btn mr-4">
            Log in
          </Link>
          <Link to="/Register" className="btn mr-4">
            Register
          </Link>
        </>
      ) : (
        <div className="dropdown dropdown-end">
          {/* Profile Image Button */}
          <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
            <div className="w-10 rounded-full">
              <img
                src={user.photoURL || "/default-avatar.png"}
                alt="User Avatar"
              />
            </div>
          </label>

          {/* Dropdown Menu */}
          <ul
            tabIndex={0}
            className="mt-3 p-2 shadow menu menu-compact dropdown-content bg-base-100 rounded-box w-52"
          >
            {/* User Info */}
            <li>
              <div className="flex flex-col px-2 py-1">
                <span className="font-bold">{user.displayName || "User"}</span>
                <span className="text-sm text-gray-500">{user.email}</span>
              </div>
            </li>
            <div className="divider my-0" />
            {/* Navigation Links */}
            <li>
              <Link to="/ModelPurchase">Model Purchase</Link>
            </li>
            <li>
              <Link to="/MyModels">My Models</Link>
            </li>
            <div className="divider my-0" />
            {/* Logout */}
            <li>
              <button onClick={handleLogout} className="w-full text-left">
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
