"use client";
import React from "react";

interface Plot {
  _id: string;
  plotId: number;
  leasePrice: number;
}

export function LandRequestForm({ selectedPlot }: { selectedPlot: Plot | null }) {
  if (!selectedPlot) {
    return (
      <div className="p-8 rounded-3xl border border-white/5 bg-slate-900/20 text-slate-500 text-center italic">
        Please select an available plot on the map to begin.
      </div>
    );
  }

  return (
    <div className="bg-slate-900/40 p-8 rounded-3xl border border-white/5 space-y-6">
      <h3 className="text-emerald-400 font-bold text-sm uppercase">Application for Plot #{selectedPlot.plotId}</h3>
      
      <div>
        <label className="block text-sm font-medium text-slate-200 mb-2">Describe the land & purpose</label>
        <textarea 
          placeholder="Example: Vacant roadside plot intended for textile unit..."
          className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-slate-300 outline-none focus:border-emerald-500/50"
          rows={3}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-200 mb-2">Your quoted price (₹)</label>
        <input 
          type="number"
          placeholder={`Base Price: ₹${selectedPlot.leasePrice.toLocaleString()}`}
          className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-slate-300 outline-none focus:border-emerald-500/50"
        />
        <p className="text-[10px] text-slate-500 mt-2">The final decision rests with the government authority.</p>
      </div>

      <button className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold py-3 px-10 rounded-full transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]">
        Submit land request
      </button>
    </div>
  );
}