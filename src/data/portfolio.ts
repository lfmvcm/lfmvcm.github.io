export type FocusId = "all" | "backend" | "datos" | "ia" | "erp";

export interface FocusProfile {
  id: FocusId;
  label: string;
  shortLabel: string;
  headline: string;
  summary: string;
  highlightPills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  status: "open-source" | "case-study" | "prototype" | "roadmap";
  statusLabel: string;
  summary: string;
  highlights: string[];
  stack: string[];
  focuses: FocusId[];
  repoUrl?: string;
  ciBadgeUrl?: string;
  blueprintId?: "multi-erp-sii" | "revresol-pipeline" | "lce-mvc-etl" | "sii-mcp-copilot" | "fin-reconciler-sql";
  metrics?: { label: string; value: string }[];
}

export interface BlueprintItem {
  id: "multi-erp-sii" | "revresol-pipeline" | "lce-mvc-etl" | "sii-mcp-copilot" | "fin-reconciler-sql";
  title: string;
  badge: string;
  context: string;
  challenge: string;
  solution: string;
  decisions: string[];
  focuses: FocusId[];
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: "server" | "database" | "layers" | "bot" | "terminal";
  focuses: FocusId[];
  skills: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  tags: string[];
  focuses: FocusId[];
}

export interface EducationItem {
  title: string;
  institution: string;
  period: string;
  detail: string;
  badge: string;
}

export const PROFILE = {
  name: "Luis Felipe Muñoz Valenzuela",
  shortName: "Luis Felipe Muñoz",
  monogram: "LFMV",
  location: "Santiago, Chile",
  modality: "Híbrido / Remoto",
  email: "Luis.munozsd@gmail.com",
  linkedin: "https://www.linkedin.com/in/luis-felipe-valenzuela/",
  github: "https://github.com/lfmvcm",
  availability: "Disponible para nuevos desafíos TI",
  metrics: [
    { value: "10+ años", label: "Integraciones y sistemas críticos" },
    { value: "100%", label: "Efectividad en certificaciones SII" },
    { value: "RH124", label: "Certificado Red Hat Linux v9.3" },
    { value: "Multi-ERP", label: "SAP B1 · Odoo · QAD · Softland" },
  ],
} as const;

