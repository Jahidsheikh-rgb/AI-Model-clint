import React, { useEffect, useState } from 'react';
import { Cloud, Zap, Cpu, Calendar, Tag, User, Code, Database, XCircle } from 'lucide-react';
import ViewDetails from './ViewDetails';

export default function MyModels() {
    const [models, setModels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch("http://localhost:3000/api/models/all")
            .then(async (res) => {
                if (!res.ok) throw new Error("Failed to fetch");
                return res.json();
            })
            .then((data) => setModels(data))
            .catch(() => setError("Unable to connect to backend server"))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="relative w-full min-h-screen flex items-start justify-center overflow-hidden bg-slate-950 font-sans p-4">

            {/* 🔆 Animated Background Effects */}
            <style jsx="true">{`
                @keyframes pulse-slow {
                    0%, 100% { opacity: 0.5; }
                    50% { opacity: 0.8; }
                }
                .animate-pulse-slow {
                    animation: pulse-slow 8s infinite ease-in-out;
                }
            `}</style>

            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/30 rounded-full blur-[150px] opacity-50 animate-pulse-slow" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[150px] opacity-50 animate-pulse-slow" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

            {/* MAIN CONTENT */}
            <div className="z-10 w-full max-w-6xl pt-12">

                {/* Header */}
                <header className="mb-10 text-center">
                    <h1 className="text-5xl font-bold text-white mb-2">Model Registry</h1>
                    <p className="text-indigo-400">Browse and manage AI models</p>
                </header>

                {/* LOADING VIEW */}
                {loading && (
                    <div className="flex flex-col items-center justify-center py-20">
                        <Cpu className="w-10 h-10 animate-spin text-indigo-500" />
                        <p className="text-white mt-3 text-lg">Loading Model Registry...</p>
                    </div>
                )}

                {/* ERROR VIEW */}
                {error && (
                    <div className="flex flex-col items-center justify-center py-20 bg-slate-800 border border-red-500 rounded-xl">
                        <XCircle className="w-12 h-12 text-red-500 mb-3" />
                        <p className="text-red-400 font-semibold">{error}</p>
                        <p className="text-slate-400 text-sm">Please make sure server is running</p>
                    </div>
                )}

                {/* EMPTY VIEW */}
                {!loading && !error && models.length === 0 && (
                    <p className="text-white text-center text-lg py-20">No models found...</p>
                )}

                {/* DATA GRID */}
                <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                    {models.map((model) => {
                        const { _id, name, framework, useCase, description, dataset, purchased, date, createdBy, image } = model;
                        const imgSrc = image;

                        return (
                            <div key={_id} className="bg-slate-900 border border-slate-700 rounded-xl p-6 shadow-lg hover:border-indigo-500 transition flex flex-col">

                                {/* Top Section */}
                                <div className="flex items-center justify-between">
                                    <div className="flex gap-3 items-center">
                                        <img src={imgSrc} alt="" className="w-10 h-10 rounded-lg object-cover" />

                                        <h2 className="text-white font-semibold">{name}</h2>
                                    </div>

                                    <span className={`px-3 py-1 text-xs rounded-full shadow-md 
                                        ${purchased ? "bg-indigo-600 text-white" : "bg-gray-700 text-gray-300"}`}>
                                        {purchased ? "Active" : "Sandbox"}
                                    </span>
                                </div>

                                {/* Description */}
                                <p className="text-slate-400 mt-4 mb-4 line-clamp-3">{description}</p>

                                <div className="grid grid-cols-2 gap-y-3 text-sm text-slate-300 border-t border-slate-700 pt-3">
                                    <p className="flex items-center"><Code className="w-4 h-4 mr-2 text-indigo-400" />{framework}</p>
                                    <p className="flex items-center"><Tag className="w-4 h-4 mr-2 text-indigo-400" />{useCase}</p>
                                    <p className="flex items-center"><Calendar className="w-4 h-4 mr-2 text-indigo-400" />{date}</p>
                                    <p className="flex items-center"><Database className="w-4 h-4 mr-2 text-indigo-400" />{dataset}</p>
                                </div>

                                {/* FOOTER */}
                                <div className="mt-4 flex justify-between items-center border-t border-slate-700 pt-3">
                                    <p className="text-xs text-slate-400"><User className="w-3 h-3 inline mr-1" />{createdBy}</p>

                                    <button
                                        className="px-3 py-1 text-sm bg-indigo-600 hover:bg-indigo-700 text-white rounded-md flex items-center gap-1"
                                    >
                                        <Cpu className="w-4 h-4" />
                                        Run
                                    </button>

                                    <ViewDetails/>
                                </div>

                            </div>
                        );
                    })}
                </div>

            </div>
        </div>
    );
}
