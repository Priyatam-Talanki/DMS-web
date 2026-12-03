import React from "react";

export default function RouteLoading() {
  return (
    <div className="min-h-screen bg-surface relative">
      <div className="fixed top-0 inset-x-0 z-50 h-[3px] bg-steel-200 overflow-hidden">
        <div className="h-full w-1/3 bg-accent-500 animate-[pulse_0.6s_ease-in-out_infinite]" />
      </div>
    </div>
  );
}