export const FOCUS_PROFILES: FocusProfile[] = [
  {
    id: "all",
    label: "Vista Híbrida (Completa)",
    shortLabel: "Híbrido",
    headline:
      "Software & Integrations Engineer — ERP, Backend, Datos/SQL & IA Aplicada",
    summary:
      "Más de 10 años conectando sistemas empresariales críticos, bases de datos transaccionales y normativa tributaria chilena (SII / DTE / LCE) con ingeniería moderna en Python, TypeScript, APIs, automatización y arquitecturas agénticas.",
    highlightPills: [
      "Python & TypeScript",
      "Integraciones Multi-ERP",
      "SQL Server / PostgreSQL / HANA",
      "DTE / LCE / SII",
      "IA Aplicada & MCP",
      "Red Hat Linux RH124",
    ],
  },
  {
    id: "backend",
    label: "Backend & Integraciones",
    shortLabel: "Backend / APIs",
    headline:
      "Especialista en Integraciones Backend, APIs REST/SOAP & Interoperabilidad ERP",
    summary:
      "Diseño y puesta en producción de flujos de intercambio transaccional (REST, SOAP, XML, JSON, CSV, FUD) conectando plataformas ERP con servicios fiscales y externos bajo contratos verificables y alta tolerancia a fallos.",
    highlightPills: [
      "Python (FastAPI)",
      "Node.js / TypeScript",
      "REST / OpenAPI / SOAP",
      "XML / XSD / JSON",
      "Testing & CI/CD",
      "Go (Fundamentos)",
    ],
  },
  {
    id: "datos",
    label: "Datos, SQL & Reporting",
    shortLabel: "Datos / SQL",
    headline:
      "Ingeniería de Datos Transaccionales, SQL Avanzado & Continuidad Operacional",
    summary:
      "Modelamiento relacional, diagnóstico de incidencias en producción, optimización de consultas y conciliación contable/financiera sobre SQL Server (T-SQL), SAP HANA y PostgreSQL con reportería ejecutiva automatizada.",
    highlightPills: [
      "SQL Server (T-SQL)",
      "SAP HANA (Vistas Calculadas)",
      "PostgreSQL",
      "ETL con Pandas / DTW",
      "Jasper & Crystal Reports",
      "Power Query",
    ],
  },
  {
    id: "ia",
    label: "IA & Automatización",
    shortLabel: "IA / Automation",
    headline:
      "Automation Engineer & Constructor de Flujos con IA Agéntica y MCP",
    summary:
      "Automatización de procesos operativos, monitoreo normativo continuo, scripting en Python/TypeScript, pruebas automatizadas e integración práctica de LLMs, Model Context Protocol (MCP) y Spec-Driven Development.",
    highlightPills: [
      "Model Context Protocol (MCP)",
      "LLMs (Gemini / Claude / OpenAI)",
      "Automatización Python & Playwright",
      "GitHub Actions CI/CD",
      "Structured Outputs",
      "Docker & Linux",
    ],
  },
  {
    id: "erp",
    label: "ERP, SII & Liderazgo TI",
    shortLabel: "ERP / SII",
    headline:
      "Líder Técnico-Funcional de Proyectos ERP, Facturación Electrónica & Sistemas TI",
    summary:
      "Gestión integral de ciclo de proyecto desde levantamiento As-Is/To-Be hasta certificación SII y marcha blanca sobre SAP Business One, Odoo, QAD y Softland, actuando como puente efectivo entre negocio, clientes e ingeniería.",
    highlightPills: [
      "SAP Business One (FEX / DTW)",
      "Odoo / QAD / GetOne",
      "Certificación SII (DTE / LCE)",
      "Gestión de Stakeholders",
      "Red Hat RH124 & AD / M365",
      "Scrum / Kanban / ISO 9001",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "revresol",
    title: "RevResol — SII Resoluciones Monitor",
    subtitle: "Monitoreo automatizado de normativa tributaria SII y nómina LCE",
    status: "open-source",
    statusLabel: "Open Source · MIT · CI Verde",
    summary:
      "Aplicación CLI y daemon en Python que monitorea el portal del Servicio de Impuestos Internos de Chile, descarga PDFs normativos, extrae su texto completo para búsqueda multi-año (2006–actualidad), indexa Empresas Autorizadas LCE y envía alertas en tiempo real por Windows Toast y correo HTML consolidado.",
    highlights: [
      "Parser HTML personalizado + extracción full-text de PDFs con pypdf y búsqueda global multi-año.",
      "Normalización de RUT chileno y consulta histórica de nóminas LCE con caché local JSON.",
      "Suite de 29 tests unitarios en pytest, linting ruff, tipado mypy y CI multi-entorno en GitHub Actions (Linux Python 3.10–3.13 + Windows).",
      "Seguridad por diseño: credenciales desacopladas en .env, escape HTML y gestión segura de PID/logs.",
    ],
    stack: [
      "Python 3.10+",
      "pypdf",
      "pytest",
      "ruff",
      "mypy",
      "SMTP / HTML",
      "GitHub Actions",
    ],
    focuses: ["all", "backend", "ia", "datos", "erp"],
    repoUrl: "https://github.com/lfmvcm/RevResol",
    ciBadgeUrl:
      "https://github.com/lfmvcm/RevResol/actions/workflows/python.yml/badge.svg",
    blueprintId: "revresol-pipeline",
    metrics: [
      { label: "Tests", value: "29 passing" },
      { label: "Matriz CI", value: "5 jobs (Linux + Win)" },
      { label: "Cobertura histórica", value: "2006 – Actual" },
    ],
  },
  {
    id: "lce-conector",
    title: "LCE ETL Studio — Motor ETL, CLI & GUI de Libros Contables",
    subtitle: "Edición Open Source sanitizada y modularizada para LCE (Diario, Mayor y Balance)",
    status: "open-source",
    statusLabel: "Open Source · MIT · ETL + CLI + Flet",
    summary:
      "Motor ETL modular en Python con CLI headless, interfaz de escritorio Flet opcional y cliente WS-REST agnóstico (Basic/Bearer vía .env + servidor mock local) que transforma Excel/CSV/TXT heterogéneos en Libros Contables Electrónicos de ancho fijo con pre-auditoría Debe/Haber y diccionario multi-cuenta SII.",
    highlights: [
      "Lectura resiliente con detección de archivos bloqueados, saneamiento XML de estilos Excel y auto-detección de columnas A..AZ.",
      "Libro Mayor inteligente (bloques agrupados + filtro automático por moneda) y diccionario multi-cuenta (';') con detección de conflictos.",
      "Pre-auditoría contable antes de exportar (cuadratura global y por comprobante), seguridad PBKDF2-SHA256 y credenciales desacopladas en .env.",
      "13/13 tests pytest (incluyendo pruebas reales contra el servidor mock REST y CLI), 0 errores en ruff y 0 errores en mypy.",
    ],
    stack: [
      "Python 3.11+",
      "Pandas / Openpyxl",
      "CLI Headless",
      "Flet (GUI)",
      "WS-REST + Mock",
      "PBKDF2-SHA256",
      "Docker",
      "pytest / ruff / mypy",
    ],
    focuses: ["all", "backend", "datos", "erp"],
    repoUrl: "https://github.com/lfmvcm/lce-etl-studio",
    blueprintId: "lce-mvc-etl",
    metrics: [
      { label: "Calidad", value: "13/13 pytest · ruff/mypy" },
      { label: "Modos", value: "CLI + Flet + Mock REST" },
      { label: "Libros", value: "Diario · Mayor · Balance" },
    ],
  },
  {
    id: "erp-sii-architecture",
    title: "Arquitectura de Integración Multi-ERP ↔ SII (DTE / LCE)",
    subtitle: "Caso de estudio de interoperabilidad corporativa en producción",
    status: "case-study",
    statusLabel: "Caso de Estudio · Producción Real",
    summary:
      "Síntesis arquitectónica de proyectos reales liderados en BCN Consultores, Exxis Group y FSMaxChile: integración de SAP Business One, Odoo y QAD con motores fiscales (GetOne, FEX) y conectividad directa vía Web Services al SII con 100% de certificaciones aprobadas.",
    highlights: [
      "Orquestación de formatos XML, JSON, CSV y FUD con validaciones previas de cuadratura e integridad.",
      "Conciliación y diagnóstico de incidencias post-producción sobre SQL Server y SAP HANA (vistas calculadas).",
      "Coordinación técnica internacional (casa matriz Brasil) traduciendo normativa tributaria chilena a contratos de API.",
      "Acompañamiento completo: levantamiento As-Is/To-Be, carga DTW, pruebas UAT, capacitación y marcha blanca.",
    ],
    stack: [
      "SAP Business One",
      "SAP HANA",
      "SQL Server",
      "Odoo / QAD",
      "REST / SOAP",
      "XML / JSON",
      "Jasper / Crystal",
    ],
    focuses: ["all", "erp", "backend", "datos"],
    blueprintId: "multi-erp-sii",
    metrics: [
      { label: "Certificaciones SII", value: "100% aprobadas" },
      { label: "ERPs integrados", value: "SAP B1 · Odoo · QAD" },
      { label: "Alcance", value: "E2E hasta producción" },
    ],
  },
  {
    id: "sii-mcp-copilot",
    title: "SII-MCP Copilot — Servidor MCP v2 + FastAPI",
    subtitle: "Extensión agéntica sobre RevResol con FTS5, validador DTE XML y análisis IA",
    status: "open-source",
    statusLabel: "Open Source · MIT · MCP v2 + Docker",
    summary:
      "Servidor oficial Model Context Protocol (MCP SDK v2) y API REST en FastAPI que indexa resoluciones del SII en SQLite FTS5 (BM25), valida XML DTE chilenos (RUT módulo 11, IVA 19%, cuadratura y TED), consulta nómina LCE y genera análisis estructurados de impacto ERP (Gemini / OpenAI / modo heurístico offline).",
    highlights: [
      "5 herramientas MCP listas para Antigravity, Claude Desktop u OpenCode + 7 endpoints REST con OpenAPI/Swagger.",
      "Validador fiscal DTE XML con detección de errores reales (TipoDTE, folios, IVA, exentos, detalles y nodo TED).",
      "Importador directo compatible con el formato JSON de RevResol + Docker multi-stage con uv.",
      "15 tests pytest (84% cobertura), 0 errores en ruff y 0 errores en mypy.",
    ],
    stack: [
      "Python 3.11+",
      "FastAPI",
      "MCP SDK v2",
      "Pydantic v2",
      "SQLite FTS5",
      "Docker",
      "pytest / ruff / mypy",
    ],
    focuses: ["all", "ia", "backend", "datos"],
    repoUrl: "https://github.com/lfmvcm/sii-mcp-copilot",
    blueprintId: "sii-mcp-copilot",
    metrics: [
      { label: "Calidad", value: "15 tests · 84% cov" },
      { label: "Interfaces", value: "5 MCP + 7 REST" },
      { label: "Despliegue", value: "Docker + uv" },
    ],
  },
  {
    id: "fin-reconciler-sql",
    title: "FinReconciler & Benchmark SQL — Conciliación & Tuning PostgreSQL",
    subtitle: "Motor Fintech de conciliación bancaria, factoring y optimización SQL",
    status: "open-source",
    statusLabel: "Open Source · MIT · Node/TS + PG16",
    summary:
      "Motor en Node.js + TypeScript estricto y PostgreSQL 16 para conciliación bancaria multi-etapa (exacta, tolerancia ±$5 CLP, abonos parciales y detección de duplicados), simulación de liquidación de factoring con invariante contable y benchmark reproducible EXPLAIN (ANALYZE, BUFFERS) sobre 25.000 facturas y 25.000 cartolas sintéticas.",
    highlights: [
      "Modelo PostgreSQL con NUMERIC(14,2), función transaccional PL/pgSQL ACID (fn_run_reconciliation) e índices parciales de cobertura (INCLUDE).",
      "Comparativa documentada Query A (naive non-SARGable) vs Query B (CTE + Window Functions + índices parciales) reproducible con npm run benchmark.",
      "API Express + Zod, dashboard ejecutivo integrado en /, exportación CSV RFC-4180 y Docker Compose.",
      "10/10 tests Vitest + Supertest pasando y 0 errores en TypeScript strict mode.",
    ],
    stack: [
      "Node.js 22",
      "TypeScript",
      "PostgreSQL 16",
      "SQL Tuning / CTEs",
      "Express + Zod",
      "Vitest",
      "Docker Compose",
    ],
    focuses: ["all", "datos", "backend"],
    repoUrl: "https://github.com/lfmvcm/fin-reconciler-sql",
    blueprintId: "fin-reconciler-sql",
    metrics: [
      { label: "Calidad", value: "10/10 Vitest + TS" },
      { label: "Seed SQL", value: "50k registros PG16" },
      { label: "Dominio", value: "Conciliación + Factoring" },
    ],
  },
];

export const BLUEPRINTS: BlueprintItem[] = [
  {
    id: "sii-mcp-copilot",
    title: "Servidor MCP v2 + API FastAPI (SII-MCP Copilot)",
    badge: "Open Source / IA Agéntica + Backend",
    context:
      "Equipos de soporte ERP e ingeniería necesitan consultar rápidamente impactos normativos del SII y validar XML DTE tanto desde APIs como desde agentes de IA.",
    challenge:
      "Conectar datos normativos locales (RevResol) a agentes autónomos de forma segura, auditable, tipada y capaz de operar incluso sin dependencias de nube obligatorias.",
    solution:
      "Motor compartido en Python con índice SQLite FTS5 (BM25) y validador tributario DTE/RUT expuesto simultáneamente como servidor MCP v2 (stdio) y API FastAPI + Docker.",
    decisions: [
      "Mismo núcleo de dominio y contratos Pydantic v2 compartidos entre FastAPI y las 5 herramientas MCP para evitar divergencia lógica.",
      "Modo dual de IA: soporte estructurado para Gemini/OpenAI vía .env con fallback heurístico determinístico para demos y pruebas 100% offline.",
      "Validación estricta verificada con 15 tests pytest (84% cobertura), ruff y mypy + empaquetado Docker multi-stage con uv.",
    ],
    focuses: ["all", "ia", "backend", "datos"],
  },
  {
    id: "fin-reconciler-sql",
    title: "Conciliación Financiera & SQL Tuning (FinReconciler)",
    badge: "Open Source / Node.js TS + PostgreSQL 16",
    context:
      "Equipos financieros y fintech necesitan conciliar miles de transferencias bancarias contra facturas y liquidaciones de factoring con precisión exacta en CLP y sin cuellos de botella en base de datos.",
    challenge:
      "Las consultas legacy con subconsultas correlacionadas y funciones en WHERE (EXTRACT/LOWER) degradan el rendimiento a Sequential Scans O(N×M), mientras que diferencias de redondeo y duplicados complican la cuadratura.",
    solution:
      "Motor determinístico en 5 etapas en Node.js/TypeScript respaldado por PostgreSQL 16 (NUMERIC(14,2), función PL/pgSQL ACID, CTEs, Window Functions e índices parciales de cobertura INCLUDE).",
    decisions: [
      "Uso estricto de NUMERIC(14,2) en PostgreSQL y enteros CLP en TypeScript verificando invariante contable exacta en factoring.",
      "Reemplazo de subconsultas correlacionadas por Window Functions SUM() OVER (PARTITION BY client_id) + índices parciales WHERE status = 'PENDING'.",
      "Script automatizado EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON) sobre 50.000 registros sintéticos + API verificada con Vitest y Supertest.",
    ],
    focuses: ["all", "datos", "backend"],
  },
  {
    id: "multi-erp-sii",
    title: "Integración Multi-ERP ↔ Middleware ↔ SII",
    badge: "Enterprise / Tributario",
    context:
      "Empresas con ERPs heterogéneos (SAP B1, Odoo, QAD) requieren emitir y conciliar DTEs, Guías Electrónicas y Libros Contables ante el SII sin detener la operación comercial.",
    challenge:
      "Cada ERP maneja esquemas distintos (tablas SQL/HANA, APIs REST, CSV/FUD), mientras el SII exige cumplimiento estricto de XSD, timbraje, folios y respuesta ante caídas temporales.",
    solution:
      "Capa desacoplada de conectores y validación previa con contratos de interfaz explícitos, trazabilidad de estados en BD y reportería de conciliación automática.",
    decisions: [
      "Desacoplamiento por contrato (XML/JSON/FUD) para evitar cambios invasivos dentro del núcleo del ERP.",
      "Validación temprana de reglas de negocio (RUT, IVA, folios) antes de despachar al Web Service fiscal.",
      "Conciliación cruzada en SQL Server / SAP HANA con vistas de auditoría para eliminar brechas contables.",
    ],
    focuses: ["all", "erp", "backend", "datos"],
  },
  {
    id: "revresol-pipeline",
    title: "Pipeline Automatizado de Normativa SII (RevResol)",
    badge: "Open Source / Python + CI",
    context:
      "Los cambios regulatorios publicados en el portal del SII impactan integraciones DTE y LCE; detectar nuevas resoluciones manualmente genera retrasos y riesgo operativo.",
    challenge:
      "El portal expone listados HTML por año y documentos en PDF sin API oficial ni webhooks de notificación.",
    solution:
      "Daemon liviano sin dependencias pesadas que parsea HTML, descarga PDFs, extrae texto completo a un índice JSON multi-año y despacha alertas inmediatas + resumen diario HTML.",
    decisions: [
      "Biblioteca estándar (urllib + HTMLParser) para minimizar superficie de fallos y facilitar despliegue en Windows/Linux.",
      "Separación estricta de secretos mediante variables .env y validación automatizada con ruff, mypy y 29 tests pytest.",
      "Matriz CI en GitHub Actions cubriendo Python 3.10–3.13 en Ubuntu y Windows en cada push.",
    ],
    focuses: ["all", "backend", "ia"],
  },
  {
    id: "lce-mvc-etl",
    title: "Arquitectura ETL Modular, CLI & GUI (LCE ETL Studio)",
    badge: "Open Source / Python ETL + CLI + Flet",
    context:
      "Equipos contables trabajan con planillas Excel/CSV de formatos variables según ERP, pero la emisión de Libros Contables Electrónicos exige archivos de ancho fijo exactos y cuadratura verificada.",
    challenge:
      "Un monolito acoplado a escritorio impedía automatizar corridas en Linux/CI y carecía de pruebas automatizadas, pre-auditoría contable y desacoplamiento seguro de credenciales REST.",
    solution:
      "Motor ETL modular (`lectura`, `limpieza`, `detector`, `diccionario`, `libros`, `auditoria`, `pipeline`) compartido entre una CLI headless (`lce-etl`), GUI Flet opcional y cliente WS-REST genérico con servidor mock local.",
    decisions: [
      "Lectura resiliente con saneamiento en memoria de `xl/styles.xml` y soporte CSV irregular + auto-detección de encabezados sin acentos.",
      "Pre-auditoría automática Debe/Haber global y por comprobante antes de generar TXT o transmitir por REST.",
      "Credenciales movidas a `.env` (Basic/Bearer), hash PBKDF2-SHA256 para admin, 13 tests pytest (con mock REST real), ruff y mypy en cero errores.",
    ],
    focuses: ["all", "datos", "backend", "erp"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "backend",
    title: "Backend, Lenguajes & APIs",
    icon: "server",
    focuses: ["backend", "ia"],
    skills: [
      "Python (FastAPI, Pydantic, scripting)",
      "Node.js & TypeScript",
      "JavaScript (ES6+)",
      "Next.js & React",
      "APIs RESTful & OpenAPI",
      "Web Services SOAP",
      "XML / XSD / JSON / CSV",
      "Go (Fundamentos)",
    ],
  },
  {
    id: "datos",
    title: "Bases de Datos, ETL & Reporting",
    icon: "database",
    focuses: ["datos", "backend"],
    skills: [
      "Microsoft SQL Server (T-SQL, SPs, Tuning)",
      "PostgreSQL (Modelamiento, ACID)",
      "SAP HANA (Vistas Calculadas)",
      "Pandas & Openpyxl (ETL)",
      "Power Query & Excel Avanzado",
      "Jasper Reports & Crystal Reports",
      "MongoDB (Nociones)",
    ],
  },
  {
    id: "erp",
    title: "ERPs, Fintech & Normativa SII",
    icon: "layers",
    focuses: ["erp", "datos"],
    skills: [
      "SAP Business One (FEX, DTW)",
      "Odoo, QAD & Softland ERP",
      "Conector GetOne",
      "Facturación Electrónica (DTE / TED)",
      "Libros Contables Electrónicos (LCE)",
      "Guías Electrónicas & Certificación SII",
      "Conciliación Bancaria & Factoring",
    ],
  },
  {
    id: "ia",
    title: "IA Agéntica & Automatización",
    icon: "bot",
    focuses: ["ia", "backend"],
    skills: [
      "Model Context Protocol (MCP)",
      "Orquestación de Subagentes",
      "LLM APIs (Gemini, Claude, OpenAI)",
      "Spec-Driven Development",
      "Structured Outputs & Prompting",
      "Playwright (Automatización Web)",
      "Pytest, Ruff & Mypy",
    ],
  },
  {
    id: "infra",
    title: "Infraestructura, Linux & Metodologías",
    icon: "terminal",
    focuses: ["erp", "ia", "datos"],
    skills: [
      "Red Hat Enterprise Linux (RH124 v9.3)",
      "Docker & Docker Compose",
      "Git, GitHub & GitHub Actions (CI/CD)",
      "Windows Server AD & Microsoft 365",
      "Redes LAN/VLAN & VPN Fortinet",
      "AWS / GCP (Fundamentos)",
      "Scrum, Kanban & ISO 9001/14001",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "BCN Consultores",
    role: "Líder de Proyecto Integración y Datos",
    period: "Mar 2026 – Sep 2026",
    location: "Santiago, Chile (Híbrido)",
    summary:
      "Liderazgo técnico-funcional de integraciones entre GetOne y ERPs corporativos (SAP Business One, QAD y Odoo) hasta puesta en producción y certificación SII.",
    bullets: [
      "Diseñé y lideré flujos de interoperabilidad mediante APIs REST, Web Services, XML, JSON, CSV y FUD para transacciones de alta criticidad.",
      "Aseguré 100% de cumplimiento en certificaciones de DTEs y Libros Contables Electrónicos (LCE) ante el SII bajo trabajo colaborativo e iterativo.",
      "Ejecuté diagnóstico post-producción con consultas SQL avanzadas en SQL Server y SAP HANA, diseñando reportes automatizados en Jasper Reports.",
    ],
    tags: ["SAP B1", "Odoo", "QAD", "GetOne", "REST / XML", "SQL / HANA", "SII / LCE"],
    focuses: ["all", "backend", "datos", "erp"],
  },
  {
    company: "Exxis Group Chile",
    role: "Consultor Líder de Soluciones ERP & Datos",
    period: "Abr 2024 – Feb 2026",
    location: "Santiago, Chile",
    summary:
      "Gestión de portafolio de proyectos de Facturación Electrónica (FEX) e integraciones sobre SAP Business One para clientes industriales, comerciales y financieros.",
    bullets: [
      "Parametricé flujos críticos de compras, ventas, inventario, finanzas y conciliación sobre SAP Business One con conectividad externa vía APIs y XML/JSON.",
      "Desarrollé consultas complejas, optimizaciones en SQL Server y vistas calculadas en SAP HANA para auditorías contables y Crystal Reports.",
      "Supervisé carga masiva y validación de datos maestros con DTW y pruebas de certificación tributaria SII sin disrupciones operativas.",
    ],
    tags: ["SAP Business One", "SAP HANA", "SQL Server", "DTW", "FEX", "Crystal Reports"],
    focuses: ["all", "erp", "datos", "backend"],
  },
  {
    company: "FSMaxChile",
    role: "Líder Técnico de Integraciones & Conectividad",
    period: "Nov 2023 – Feb 2024",
    location: "Santiago, Chile (Híbrido)",
    summary:
      "Liderazgo técnico para la implementación de Guías de Despacho Electrónicas con conexión directa al SII en coordinación con ingeniería en Brasil.",
    bullets: [
      "Implementé conectividad directa mediante Web Services ante el SII asegurando trazabilidad, estabilidad y cumplimiento normativo.",
      "Traduje reglas tributarias y de negocio chilenas a contratos de interfaz para el equipo backend de casa matriz en Brasil, conduciendo pruebas integrales conjuntas.",
    ],
    tags: ["Web Services", "XML / SII", "Contratos de Interfaz", "Equipo Internacional"],
    focuses: ["all", "backend", "erp", "ia"],
  },
  {
    company: "Maigas Comercial S.A.",
    role: "Ingeniero de Continuidad Operativa & Datos",
    period: "Sep 2021 – Sep 2023",
    location: "Santiago, Chile",
    summary:
      "Continuidad operacional, automatización de reportería gerencial y administración de infraestructura para casa matriz y centros de distribución.",
    bullets: [
      "Automaticé flujos de extracción y conciliación desde ERP usando SQL Server, Power Query y Crystal Reports para gerencia general y control de riesgo.",
      "Administré identidades, permisos y seguridad perimetral en Active Directory, Microsoft 365, ERP Softland y VPN Fortinet.",
      "Aseguré trazabilidad logística en bodegas mediante equipamiento Zebra, gestión de proveedores TI y documentación operacional.",
    ],
    tags: ["SQL Server", "Power Query", "Crystal Reports", "Softland", "AD / M365", "Fortinet"],
    focuses: ["all", "datos", "erp", "ia"],
  },
  {
    company: "Global Business IT",
    role: "Consultor de Integraciones & Sistemas Corporativos",
    period: "Ago 2014 – Ago 2021",
    location: "Santiago, Chile",
    summary:
      "Siete años ejecutando proyectos de integración multi-ERP, POS y software de gestión clínica/hospitalaria para clientes corporativos.",
    bullets: [
      "Implementé interfaces de intercambio de datos entre plataformas operacionales, sistemas contables y facturación electrónica.",
      "Lideré levantamiento de alcance, onboarding de clientes de alta complejidad, capacitación normativa SII y soporte continuo en producción.",
    ],
    tags: ["Multi-ERP", "POS", "Sector Clínico", "Onboarding", "Normativa SII"],
    focuses: ["all", "erp", "backend"],
  },
  {
    company: "Soc. Com. Macal Ltda.",
    role: "Soporte Técnico e Infraestructura",
    period: "Oct 2013 – Mar 2014",
    location: "Santiago, Chile",
    summary:
      "Despliegues tecnológicos, redes LAN y diagnóstico en vivo para subastas presenciales y en línea.",
    bullets: [
      "Aseguré continuidad de estaciones de trabajo, conectividad LAN y resolución en terreno durante eventos críticos en vivo.",
    ],
    tags: ["Redes LAN", "Soporte en Vivo", "Hardware / Software"],
    focuses: ["all", "erp"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    title: "Ingeniería en Informática",
    institution: "Instituto Profesional San Sebastián (IPSS)",
    period: "2025 – Actualidad",
    detail: "Formación universitaria en ingeniería de software, arquitectura de sistemas, datos y gestión tecnológica.",
    badge: "En curso",
  },
  {
    title: "Red Hat System Administration I (RH124 v9.3)",
    institution: "Red Hat Academy",
    period: "2025 – 2026",
    detail: "Certificación oficial internacional en administración de sistemas Red Hat Enterprise Linux.",
    badge: "Certificación Oficial",
  },
  {
    title: "Programación Computacional",
    institution: "Instituto Profesional CIISA",
    period: "2013 – 2016",
    detail: "Formación técnica en desarrollo de software, algoritmos, estructuras de datos y bases de datos.",
    badge: "Titulado",
  },
  {
    title: "Metodologías Ágiles, Calidad & IA Aplicada",
    institution: "Formación continua y aplicación práctica",
    period: "Transversal",
    detail: "Scrum/Kanban, nociones aplicadas ISO 9001 e ISO 14001, Model Context Protocol (MCP), agentes LLM y Spec-Driven Development.",
    badge: "Especialización",
  },
];
