import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../Provider/Provider";

const RecentData = () => {
   const { user } = useContext(AuthContext);
    const navigate = useNavigate();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/models/recent")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setUsers(data);
        } else {
          console.error("Backend did not return an array:", data);
          setUsers([]);
        }
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-start overflow-hidden bg-slate-950 font-sans p-4 space-y-6">
      {/* Ambient Background Effects */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/30 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2 opacity-50 pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[150px] translate-x-1/2 translate-y-1/2 opacity-50 pointer-events-none animate-pulse-slow delay-500" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      <header className="mb-10 text-center">
        <h1 className="text-5xl font-bold text-white mb-2">Recant Models</h1>
        <p className="text-indigo-400">Recant models are shown here</p>
      </header>

      {/* Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl z-10">
        {users.length === 0 ? (
          <p className="text-white text-lg col-span-full text-center">
            Loading models...
          </p>
        ) : (
          users.map((user) => {
            const {
              _id,
              name,
              framework,
              useCase,
              description,
              dataset,
              purchased,
              date,
              createdBy,
              image,
            } = user;

            return (
              <div
                key={_id}
                className="card bg-base-100 shadow-xl border border-gray-200 hover:shadow-2xl transition duration-300 w-full"
              >
                {/* Image Section */}
                <figure className="px-6 pt-6">
                  <div className="h-48 w-full bg-gray-100 rounded-lg flex items-center justify-center text-gray-500 overflow-hidden">
                    {image ? (
                      <img
                        src={image}
                        alt={`${name} diagram`}
                        className="object-cover w-full h-full"
                      />
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-12 h-12 text-gray-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 3v2m6-2v2M9 19v2m6-2v2M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
                        />
                      </svg>
                    )}
                  </div>
                </figure>

                {/* Body Section */}
                <div className="card-body items-center text-center p-6">
                  <h2 className="card-title text-2xl font-bold text-indigo-700 mb-2">
                    {name}
                  </h2>

                  {/* Framework & Use Case Tags */}
                  <div className="flex flex-wrap justify-center gap-2 mb-3">
                    <div className="badge badge-lg bg-blue-100 text-blue-800 font-medium">
                      {framework}
                    </div>
                    <div className="badge badge-lg bg-purple-100 text-purple-800 font-medium">
                      {useCase}
                    </div>
                  </div>

                  {/* Description */}
                  <p
                    className="text-gray-600 line-clamp-3 h-16 text-sm"
                    title={description}
                  >
                    {description}
                  </p>

                  {/* Metadata Grid */}
                  <div className="w-full text-left mt-4 text-xs space-y-2 border-t pt-3">
                    <p className="flex items-center text-gray-700">
                      <span className="font-semibold w-24">Dataset:</span>{" "}
                      {dataset}
                    </p>
                    <p className="flex items-center text-gray-700">
                      <span className="font-semibold w-24">Purchased:</span>{" "}
                      {purchased || 0} times
                    </p>
                    <p className="flex items-center text-gray-700">
                      <span className="font-semibold w-24">Created:</span>{" "}
                      {date}
                    </p>
                    <p className="text-gray-500 truncate mt-1">
                      <span className="font-semibold">By:</span> {createdBy}
                    </p>
                  </div>

                  <div className="card-actions w-full mt-4">
                    {user?.email ? (
                      <Link
                        to={`/AllModel/${_id}`}
                        className="btn btn-block btn-sm btn-primary bg-indigo-600 hover:bg-indigo-700 mt-2"
                      >
                        View Details
                      </Link>
                    ) : (
                      <button
                        onClick={() => navigate("/Login")}
                        className="btn btn-block btn-sm btn-primary bg-indigo-600 hover:bg-indigo-700 mt-2"
                      >
                        View Details
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default RecentData;
