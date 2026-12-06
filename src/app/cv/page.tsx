import React, { Suspense } from "react";
import type { Metadata } from "next";
import { PrintableCv } from "@/components/PrintableCv";

export const metadata: Metadata = {
  title: "CV Imprimible | Luis Felipe Muñoz Valenzuela",
  description:
    "Currículum vitae imprimible de Luis Felipe Muñoz Valenzuela adaptable por enfoque técnico.",
};

export default function CvPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-950 text-slate-300 flex items-center justify-center font-mono text-sm">
          Cargando CV...
        </div>
      }
    >
      <PrintableCv />
    </Suspense>
  );
}
