import React, { useContext, useState } from 'react';
import { ArrowRight, Zap, Shield, Cpu, Sparkles } from 'lucide-react';
import { AuthContext } from '../Provider/Provider';
import { useNavigate } from 'react-router';

const GetStarted = () => {

   const { user } = useContext(AuthContext);
    const navigate = useNavigate();
  const [hoveredFeature, setHoveredFeature] = useState(null);

  const features = [
    { id: 1, icon: <Zap size={20} />, label: "Instant Deploy", color: "text-yellow-400", bg: "bg-yellow-400/10" },
    { id: 2, icon: <Shield size={20} />, label: "Enterprise Security", color: "text-emerald-400", bg: "bg-emerald-400/10" },
    { id: 3, icon: <Cpu size={20} />, label: "Scalable GPU", color: "text-purple-400", bg: "bg-purple-400/10" },
  ];

  return (
    <section className="relative w-full min-h-[600px] flex items-center justify-center overflow-hidden bg-slate-950 py-20 font-sans">
      
      
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      {/* Large glowing blob bottom right */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2 pointer-events-none" />
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* --- Left Column: Text & CTA --- */}
          <div className="flex-1 text-center lg:text-left space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 text-slate-300 text-sm font-medium backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              ModFlow v2.0 is live
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              Orchestrate your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-gradient-x">
                AI Infrastructure
              </span>
            </h2>

            <p className="text-lg text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Stop wrestling with servers. Join thousands of developers using ModFlow to build, deploy, and scale machine learning models in seconds, not days.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              {user?.email ? (
              <button 
               onClick={() => navigate("/AllModel")}
              className="group relative w-full sm:w-auto px-8 py-4 bg-white text-slate-950 font-bold rounded-xl overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.5)]">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-purple-100 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative flex items-center justify-center gap-2">
                  Get Started Free
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </span>
              </button>):(
                <button 
                 onClick={() => navigate("/Login")}
                className="group relative w-full sm:w-auto px-8 py-4 bg-white text-slate-950 font-bold rounded-xl overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.5)]">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-purple-100 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative flex items-center justify-center gap-2">
                  Get Started Free
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </span>
              </button>

              )};
              
              {/* <button className="w-full sm:w-auto px-8 py-4 text-white font-medium rounded-xl border border-slate-700 hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
                Log In
              </button> */}
            </div>

            <div className="pt-4 flex items-center justify-center lg:justify-start gap-6 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1,2,3].map((i) => (
                    <div key={i} className={`w-6 h-6 rounded-full border-2 border-slate-950 bg-slate-700 overflow-hidden`}>
                       <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" className="w-full h-full object-cover opacity-80" />
                    </div>
                  ))}
                </div>
                <span>10k+ Builders</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-slate-700" />
              <div>No credit card required</div>
            </div>
          </div>

          {/* --- Right Column: Interactive Visual --- */}
          <div className="flex-1 w-full max-w-[500px] lg:max-w-none perspective-1000">
            {/* The "Card" Container */}
            <div className="relative group/card transform transition-all duration-500 hover:rotate-y-[-5deg] hover:rotate-x-[5deg] preserve-3d">
              
              {/* Decorative back glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-30 group-hover/card:opacity-60 transition duration-500" />
              
              {/* Main Card */}
              <div className="relative bg-slate-900/90 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 sm:p-8 shadow-2xl">
                
                {/* Header of the mock app */}
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                      <Sparkles className="text-white w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-white font-semibold">ModFlow Dashboard</div>
                      <div className="text-xs text-slate-400">System Operational</div>
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/50" />
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-4">
                  {features.map((feature) => (
                    <div 
                      key={feature.id}
                      onMouseEnter={() => setHoveredFeature(feature.id)}
                      onMouseLeave={() => setHoveredFeature(null)}
                      className={`
                        group flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 cursor-default
                        ${hoveredFeature === feature.id 
                          ? 'bg-slate-800 border-slate-600 translate-x-2 shadow-lg' 
                          : 'bg-slate-900/50 border-slate-800/50'}
                      `}
                    >
                      <div className={`p-2.5 rounded-lg ${feature.bg} ${feature.color}`}>
                        {feature.icon}
                      </div>
                      <div className="flex-1">
                        <div className="text-slate-200 font-medium">{feature.label}</div>
                        <div className="text-xs text-slate-500 mt-0.5">Automated workflow optimization</div>
                      </div>
                      <div className={`
                        w-1.5 h-1.5 rounded-full transition-all duration-300
                        ${hoveredFeature === feature.id ? 'bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)]' : 'bg-slate-700'}
                      `} />
                    </div>
                  ))}
                </div>

                {/* Bottom Stats Mockup */}
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-800">
                    <div className="text-xs text-slate-500 mb-1">Total Requests</div>
                    <div className="text-xl font-bold text-white">2.4M</div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-800">
                    <div className="text-xs text-slate-500 mb-1">Avg Latency</div>
                    <div className="text-xl font-bold text-emerald-400">12ms</div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default GetStarted; 