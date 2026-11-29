import React from "react";

export default function RouteLoading() {
  return (
    <div className="min-h-screen bg-[#07090E] relative">
      <div className="fixed top-0 inset-x-0 z-50 h-[2px] bg-white/10 overflow-hidden">
        <div className="h-full w-1/3 bg-accent-500 animate-[pulse_0.6s_ease-in-out_infinite]" />
      </div>
    </div>
  );
}
