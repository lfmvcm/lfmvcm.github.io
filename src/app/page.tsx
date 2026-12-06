import React, { Suspense } from "react";
import { PortfolioView } from "@/components/PortfolioView";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#060b14] text-slate-300 flex items-center justify-center font-mono text-sm">
          Cargando portafolio...
        </div>
      }
    >
      <PortfolioView />
    </Suspense>
  );
}
