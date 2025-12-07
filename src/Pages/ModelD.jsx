import React from 'react';
import { Brain, Code, Aperture } from 'lucide-react';

const MOdelD = () => {
  return (
    <div className="relative w-full overflow-hidden bg-slate-950 font-sans">
      
      {/* --- Ambient Background Effects --- */}
      {/* Large glowing blob top left */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-50" />
      {/* Large glowing blob bottom right */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2 pointer-events-none opacity-50" />
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />


      {/* --- STATIC SECTION 1: ABOUT AI MODELS --- */}
      <section className="relative z-10 py-20 md:py-32 min-h-screen flex items-center justify-center">
        <div className="container mx-auto px-4 md:px-6 text-center">
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              The Power of AI Models
            </span>
          </h1>

          <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-16">
            AI Models are the computational engines of modern intelligence. They are complex mathematical structures, often built on Neural Networks, trained to recognize patterns and make predictions from vast datasets.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            
            {/* Feature Card 1: Neural Networks */}
            <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-800 backdrop-blur-sm transition duration-300 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-900/20">
              <div className="w-12 h-12 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center mx-auto mb-4">
                <Brain size={24} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Neural Networks</h3>
              <p className="text-sm text-slate-400">
                The core architecture of deep learning models, simulating biological neurons to process and classify intricate data layers.
              </p>
            </div>
            
            {/* Feature Card 2: Generative AI & LLMs */}
            <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-800 backdrop-blur-sm transition duration-300 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-900/20">
              <div className="w-12 h-12 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center mx-auto mb-4">
                <Code size={24} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Generative AI & LLMs</h3>
              <p className="text-sm text-slate-400">
                Models capable of generating human-like text, powering modern chatbots, virtual assistants, and content creation tools.
              </p>
            </div>
            
            {/* Feature Card 3: Computer Vision */}
            <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-800 backdrop-blur-sm transition duration-300 hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-900/20">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4">
                <Aperture size={24} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Computer Vision</h3>
              <p className="text-sm text-slate-400">
                Using Convolutional Neural Networks (CNNs) for tasks like image classification, facial recognition, and autonomous driving.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MOdelD;