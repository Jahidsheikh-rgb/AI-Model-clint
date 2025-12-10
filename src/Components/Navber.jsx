import React from "react";
import { Link } from "react-router";
import img from "../assets/logo_ModFlow.png";
import BTN from "./BTN";

const Navber = () => {
  const navitem = (
    <ul className="menu menu-horizontal px-1 gap-4 font-sans text-lg font-semibold tracking-wide">
  <li>
    <Link
      className="hover:text-indigo-500 transition-colors duration-300"
      to="/"
    >
      Home
    </Link>
  </li>
  <li>
    <Link
      className="hover:text-indigo-500 transition-colors duration-300"
      to="add-model"
    >
      Add Model
    </Link>
  </li>
  <li>
    <Link
      className="hover:text-indigo-500 transition-colors duration-300"
      to="AllModel"
    >
      All Models
    </Link>
  </li>
</ul>

  );

  return (
    <div className="navbar bg-slate-900 text-white shadow-lg sticky top-0 z-50 px-4">
      <div className="navbar-start">
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="menu menu-compact dropdown-content bg-slate-800 rounded-xl shadow-xl mt-3 w-52 p-4 animate-slide-in"
          >
            {navitem}
          </ul>
        </div>
        <Link
          to="/"
          className="btn btn-ghost text-xl flex items-center gap-2 hover:scale-105 transition-transform duration-300"
        >
          <img src={img} alt="ModFlow Logo" className="w-24 h-10 object-contain" />
  <span className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 drop-shadow-lg">
  ModFlow
</span>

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
