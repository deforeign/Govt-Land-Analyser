"use client";
import React, { useState, useEffect } from "react";
import { MapPicker } from "@/components/MapPicker";
import { LandRequestForm } from "@/components/LandRequestForm";

export default function UserDashboard() {
  const [plots, setPlots] = useState([]); // Initialized as empty array to avoid .map() error
  const [selectedPlot, setSelectedPlot] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch from your MongoDB API Route
    async function fetchPlots() {
      try {
        const res = await fetch("/api/plots");
        const data = await res.json();
        setPlots(data || []); // Ensure we set an array
      } catch (err) {
        console.error("Failed to fetch plots:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchPlots();
  }, []);

  return (
    <main className="min-h-screen p-6 md:p-12 space-y-12 max-w-6xl mx-auto">
      <section>
        <MapPicker 
          plots={plots} 
          selectedPlotId={selectedPlot?.plotId || null} 
          onSelect={setSelectedPlot} 
        />
      </section>

      <section className="grid grid-cols-1 gap-8">
        <LandRequestForm selectedPlot={selectedPlot} />
      </section>
      
      {/* "Your Applications" section would go here */}
    </main>
  );
}