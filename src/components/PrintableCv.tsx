"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Printer } from "lucide-react";
import {
  EDUCATION,
  EXPERIENCES,
  FOCUS_PROFILES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type FocusId,
} from "@/data/portfolio";

const VALID_FOCUSES: FocusId[] = ["all", "backend", "datos", "ia", "erp"];

export function PrintableCv() {
  const searchParams = useSearchParams();
  const initialFocus = useMemo<FocusId>(() => {
    const param = searchParams.get("focus") as FocusId | null;
    return param && VALID_FOCUSES.includes(param) ? param : "all";
  }, [searchParams]);

  const [focus, setFocus] = useState<FocusId>(initialFocus);

  useEffect(() => {
    setFocus(initialFocus);
  }, [initialFocus]);

  const activeProfile =
    FOCUS_PROFILES.find((f) => f.id === focus) ?? FOCUS_PROFILES[0];

  const featuredProjects = PROJECTS.filter((p) => p.status !== "roadmap");

  return (
    <div className="min-h-screen bg-slate-950 py-6 px-4 print:bg-white print:p-0">
      {/* Control Toolbar (hidden on print) */}
      <div className="no-print max-w-[850px] mx-auto mb-5 rounded-xl border border-slate-800 bg-slate-900/90 p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href={focus === "all" ? "/" : `/?focus=${focus}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver al portafolio
          </Link>
          <span className="text-slate-700">|</span>
          <div className="flex flex-wrap gap-1.5">
            {FOCUS_PROFILES.map((fp) => (
              <button
                key={fp.id}
                type="button"
                onClick={() => setFocus(fp.id)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                  focus === fp.id
                    ? "bg-teal-500 text-slate-950 font-bold"
                    : "bg-slate-800 text-slate-300 hover:text-white"
                }`}
              >
                {fp.shortLabel}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition-colors"
        >
          <Printer className="w-4 h-4" />
          Imprimir / Guardar PDF
        </button>
      </div>

      {/* Printable Resume Sheet */}
      <article className="max-w-[850px] mx-auto bg-white text-slate-800 rounded-xl shadow-2xl p-8 sm:p-10 print:shadow-none print:rounded-none print:p-0 print:max-w-none">
        {/* Header */}
        <header className="text-center border-b-2 border-[#0A3871] pb-3 mb-4">
          <h1 className="text-2xl font-extrabold text-[#0A3871] tracking-tight">
            {PROFILE.name.toUpperCase()}
          </h1>
          <p className="text-sm font-bold text-[#1E5A96] mt-0.5">
            {activeProfile.headline}
          </p>
          <p className="text-xs text-slate-600 mt-1.5">
            {PROFILE.location} ({PROFILE.modality}) · {PROFILE.email} ·{" "}
            <a
              href={PROFILE.linkedin}
              className="text-[#0A3871] font-semibold underline"
            >
              linkedin.com/in/luis-felipe-valenzuela
            </a>{" "}
            ·{" "}
            <a
              href={PROFILE.github}
              className="text-[#0A3871] font-semibold underline"
            >
              github.com/lfmvcm
            </a>{" "}
            ·{" "}
            <a
              href="https://lfmvcm.github.io"
              className="text-[#0A3871] font-semibold underline"
            >
              lfmvcm.github.io
            </a>
          </p>
        </header>

        {/* Summary */}
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#0A3871] border-b border-[#0A3871] pb-0.5 mb-2">
            Perfil Profesional
          </h2>
          <p className="text-xs leading-relaxed text-slate-700 text-justify">
            {activeProfile.summary} Formación en Programación Computacional (IP
            CIISA), cursando Ingeniería en Informática (IP San Sebastián) y
            certificado internacional Red Hat System Administration I (RH124
            v9.3).
          </p>
        </section>

        {/* Skills */}
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#0A3871] border-b border-[#0A3871] pb-0.5 mb-2">
            Competencias Técnicas &amp; Stack
          </h2>
          <ul className="space-y-1 text-xs text-slate-700">
            {SKILL_GROUPS.map((group) => (
              <li key={group.id}>
                <strong className="text-slate-900">{group.title}:</strong>{" "}
                {group.skills.join(" · ")}.
              </li>
            ))}
          </ul>
        </section>

        {/* Projects */}
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#0A3871] border-b border-[#0A3871] pb-0.5 mb-2">
            Proyectos Técnicos &amp; Casos Destacados
          </h2>
          <ul className="space-y-1.5 text-xs text-slate-700">
            {featuredProjects.map((proj) => (
              <li key={proj.id}>
                <strong className="text-slate-900">{proj.title}</strong>{" "}
                <span className="text-slate-500">({proj.statusLabel})</span>:{" "}
                {proj.summary}
              </li>
            ))}
          </ul>
        </section>

        {/* Experience */}
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#0A3871] border-b border-[#0A3871] pb-0.5 mb-2">
            Experiencia Profesional
          </h2>
          <div className="space-y-3">
            {EXPERIENCES.map((exp) => (
              <div key={`${exp.company}-${exp.period}`} className="break-inside-avoid">
                <div className="flex justify-between items-baseline gap-2">
                  <h3 className="text-xs font-bold text-slate-900">
                    {exp.role}{" "}
                    <span className="text-[#0A3871]">| {exp.company}</span>
                  </h3>
                  <span className="text-[11px] italic text-slate-500 shrink-0">
                    {exp.period}
                  </span>
                </div>
                <ul className="list-disc pl-4 mt-1 space-y-0.5 text-xs text-slate-700">
                  {exp.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section>
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#0A3871] border-b border-[#0A3871] pb-0.5 mb-2">
            Educación &amp; Certificaciones
          </h2>
          <ul className="space-y-1 text-xs text-slate-700">
            {EDUCATION.map((edu) => (
              <li
                key={edu.title}
                className="flex justify-between items-baseline gap-3"
              >
                <span>
                  <strong className="text-slate-900">{edu.title}</strong> —{" "}
                  {edu.institution}
                </span>
                <span className="text-[11px] italic text-slate-500 shrink-0">
                  {edu.period}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
