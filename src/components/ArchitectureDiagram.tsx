"use client";

import React from "react";

interface Props {
  id: "multi-erp-sii" | "revresol-pipeline" | "lce-mvc-etl" | "sii-mcp-copilot" | "fin-reconciler-sql";
}

export function ArchitectureDiagram({ id }: Props) {
  if (id === "fin-reconciler-sql") {
    return (
      <svg
        viewBox="0 0 880 285"
        className="w-full h-auto"
        role="img"
        aria-label="Diagrama de arquitectura de FinReconciler y Benchmark SQL en PostgreSQL 16"
      >
        <defs>
          <marker
            id="arrow-fin"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2dd4bf" />
          </marker>
          <marker
            id="arrow-fin-sky"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
          </marker>
        </defs>

        {/* Inputs */}
        <rect x="16" y="42" width="174" height="200" rx="14" fill="#0c1424" stroke="#334155" strokeWidth="1.5" />
        <text x="32" y="68" fill="#94a3b8" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          ENTRADAS FINTECH
        </text>
        <rect x="30" y="84" width="146" height="58" rx="9" fill="#131f35" stroke="#334155" />
        <text x="42" y="108" fill="#f8fafc" fontSize="12" fontWeight="700">Facturas ERP</text>
        <text x="42" y="126" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">DTE 33 · Folios · RUT</text>

        <rect x="30" y="156" width="146" height="68" rx="9" fill="#131f35" stroke="#334155" />
        <text x="42" y="180" fill="#f8fafc" fontSize="12" fontWeight="700">Cartolas Bancos</text>
        <text x="42" y="198" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">BCI · Santander · BCh</text>
        <text x="42" y="213" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">Seed: 50k filas SQL</text>

        <path d="M 190 142 L 236 142" stroke="#2dd4bf" strokeWidth="1.8" className="animate-flow" markerEnd="url(#arrow-fin)" />

        {/* Node/TS Core */}
        <rect x="244" y="26" width="276" height="232" rx="14" fill="#0d1d2e" stroke="#14b8a6" strokeOpacity="0.6" strokeWidth="1.6" />
        <text x="262" y="52" fill="#2dd4bf" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          BACKEND NODE.JS + TYPESCRIPT
        </text>

        <rect x="260" y="68" width="244" height="52" rx="8" fill="#0b1525" stroke="#1e3a52" />
        <text x="272" y="89" fill="#f1f5f9" fontSize="11.5" fontWeight="700">Motor Conciliación 5 Etapas</text>
        <text x="272" y="106" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">Exact · RUT · ±$5 CLP · Parcial · Dup</text>

        <rect x="260" y="130" width="244" height="50" rx="8" fill="#0b1525" stroke="#1e3a52" />
        <text x="272" y="150" fill="#f1f5f9" fontSize="11.5" fontWeight="700">Liquidador Factoring CLP</text>
        <text x="272" y="166" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">Anticipo · Interés 30d · IVA · Invariante</text>

        <rect x="260" y="190" width="244" height="52" rx="8" fill="#0b1525" stroke="#38bdf8" strokeOpacity="0.45" />
        <text x="272" y="210" fill="#38bdf8" fontSize="11.5" fontWeight="700">Express + Zod + Vitest</text>
        <text x="272" y="227" fill="#34d399" fontSize="9.5" fontFamily="monospace">Dashboard / · API REST · Export CSV</text>

        <path d="M 520 96 L 568 84" stroke="#2dd4bf" strokeWidth="1.8" className="animate-flow" markerEnd="url(#arrow-fin)" />
        <path d="M 520 186 L 568 198" stroke="#38bdf8" strokeWidth="1.8" className="animate-flow" markerEnd="url(#arrow-fin-sky)" />

        {/* PostgreSQL + Benchmark */}
        <rect x="576" y="26" width="288" height="106" rx="14" fill="#0c1424" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="1.5" />
        <text x="592" y="50" fill="#38bdf8" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          POSTGRESQL 16 (ACID)
        </text>
        <text x="592" y="74" fill="#f8fafc" fontSize="12.5" fontWeight="700">
          NUMERIC(14,2) + PL/pgSQL
        </text>
        <text x="592" y="96" fill="#94a3b8" fontSize="10.5">
          • fn_run_reconciliation() transaccional
        </text>
        <text x="592" y="114" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">
          CTEs · ROW_NUMBER() · SUM() OVER()
        </text>

        <rect x="576" y="152" width="288" height="106" rx="14" fill="#0c1424" stroke="#10b981" strokeOpacity="0.55" strokeWidth="1.5" />
        <text x="592" y="176" fill="#34d399" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          SQL TUNING &amp; BENCHMARK
        </text>
        <text x="592" y="200" fill="#f8fafc" fontSize="12.5" fontWeight="700">
          EXPLAIN (ANALYZE, BUFFERS)
        </text>
        <text x="592" y="222" fill="#94a3b8" fontSize="10.5">
          • Covering Partial Indexes (INCLUDE)
        </text>
        <text x="592" y="240" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">
          docker compose up + npm run benchmark
        </text>
      </svg>
    );
  }
  if (id === "sii-mcp-copilot") {
    return (
      <svg
        viewBox="0 0 880 285"
        className="w-full h-auto"
        role="img"
        aria-label="Diagrama de arquitectura de SII-MCP Copilot (MCP v2 y FastAPI)"
      >
        <defs>
          <marker
            id="arrow-mcp"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2dd4bf" />
          </marker>
          <marker
            id="arrow-mcp-sky"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
          </marker>
        </defs>

        {/* Source */}
        <rect x="16" y="42" width="174" height="200" rx="14" fill="#0c1424" stroke="#334155" strokeWidth="1.5" />
        <text x="32" y="68" fill="#94a3b8" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          INGESTA &amp; DATOS
        </text>
        <rect x="30" y="84" width="146" height="58" rx="9" fill="#131f35" stroke="#334155" />
        <text x="42" y="108" fill="#f8fafc" fontSize="12" fontWeight="700">RevResol JSON</text>
        <text x="42" y="126" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">index_AAAA + LCE</text>

        <rect x="30" y="156" width="146" height="68" rx="9" fill="#131f35" stroke="#14b8a6" strokeOpacity="0.45" />
        <text x="42" y="180" fill="#2dd4bf" fontSize="12" fontWeight="700">SQLite FTS5</text>
        <text x="42" y="198" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">Ranking BM25</text>
        <text x="42" y="213" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">Triggers sync</text>

        <path d="M 190 142 L 236 142" stroke="#2dd4bf" strokeWidth="1.8" className="animate-flow" markerEnd="url(#arrow-mcp)" />

        {/* Domain Core */}
        <rect x="244" y="26" width="268" height="232" rx="14" fill="#0d1d2e" stroke="#14b8a6" strokeOpacity="0.6" strokeWidth="1.6" />
        <text x="262" y="52" fill="#2dd4bf" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          DOMINIO &amp; IA (PYDANTIC V2)
        </text>

        <rect x="260" y="68" width="236" height="48" rx="8" fill="#0b1525" stroke="#1e3a52" />
        <text x="272" y="88" fill="#f1f5f9" fontSize="11.5" fontWeight="700">Buscador FTS5 + Nómina LCE</text>
        <text x="272" y="104" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">Snippets · RUT Normalizado</text>

        <rect x="260" y="126" width="236" height="48" rx="8" fill="#0b1525" stroke="#1e3a52" />
        <text x="272" y="146" fill="#f1f5f9" fontSize="11.5" fontWeight="700">Validador Fiscal DTE XML</text>
        <text x="272" y="162" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">Mód. 11 · IVA 19% · Totales · TED</text>

        <rect x="260" y="184" width="236" height="58" rx="8" fill="#0b1525" stroke="#38bdf8" strokeOpacity="0.45" />
        <text x="272" y="205" fill="#38bdf8" fontSize="11.5" fontWeight="700">Analizador de Impacto ERP</text>
        <text x="272" y="222" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">Gemini / OpenAI / Heurístico</text>
        <text x="272" y="235" fill="#34d399" fontSize="9.5" fontFamily="monospace">Structured Outputs + Citas</text>

        <path d="M 512 96 L 564 84" stroke="#2dd4bf" strokeWidth="1.8" className="animate-flow" markerEnd="url(#arrow-mcp)" />
        <path d="M 512 186 L 564 198" stroke="#38bdf8" strokeWidth="1.8" className="animate-flow" markerEnd="url(#arrow-mcp-sky)" />

        {/* Dual Transports */}
        <rect x="572" y="26" width="292" height="106" rx="14" fill="#0c1424" stroke="#10b981" strokeOpacity="0.55" strokeWidth="1.5" />
        <text x="588" y="50" fill="#34d399" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          PROTOCOLO AGÉNTICO (MCP V2)
        </text>
        <text x="588" y="74" fill="#f8fafc" fontSize="12.5" fontWeight="700">
          MCPServer stdio (5 Tools + Resource)
        </text>
        <text x="588" y="96" fill="#94a3b8" fontSize="10.5">
          • Antigravity · Claude Desktop · OpenCode
        </text>
        <text x="588" y="114" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">
          uv run sii-mcp-server
        </text>

        <rect x="572" y="152" width="292" height="106" rx="14" fill="#0c1424" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="1.5" />
        <text x="588" y="176" fill="#38bdf8" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          API REST + DOCKER COMPOSE
        </text>
        <text x="588" y="200" fill="#f8fafc" fontSize="12.5" fontWeight="700">
          FastAPI + OpenAPI / Swagger (:8000)
        </text>
        <text x="588" y="222" fill="#94a3b8" fontSize="10.5">
          • 7 endpoints · 15 pytest (84% cov) · ruff/mypy
        </text>
        <text x="588" y="240" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">
          docker compose up --build
        </text>
      </svg>
    );
  }
  if (id === "multi-erp-sii") {
    return (
      <svg
        viewBox="0 0 880 310"
        className="w-full h-auto"
        role="img"
        aria-label="Diagrama de arquitectura de integración Multi-ERP hacia el SII"
      >
        <defs>
          <marker
            id="arrow-teal"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2dd4bf" />
          </marker>
          <marker
            id="arrow-sky"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
          </marker>
        </defs>

        {/* Column 1: ERPs */}
        <rect
          x="16"
          y="22"
          width="176"
          height="266"
          rx="14"
          fill="#0c1424"
          stroke="#1e293b"
          strokeWidth="1.5"
        />
        <text x="34" y="48" fill="#94a3b8" fontSize="11" fontWeight="700" fontFamily="monospace">
          SISTEMAS ORIGEN (ERP)
        </text>
        {[
          { y: 68, title: "SAP Business One", sub: "FEX · DTW · SQL / HANA" },
          { y: 142, title: "Odoo / QAD / Softland", sub: "JSON · XML · CSV · FUD" },
          { y: 216, title: "POS / Plataformas Core", sub: "Ventas · Guías · Finanzas" },
        ].map((node) => (
          <g key={node.title}>
            <rect
              x="30"
              y={node.y}
              width="148"
              height="56"
              rx="10"
              fill="#131f35"
              stroke="#334155"
              strokeWidth="1.2"
            />
            <text x="42" y={node.y + 24} fill="#f1f5f9" fontSize="12" fontWeight="700">
              {node.title}
            </text>
            <text x="42" y={node.y + 42} fill="#94a3b8" fontSize="10" fontFamily="monospace">
              {node.sub}
            </text>
          </g>
        ))}

        {/* Arrows Col 1 -> Col 2 */}
        <path d="M 192 96 L 244 128" stroke="#2dd4bf" strokeWidth="1.8" className="animate-flow" markerEnd="url(#arrow-teal)" />
        <path d="M 192 170 L 244 155" stroke="#2dd4bf" strokeWidth="1.8" className="animate-flow" markerEnd="url(#arrow-teal)" />
        <path d="M 192 244 L 244 184" stroke="#2dd4bf" strokeWidth="1.8" className="animate-flow" markerEnd="url(#arrow-teal)" />

        {/* Column 2: Integration Hub */}
        <rect
          x="252"
          y="36"
          width="260"
          height="238"
          rx="14"
          fill="#0d1d2e"
          stroke="#14b8a6"
          strokeOpacity="0.55"
          strokeWidth="1.6"
        />
        <text x="270" y="62" fill="#2dd4bf" fontSize="11" fontWeight="700" fontFamily="monospace">
          CAPA DE INTEGRACIÓN &amp; VALIDACIÓN
        </text>
        {[
          { y: 80, title: "Conectores & Contratos API", sub: "REST / SOAP · GetOne / FEX · Retry Queue" },
          { y: 142, title: "Motor de Reglas Tributarias", sub: "Validación RUT · IVA · Esquema XSD · TED" },
          { y: 204, title: "Trazabilidad & Manejo de Errores", sub: "Estados por Folio · Logs · Reprocesamiento" },
        ].map((node) => (
          <g key={node.title}>
            <rect
              x="268"
              y={node.y}
              width="228"
              height="50"
              rx="9"
              fill="#0b1525"
              stroke="#1e3a52"
              strokeWidth="1.2"
            />
            <text x="280" y={node.y + 21} fill="#e2e8f0" fontSize="11.5" fontWeight="700">
              {node.title}
            </text>
            <text x="280" y={node.y + 38} fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">
              {node.sub}
            </text>
          </g>
        ))}

        {/* Arrows Col 2 -> Col 3 */}
        <path d="M 512 110 L 576 92" stroke="#2dd4bf" strokeWidth="1.8" className="animate-flow" markerEnd="url(#arrow-teal)" />
        <path d="M 512 195 L 576 218" stroke="#38bdf8" strokeWidth="1.8" className="animate-flow" markerEnd="url(#arrow-sky)" />

        {/* Column 3 Top: SII */}
        <rect
          x="584"
          y="28"
          width="278"
          height="118"
          rx="14"
          fill="#0c1424"
          stroke="#10b981"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        <text x="602" y="54" fill="#34d399" fontSize="11" fontWeight="700" fontFamily="monospace">
          DESTINO NORMATIVO (SII CHILE)
        </text>
        <text x="602" y="80" fill="#f8fafc" fontSize="13" fontWeight="700">
          Web Services DTE · LCE · Guías
        </text>
        <text x="602" y="102" fill="#94a3b8" fontSize="10.5">
          • Emisión, timbraje y acuses de recibo
        </text>
        <text x="602" y="122" fill="#94a3b8" fontSize="10.5">
          • Certificación oficial (100% aprobación)
        </text>

        {/* Column 3 Bottom: Data & Reporting */}
        <rect
          x="584"
          y="164"
          width="278"
          height="118"
          rx="14"
          fill="#0c1424"
          stroke="#38bdf8"
          strokeOpacity="0.5"
          strokeWidth="1.5"
        />
        <text x="602" y="190" fill="#38bdf8" fontSize="11" fontWeight="700" fontFamily="monospace">
          DATOS, AUDITORÍA &amp; REPORTING
        </text>
        <text x="602" y="216" fill="#f8fafc" fontSize="13" fontWeight="700">
          SQL Server · SAP HANA · PostgreSQL
        </text>
        <text x="602" y="238" fill="#94a3b8" fontSize="10.5">
          • Conciliación contable y vistas calculadas
        </text>
        <text x="602" y="258" fill="#94a3b8" fontSize="10.5">
          • Jasper Reports · Crystal Reports · Power Query
        </text>
      </svg>
    );
  }

  if (id === "revresol-pipeline") {
    return (
      <svg
        viewBox="0 0 880 280"
        className="w-full h-auto"
        role="img"
        aria-label="Diagrama del pipeline automatizado de RevResol"
      >
        <defs>
          <marker
            id="arrow-rev"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2dd4bf" />
          </marker>
        </defs>

        {/* Node 1 */}
        <rect x="16" y="72" width="166" height="122" rx="14" fill="#0c1424" stroke="#334155" strokeWidth="1.5" />
        <text x="32" y="98" fill="#94a3b8" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          FUENTE PÚBLICA
        </text>
        <text x="32" y="124" fill="#f8fafc" fontSize="13" fontWeight="700">
          Portal SII Chile
        </text>
        <text x="32" y="148" fill="#94a3b8" fontSize="10.5">• Resoluciones HTML</text>
        <text x="32" y="166" fill="#94a3b8" fontSize="10.5">• PDFs Normativos</text>
        <text x="32" y="184" fill="#94a3b8" fontSize="10.5">• Nómina LCE (2006+)</text>

        <path d="M 182 133 L 228 133" stroke="#2dd4bf" strokeWidth="1.8" className="animate-flow" markerEnd="url(#arrow-rev)" />

        {/* Node 2 */}
        <rect x="236" y="34" width="218" height="198" rx="14" fill="#0d1d2e" stroke="#14b8a6" strokeOpacity="0.6" strokeWidth="1.6" />
        <text x="252" y="60" fill="#2dd4bf" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          CORE PYTHON (3.10–3.13)
        </text>
        <rect x="252" y="74" width="186" height="44" rx="8" fill="#0b1525" stroke="#1e3a52" />
        <text x="264" y="94" fill="#f1f5f9" fontSize="11.5" fontWeight="700">HTMLParser + Normalizador</text>
        <text x="264" y="110" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">Fechas · N° Res · RUT</text>

        <rect x="252" y="128" width="186" height="44" rx="8" fill="#0b1525" stroke="#1e3a52" />
        <text x="264" y="148" fill="#f1f5f9" fontSize="11.5" fontWeight="700">Extractor Full-Text PDF</text>
        <text x="264" y="164" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">pypdf · Índice Multi-año</text>

        <rect x="252" y="182" width="186" height="36" rx="8" fill="#0b1525" stroke="#1e3a52" />
        <text x="264" y="204" fill="#34d399" fontSize="10" fontFamily="monospace">CI: pytest(29) · ruff · mypy</text>

        <path d="M 454 96 L 500 96" stroke="#2dd4bf" strokeWidth="1.8" className="animate-flow" markerEnd="url(#arrow-rev)" />
        <path d="M 454 176 L 500 176" stroke="#2dd4bf" strokeWidth="1.8" className="animate-flow" markerEnd="url(#arrow-rev)" />

        {/* Node 3 */}
        <rect x="508" y="34" width="160" height="198" rx="14" fill="#0c1424" stroke="#38bdf8" strokeOpacity="0.5" strokeWidth="1.5" />
        <text x="524" y="60" fill="#38bdf8" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          PERSISTENCIA
        </text>
        <text x="524" y="88" fill="#f8fafc" fontSize="12" fontWeight="700">Índices JSON</text>
        <text x="524" y="106" fill="#94a3b8" fontSize="10">index_AAAA.json</text>
        <text x="524" y="138" fill="#f8fafc" fontSize="12" fontWeight="700">PDFs &amp; LCE Cache</text>
        <text x="524" y="156" fill="#94a3b8" fontSize="10">lce_todos.json</text>
        <text x="524" y="188" fill="#f8fafc" fontSize="12" fontWeight="700">Estado &amp; PID</text>
        <text x="524" y="206" fill="#94a3b8" fontSize="10">.env · monitor.log</text>

        <path d="M 668 96 L 704 82" stroke="#2dd4bf" strokeWidth="1.8" className="animate-flow" markerEnd="url(#arrow-rev)" />
        <path d="M 668 176 L 704 190" stroke="#2dd4bf" strokeWidth="1.8" className="animate-flow" markerEnd="url(#arrow-rev)" />

        {/* Node 4 */}
        <rect x="712" y="34" width="152" height="90" rx="12" fill="#0c1424" stroke="#10b981" strokeOpacity="0.55" strokeWidth="1.5" />
        <text x="726" y="58" fill="#34d399" fontSize="10" fontWeight="700" fontFamily="monospace">ALERTAS</text>
        <text x="726" y="80" fill="#f8fafc" fontSize="12" fontWeight="700">Toast + SMTP</text>
        <text x="726" y="100" fill="#94a3b8" fontSize="10">Reporte HTML 17:00</text>

        <rect x="712" y="142" width="152" height="90" rx="12" fill="#0c1424" stroke="#334155" strokeWidth="1.5" />
        <text x="726" y="166" fill="#38bdf8" fontSize="10" fontWeight="700" fontFamily="monospace">INTERFAZ</text>
        <text x="726" y="188" fill="#f8fafc" fontSize="12" fontWeight="700">CLI &amp; Daemon</text>
        <text x="726" y="208" fill="#94a3b8" fontSize="10">Búsqueda Global</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 880 280"
      className="w-full h-auto"
      role="img"
      aria-label="Diagrama de arquitectura MVC y ETL asíncrono de LCE Conector"
    >
      <defs>
        <marker
          id="arrow-lce"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#2dd4bf" />
        </marker>
      </defs>

      {/* Input */}
      <rect x="16" y="64" width="166" height="146" rx="14" fill="#0c1424" stroke="#334155" strokeWidth="1.5" />
      <text x="32" y="90" fill="#94a3b8" fontSize="10.5" fontWeight="700" fontFamily="monospace">
        ARCHIVOS CONTABLES
      </text>
      <text x="32" y="118" fill="#f8fafc" fontSize="12.5" fontWeight="700">Excel · CSV · TXT</text>
      <text x="32" y="142" fill="#94a3b8" fontSize="10.5">• Libro Diario (LD)</text>
      <text x="32" y="160" fill="#94a3b8" fontSize="10.5">• Libro Mayor (LM)</text>
      <text x="32" y="178" fill="#94a3b8" fontSize="10.5">• Balance (LBL)</text>
      <text x="32" y="198" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">Separador auto-detect</text>

      <path d="M 182 137 L 228 137" stroke="#2dd4bf" strokeWidth="1.8" className="animate-flow" markerEnd="url(#arrow-lce)" />

      {/* MVC Box */}
      <rect x="236" y="24" width="388" height="232" rx="14" fill="#0d1d2e" stroke="#14b8a6" strokeOpacity="0.6" strokeWidth="1.6" />
      <text x="254" y="50" fill="#2dd4bf" fontSize="11" fontWeight="700" fontFamily="monospace">
        LCE ETL STUDIO (MODULAR PYTHON + CLI + FLET)
      </text>

      {/* Vista */}
      <rect x="254" y="66" width="168" height="76" rx="10" fill="#0b1525" stroke="#38bdf8" strokeOpacity="0.5" />
      <text x="266" y="88" fill="#38bdf8" fontSize="10" fontWeight="700" fontFamily="monospace">CLI + FLET GUI</text>
      <text x="266" y="108" fill="#f1f5f9" fontSize="11.5" fontWeight="700">Headless &amp; Desktop</text>
      <text x="266" y="126" fill="#94a3b8" fontSize="9.5">lce-etl · Docker · Async</text>

      {/* Controlador */}
      <rect x="440" y="66" width="168" height="76" rx="10" fill="#0b1525" stroke="#14b8a6" strokeOpacity="0.5" />
      <text x="452" y="88" fill="#2dd4bf" fontSize="10" fontWeight="700" fontFamily="monospace">PRE-AUDITORÍA</text>
      <text x="452" y="108" fill="#f1f5f9" fontSize="11.5" fontWeight="700">Debe/Haber + SII</text>
      <text x="452" y="126" fill="#94a3b8" fontSize="9.5">Cuadratura por voucher</text>

      {/* Modelo */}
      <rect x="254" y="158" width="354" height="82" rx="10" fill="#0b1525" stroke="#334155" />
      <text x="266" y="180" fill="#34d399" fontSize="10" fontWeight="700" fontFamily="monospace">MOTOR ETL MODULAR &amp; SEGURIDAD</text>
      <text x="266" y="202" fill="#f1f5f9" fontSize="11.5" fontWeight="700">
        Sanitizer XML · Auto-Detector A..AZ · Diccionario (;)
      </text>
      <text x="266" y="222" fill="#94a3b8" fontSize="10">
        RUT Mód. 11 · PBKDF2-SHA256 · .env · 13 pytest · ruff/mypy
      </text>

      <path d="M 624 108 L 672 90" stroke="#2dd4bf" strokeWidth="1.8" className="animate-flow" markerEnd="url(#arrow-lce)" />
      <path d="M 624 180 L 672 194" stroke="#2dd4bf" strokeWidth="1.8" className="animate-flow" markerEnd="url(#arrow-lce)" />

      {/* Outputs */}
      <rect x="680" y="34" width="184" height="96" rx="12" fill="#0c1424" stroke="#10b981" strokeOpacity="0.55" strokeWidth="1.5" />
      <text x="694" y="58" fill="#34d399" fontSize="10" fontWeight="700" fontFamily="monospace">WS-REST + MOCK</text>
      <text x="694" y="80" fill="#f8fafc" fontSize="12" fontWeight="700">Envío REST Multipart</text>
      <text x="694" y="100" fill="#94a3b8" fontSize="10">Basic / Bearer · Dry-Run</text>
      <text x="694" y="116" fill="#94a3b8" fontSize="10">Mock Server local :8090</text>

      <rect x="680" y="148" width="184" height="96" rx="12" fill="#0c1424" stroke="#334155" strokeWidth="1.5" />
      <text x="694" y="172" fill="#38bdf8" fontSize="10" fontWeight="700" fontFamily="monospace">SALIDA &amp; DISTRO</text>
      <text x="694" y="194" fill="#f8fafc" fontSize="12" fontWeight="700">TXT Ancho Fijo LCE</text>
      <text x="694" y="214" fill="#94a3b8" fontSize="10">Diario 14| · Mayor 17| · Bal 3|</text>
      <text x="694" y="230" fill="#94a3b8" fontSize="10">Docker + ejemplos sintéticos</text>
    </svg>
  );
}
