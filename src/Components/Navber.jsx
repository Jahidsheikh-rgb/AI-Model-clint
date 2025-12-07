import React from "react";
import { Link } from "react-router";
import img from "../assets/logo_ModFlow.png";
import BTN from "./BTN";

const Navber = () => {
  const navitem = (
    <ul className="menu menu-horizontal px-1">
      <li>
        <Link to="/">Home</Link>
      </li>
      <li>
        <Link to="add-model">Add Model</Link>
      </li>
      <li>
        <Link to="AllModel">All Models</Link>
      </li>
    </ul>
  );
 
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {navitem}
          </ul>
        </div>
        <Link to="/" className="btn btn-ghost text-xl flex items-center gap-2">
          <img
            src={img}
            alt="ModFlow Logo"
            className="w-20 h-8 object-contain"
          />
          <span>ModFlow</span>
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">{navitem}</div>
      <div className="navbar-end">
       <BTN />
      </div>
    </div>
  );
};

export default Navber;
