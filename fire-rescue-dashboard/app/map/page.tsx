"use client";

import { MapPin } from "lucide-react";
import dynamic from "next/dynamic";

// ✅ Dynamic import, SSR disabled
const MapComponent = dynamic(() => import("../../components/MapComponent"), {
  ssr: false,
});

const MapPage = () => {
  return (
    <div className="w-full h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-red-500 to-orange-500 shadow-md">
        <div className="flex items-center gap-2 text-white font-semibold text-xl">
          <MapPin className="w-6 h-6" />
          <span>Map View</span>
        </div>
      </header>

      {/* Map */}
      <div className="flex-1">
        <MapComponent />
      </div>
    </div>
  );
};

export default MapPage;
