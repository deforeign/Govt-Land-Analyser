"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MapPicker } from "@/components/MapPicker";
import { LandRequestForm } from "@/components/LandRequestForm";

export default function UserDashboard() {
  const [plots, setPlots] = useState([]);
  const [selectedPlot, setSelectedPlot] = useState<any>(null);
  const router = useRouter();

  // Function to fetch latest data
  const loadData = async () => {
    try {
      const res = await fetch("/api/plots");
      const data = await res.json();
      if (Array.isArray(data)) {
        setPlots(data);
      }
    } catch (error) {
      console.error("Sync error:", error);
    }
  };

  useEffect(() => {
    loadData(); // Initial load

    // Polling: Refresh data every 5 seconds to catch Admin approvals
    const interval = setInterval(() => {
      loadData();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Handle successful submission
  const handleRefresh = () => {
    loadData(); // Update local state
    router.refresh(); // Tell Next.js to refresh server cache
  };

  return (
    <main className="max-w-6xl mx-auto p-6 space-y-10 min-h-screen">
      <section>
        <MapPicker 
          plots={plots} 
          selectedPlotId={selectedPlot?.plotId} 
          onSelect={setSelectedPlot} 
        />
      </section>
      
      <section>
        <LandRequestForm 
          selectedPlot={selectedPlot} 
          onSuccess={handleRefresh} 
        />
      </section>

      <div className="border-t border-white/5 pt-10">
        <h2 className="text-xl font-bold mb-4 text-slate-200">Your Applications</h2>
        <div className="bg-slate-900/40 p-6 rounded-3xl border border-white/5 text-slate-500 text-sm italic">
          Fetching your active requests...
        </div>
      </div>
    </main>
  );
}