"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Award,
  Bot,
  Briefcase,
  Check,
  Code2,
  Copy,
  Cpu,
  Database,
  ExternalLink,
  FileText,
  GitBranch,
  GraduationCap,
  Layers,
  Link2,
  Mail,
  MapPin,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import {
  BLUEPRINTS,
  EDUCATION,
  EXPERIENCES,
  FOCUS_PROFILES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type BlueprintItem,
  type FocusId,
} from "@/data/portfolio";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";

const VALID_FOCUSES: FocusId[] = ["all", "backend", "datos", "ia", "erp"];

function SkillIcon({ name }: { name: "server" | "database" | "layers" | "bot" | "terminal" }) {
  const cls = "w-5 h-5 text-teal-400";
  switch (name) {
    case "server":
      return <Server className={cls} />;
    case "database":
      return <Database className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "bot":
      return <Bot className={cls} />;
    case "terminal":
      return <Terminal className={cls} />;
  }
}

export function PortfolioView() {
  const searchParams = useSearchParams();
  const initialFocus = useMemo<FocusId>(() => {
    const param = searchParams.get("focus") as FocusId | null;
    return param && VALID_FOCUSES.includes(param) ? param : "all";
  }, [searchParams]);

  const [focus, setFocus] = useState<FocusId>(initialFocus);
  const [activeBlueprint, setActiveBlueprint] =
    useState<BlueprintItem["id"]>("multi-erp-sii");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setFocus(initialFocus);
  }, [initialFocus]);

  const activeProfile =
    FOCUS_PROFILES.find((f) => f.id === focus) ?? FOCUS_PROFILES[0];

  const handleSelectFocus = (nextFocus: FocusId) => {
    setFocus(nextFocus);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (nextFocus === "all") {
        url.searchParams.delete("focus");
      } else {
        url.searchParams.set("focus", nextFocus);
      }
      window.history.replaceState({}, "", url.toString());
    }
  };

  const handleCopyFocusLink = async () => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.hash = "";
    if (focus === "all") {
      url.searchParams.delete("focus");
    } else {
      url.searchParams.set("focus", focus);
    }
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleOpenBlueprint = (blueprintId: BlueprintItem["id"]) => {
    setActiveBlueprint(blueprintId);
    const el = document.getElementById("arquitectura");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const activeProjects = useMemo(() => {
    const core = PROJECTS.filter((p) => p.status !== "roadmap");
    if (focus === "all") return core;
    return [...core].sort((a, b) => {
      const aMatch = a.focuses.includes(focus) ? 1 : 0;
      const bMatch = b.focuses.includes(focus) ? 1 : 0;
      return bMatch - aMatch;
    });
  }, [focus]);

  const roadmapProjects = useMemo(
    () => PROJECTS.filter((p) => p.status === "roadmap"),
    []
  );

  const currentBlueprint =
    BLUEPRINTS.find((b) => b.id === activeBlueprint) ?? BLUEPRINTS[0];

  return (
    <div className="min-h-screen bg-[#060b14] text-slate-200 relative overflow-x-clip">
      {/* Ambient Background */}
      <div className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-60" />
      <div className="pointer-events-none fixed -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-teal-500/10 blur-[130px]" />
      <div className="pointer-events-none fixed top-[40%] -right-40 w-[500px] h-[500px] rounded-full bg-sky-500/10 blur-[130px]" />

      {/* Top Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#060b14]/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#inicio" className="flex items-center gap-3 group">
            <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-teal-500 to-sky-500 text-slate-950 font-mono font-bold text-sm flex items-center justify-center shadow-lg shadow-teal-500/20 group-hover:scale-105 transition-transform">
              {PROFILE.monogram}
            </span>
            <div className="leading-tight">
              <span className="block font-bold text-sm text-white">
                {PROFILE.shortName}
              </span>
              <span className="block font-mono text-[11px] text-teal-400">
                Integrations · Data · AI
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-400">
            <a href="#proyectos" className="hover:text-white transition-colors">
              Proyectos
            </a>
            <a href="#arquitectura" className="hover:text-white transition-colors">
              Arquitectura
            </a>
            <a href="#stack" className="hover:text-white transition-colors">
              Stack
            </a>
            <a href="#trayectoria" className="hover:text-white transition-colors">
              Trayectoria
            </a>
            <a href="#contacto" className="hover:text-white transition-colors">
              Contacto
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
              aria-label="GitHub"
              title="GitHub (lfmvcm)"
            >
              <GitBranch className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-800 bg-slate-900/70 text-xs font-semibold text-slate-200 hover:text-white hover:border-sky-500/50 transition-colors"
            >
              LinkedIn
              <ArrowUpRight className="w-3.5 h-3.5 text-sky-400" />
            </a>
            <Link
              href={focus === "all" ? "/cv" : `/cv?focus=${focus}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition-colors shadow-md shadow-teal-500/20"
            >
              <FileText className="w-3.5 h-3.5" />
              CV Imprimible
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pb-24">
        {/* HERO SECTION */}
        <section id="inicio" className="pt-12 sm:pt-16 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex flex-wrap items-center gap-2.5 text-xs">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {PROFILE.availability}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-slate-800 bg-slate-900/80 text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-teal-400" />
                  {PROFILE.location} · {PROFILE.modality}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
                {PROFILE.name}
              </h1>

              <p className="text-lg sm:text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-sky-300 to-cyan-200">
                {activeProfile.headline}
              </p>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                {activeProfile.summary}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {activeProfile.highlightPills.map((pill) => (
                  <span
                    key={pill}
                    className="px-2.5 py-1 rounded-md bg-slate-900/90 border border-slate-800 text-xs font-mono text-slate-300"
                  >
                    {pill}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#proyectos"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm transition-colors shadow-lg shadow-teal-500/20"
                >
                  <Code2 className="w-4 h-4" />
                  Ver Proyectos &amp; Código
                </a>
                <a
                  href="#arquitectura"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-700 bg-slate-900/80 hover:border-teal-500/50 text-slate-100 font-semibold text-sm transition-colors"
                >
                  <Cpu className="w-4 h-4 text-teal-400" />
                  Casos de Arquitectura
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-800/80 text-slate-300 text-sm font-medium transition-colors"
                >
                  github.com/lfmvcm
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Portrait & Verified Credentials Card */}
            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-slate-800/90 bg-slate-900/70 backdrop-blur-sm p-5 shadow-2xl">
                <div className="flex items-center gap-4 pb-4 border-b border-slate-800">
                  <div className="relative shrink-0">
                    <img
                      src="/avatar.png"
                      alt={PROFILE.name}
                      className="w-20 h-20 rounded-xl object-cover border-2 border-teal-500/40 shadow-lg"
                    />
                    <span
                      className="absolute -bottom-1.5 -right-1.5 px-1.5 py-0.5 rounded-md bg-teal-500 text-slate-950 font-mono text-[10px] font-bold shadow"
                      title="Red Hat RH124 Certificado"
                    >
                      RH124
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-teal-400 uppercase tracking-wider">
                      Perfil Verificable
                    </p>
                    <p className="font-bold text-white text-sm mt-0.5 truncate">
                      Ing. en Informática (IPSS)
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Programador Computacional (CIISA)
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-4">
                  {PROFILE.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl bg-[#060b14]/80 border border-slate-800/80 p-3"
                    >
                      <div className="font-mono font-bold text-base text-teal-300">
                        {m.value}
                      </div>
                      <div className="text-[11px] text-slate-400 leading-snug mt-0.5">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* INTERACTIVE HYBRID PROFILE LENS SWITCHER */}
          <div className="mt-10 rounded-2xl border border-slate-800/90 bg-slate-900/60 backdrop-blur-sm p-4 sm:p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-teal-400" />
                <span className="text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold">
                  Selector de Enfoque Híbrido
                </span>
                <span className="hidden sm:inline text-xs text-slate-500">
                  — adapta el énfasis del portafolio al rol que estás evaluando
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyFocusLink}
                className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3 py-1.5 rounded-lg border border-slate-700/80 bg-slate-950/70 hover:border-teal-500/50 text-xs text-slate-300 hover:text-white transition-colors"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Enlace copiado
                  </>
                ) : (
                  <>
                    <Link2 className="w-3.5 h-3.5 text-teal-400" />
                    Copiar enlace de esta vista
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {FOCUS_PROFILES.map((item) => {
                const isActive = focus === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectFocus(item.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all border ${
                      isActive
                        ? "bg-teal-500/15 border-teal-400 text-teal-200 shadow-sm shadow-teal-500/20"
                        : "bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* PROJECTS & CASE STUDIES */}
        <section id="proyectos" className="pt-12 scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-teal-400 mb-1.5">
                01 · Proof of Work &amp; Casos de Estudio
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Proyectos y Sistemas Construidos
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md">
              Código público verificado con CI y casos de estudio de sistemas
              corporativos reales documentados sin exponer datos confidenciales.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {activeProjects.map((project) => {
              const isHighlighted =
                focus === "all" || project.focuses.includes(focus);
              return (
                <article
                  key={project.id}
                  className={`flex flex-col rounded-2xl border p-6 transition-all ${
                    isHighlighted
                      ? "border-slate-700/90 bg-slate-900/75 hover:border-teal-500/50 shadow-xl"
                      : "border-slate-800/60 bg-slate-900/35 opacity-70"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold border ${
                        project.status === "open-source"
                          ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
                          : "bg-sky-500/10 text-sky-300 border-sky-500/30"
                      }`}
                    >
                      {project.status === "open-source" ? (
                        <ShieldCheck className="w-3.5 h-3.5" />
                      ) : (
                        <Layers className="w-3.5 h-3.5" />
                      )}
                      {project.statusLabel}
                    </span>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:border-teal-500/50 transition-colors"
                        aria-label={`Ver código de ${project.title}`}
                        title="Abrir en GitHub"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-white leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs text-teal-400 font-medium mt-1">
                    {project.subtitle}
                  </p>

                  {project.ciBadgeUrl && (
                    <div className="mt-3">
                      <a
                        href={`${project.repoUrl}/actions`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block"
                      >
                        <img
                          src={project.ciBadgeUrl}
                          alt="Estado de GitHub Actions CI"
                          className="h-5 rounded"
                        />
                      </a>
                    </div>
                  )}

                  <p className="text-sm text-slate-300 leading-relaxed mt-3">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs text-slate-400 flex-1">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <span className="text-teal-400 mt-0.5">▸</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {project.metrics && (
                    <div className="grid grid-cols-3 gap-2 mt-5 pt-4 border-t border-slate-800/80">
                      {project.metrics.map((m) => (
                        <div key={m.label}>
                          <div className="font-mono text-xs font-bold text-slate-100">
                            {m.value}
                          </div>
                          <div className="text-[10px] text-slate-500">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-slate-950/90 border border-slate-800 text-[11px] font-mono text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 mt-5 pt-4 border-t border-slate-800/80">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-500/15 hover:bg-teal-500/25 border border-teal-500/30 text-teal-200 text-xs font-semibold transition-colors"
                      >
                        <GitBranch className="w-3.5 h-3.5" />
                        Ver Código
                      </a>
                    )}
                    {project.blueprintId && (
                      <button
                        type="button"
                        onClick={() => handleOpenBlueprint(project.blueprintId!)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 hover:border-sky-500/50 bg-slate-950/70 text-slate-200 text-xs font-semibold transition-colors"
                      >
                        <Cpu className="w-3.5 h-3.5 text-sky-400" />
                        Ver Arquitectura
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Roadmap / Next Open Source Releases */}
          {roadmapProjects.length > 0 && (
            <div className="mt-8 rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <Bot className="w-4 h-4 text-sky-400" />
                  <h3 className="text-sm font-bold text-white">
                    Roadmap Open Source en Construcción
                  </h3>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  Próximos repos públicos en github.com/lfmvcm
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {roadmapProjects.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-800/90 bg-[#060b14]/70 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-bold text-sm text-white">
                        {item.title}
                      </h4>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-amber-500/10 text-amber-300 border border-amber-500/30">
                        En desarrollo
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                      {item.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {item.stack.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* INTERACTIVE ARCHITECTURE BLUEPRINTS */}
        <section id="arquitectura" className="pt-20 scroll-mt-20">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-teal-400 mb-1.5">
              02 · Diseño de Sistemas
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Arquitectura en Acción
            </h2>
            <p className="text-sm text-slate-400 mt-1 max-w-2xl">
              Blueprints reales que muestran cómo conecto ERPs, bases de datos,
              validaciones normativas y automatización con criterios de
              resiliencia y mantenibilidad.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-5">
            {BLUEPRINTS.map((bp) => {
              const active = bp.id === activeBlueprint;
              return (
                <button
                  key={bp.id}
                  type="button"
                  onClick={() => setActiveBlueprint(bp.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                    active
                      ? "bg-sky-500/15 border-sky-400 text-sky-200"
                      : "bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                  }`}
                >
                  {bp.title}
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-7 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-slate-800">
              <h3 className="text-lg sm:text-xl font-bold text-white">
                {currentBlueprint.title}
              </h3>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-teal-500/10 text-teal-300 border border-teal-500/30">
                {currentBlueprint.badge}
              </span>
            </div>

            <div className="my-6 rounded-xl border border-slate-800/90 bg-[#050911] p-3 sm:p-5 overflow-x-auto">
              <ArchitectureDiagram id={currentBlueprint.id} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="rounded-xl bg-[#060b14]/80 border border-slate-800 p-4">
                <p className="font-mono text-[11px] text-slate-400 uppercase mb-1.5">
                  Contexto
                </p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {currentBlueprint.context}
                </p>
              </div>
              <div className="rounded-xl bg-[#060b14]/80 border border-slate-800 p-4">
                <p className="font-mono text-[11px] text-amber-400 uppercase mb-1.5">
                  Desafío Técnico
                </p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {currentBlueprint.challenge}
                </p>
              </div>
              <div className="rounded-xl bg-[#060b14]/80 border border-slate-800 p-4">
                <p className="font-mono text-[11px] text-emerald-400 uppercase mb-1.5">
                  Solución Aplicada
                </p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {currentBlueprint.solution}
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-teal-500/5 border border-teal-500/20 p-4">
              <p className="font-mono text-xs text-teal-300 font-semibold uppercase mb-2.5">
                Decisiones Clave de Ingeniería
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300">
                {currentBlueprint.decisions.map((d) => (
                  <li key={d} className="flex gap-2">
                    <span className="text-teal-400">✓</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* TECH STACK MATRIX */}
        <section id="stack" className="pt-20 scroll-mt-20">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-teal-400 mb-1.5">
              03 · Capacidades Técnicas
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Stack Tecnológico &amp; Dominio
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SKILL_GROUPS.map((group) => {
              const highlighted =
                focus === "all" || group.focuses.includes(focus);
              return (
                <div
                  key={group.id}
                  className={`rounded-2xl border p-5 transition-all ${
                    highlighted
                      ? "border-slate-700/90 bg-slate-900/75 shadow-lg"
                      : "border-slate-800/60 bg-slate-900/35 opacity-65"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
                      <SkillIcon name={group.icon} />
                    </div>
                    <h3 className="font-bold text-white text-sm sm:text-base">
                      {group.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg bg-[#060b14]/90 border border-slate-800 text-xs text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* PROFESSIONAL EXPERIENCE */}
        <section id="trayectoria" className="pt-20 scroll-mt-20">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-teal-400 mb-1.5">
              04 · Trayectoria Real
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Experiencia Profesional (+10 Años)
            </h2>
          </div>

          <div className="relative space-y-5 before:hidden sm:before:block before:absolute before:left-[19px] before:top-3 before:bottom-3 before:w-px before:bg-slate-800">
            {EXPERIENCES.map((exp) => {
              const highlighted =
                focus === "all" || exp.focuses.includes(focus);
              return (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className={`relative sm:pl-12 transition-opacity ${
                    highlighted ? "opacity-100" : "opacity-60"
                  }`}
                >
                  <div className="hidden sm:flex absolute left-0 top-5 w-10 h-10 rounded-xl border border-slate-700 bg-slate-900 items-center justify-center text-teal-400">
                    <Briefcase className="w-4 h-4" />
                  </div>

                  <div className="rounded-2xl border border-slate-800/90 bg-slate-900/65 p-5 sm:p-6 hover:border-slate-700 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-white">
                          {exp.role}{" "}
                          <span className="text-teal-400">| {exp.company}</span>
                        </h3>
                      </div>
                      <span className="font-mono text-xs text-slate-400 shrink-0">
                        {exp.period}
                      </span>
                    </div>

                    <p className="text-sm text-slate-300 mb-3">{exp.summary}</p>

                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-400 mb-4">
                      {exp.bullets.map((b) => (
                        <li key={b} className="flex gap-2">
                          <span className="text-teal-400 mt-1">•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded bg-slate-950/90 border border-slate-800 text-[11px] font-mono text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* EDUCATION & CERTIFICATIONS */}
        <section className="pt-20">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-teal-400 mb-1.5">
              05 · Credenciales
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Formación &amp; Certificaciones
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EDUCATION.map((edu) => (
              <div
                key={edu.title}
                className="rounded-2xl border border-slate-800/90 bg-slate-900/65 p-5 flex gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center shrink-0 text-sky-400">
                  {edu.badge.includes("Certificación") ? (
                    <Award className="w-5 h-5" />
                  ) : (
                    <GraduationCap className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-white text-sm sm:text-base">
                      {edu.title}
                    </h3>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-teal-500/10 text-teal-300 border border-teal-500/25">
                      {edu.badge}
                    </span>
                  </div>
                  <p className="text-xs text-sky-300 mt-0.5">
                    {edu.institution} · {edu.period}
                  </p>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    {edu.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contacto" className="pt-20 scroll-mt-20">
          <div className="rounded-3xl border border-teal-500/30 bg-gradient-to-br from-slate-900 via-[#0b1829] to-slate-900 p-7 sm:p-10 text-center shadow-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-teal-400 mb-2">
              Contacto Directo
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              ¿Buscas a alguien que una negocio, ERPs y código moderno?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mt-3">
              Abierto a roles híbridos o remotos en Integraciones, Backend,
              Datos/SQL, Automatización, IA Aplicada o Liderazgo Técnico ERP.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm transition-colors shadow-lg shadow-teal-500/20"
              >
                <Mail className="w-4 h-4" />
                {PROFILE.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-700 bg-slate-950/70 hover:border-teal-500/50 text-slate-200 text-sm font-semibold transition-colors"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    Correo copiado
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-teal-400" />
                    Copiar correo
                  </>
                )}
              </button>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-700 bg-slate-950/70 hover:border-sky-500/50 text-slate-200 text-sm font-semibold transition-colors"
              >
                LinkedIn
                <ArrowUpRight className="w-4 h-4 text-sky-400" />
              </a>

              <Link
                href={focus === "all" ? "/cv" : `/cv?focus=${focus}`}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-700 bg-slate-950/70 hover:border-teal-500/50 text-slate-200 text-sm font-semibold transition-colors"
              >
                <FileText className="w-4 h-4 text-teal-400" />
                Ver / Imprimir CV
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-slate-800/80 py-6 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </span>
          <span className="font-mono">
            Construido con Next.js, TypeScript &amp; Tailwind CSS · Desplegado en
            GitHub Pages
          </span>
        </div>
      </footer>
    </div>
  );
}
