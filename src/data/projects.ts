export interface Project {
  title: string;
  description: string;
  summary?: string;
  tags: string[];
  highlights: string[];
  link?: string;
  github?: string;
  client?: string;
  status?: string;
}

export const productionProjects: Project[] = [
  {
    title: "Action EV — Plataforma de Carga para Vehículos Eléctricos",
    description: "Plataforma SaaS multi-sede para la operación de cargadores eléctricos en conjuntos residenciales y sedes públicas. Como cofundador y CTO de Action EV diseñé la arquitectura, construí la base del producto de punta a punta y hoy lidero al equipo de desarrollo que la evoluciona: backend, frontend web, app móvil, control de cargadores (APIs de fabricante y OCPP), pasarelas de pago, facturación electrónica, agentes de IA, analítica y despliegue en AWS. La presenté en el Congreso Nacional de Propiedad Horizontal (La Lonja, 2026).",
    summary: "Plataforma SaaS multi-sede para gestionar la carga de vehículos eléctricos en copropiedades. Como cofundador y CTO diseñé su arquitectura, construí la base del producto y lidero al equipo que la evoluciona: web, app móvil, IoT/OCPP, pagos, facturación DIAN, IA y AWS.",
    tags: [
      "FastAPI", "SQLAlchemy", "Alembic", "MySQL", "JWT", "2FA",
      "React", "TypeScript", "Vite", "Material UI", "Recharts", "Leaflet",
      "React Native", "Expo", "EAS",
      "Gemini API", "OCPP 1.6J", "WebSockets", "Wallbox API", "Tuya API",
      "Wompi", "Factus (DIAN)", "Gmail API", "WhatsApp Cloud API",
      "Docker", "Nginx", "AWS ECS", "AWS ECR", "AWS RDS", "AWS S3", "AWS Amplify",
      "GitHub Actions", "pytest"
    ],
    highlights: [
      "Arquitectura full stack: backend FastAPI + SQLAlchemy (~775 endpoints, 190 migraciones Alembic), frontend React/TypeScript (Vite + MUI) y app móvil React Native con Expo/EAS",
      "Lia, asistente de WhatsApp con IA (Gemini con function calling y 21 herramientas): reserva, consulta saldo y tarifas, controla cargadores y reporta incidencias; entiende audios e imágenes y tiene bandeja de supervisión humana",
      "Control de cargadores multi-protocolo: APIs de Wallbox y Tuya y servidor central OCPP 1.6J por WebSocket (encendido, apagado, reinicio y consumo en vivo)",
      "Billetera digital con recargas Wompi, auto-recarga y reconciliación idempotente; facturación electrónica DIAN con cola de reintentos, refacturación y emisión masiva",
      "Tarifas versionadas por periodo, con tarifa dinámica por franja horaria e impuestos por municipio y estrato; la IA extrae de PDF los pliegos tarifarios y las facturas de energía",
      "BI para la gerencia: metas, usabilidad, evolución por mes/día/hora, ventas por sede y cargador, detección de atípicos y proyecciones con curva de maduración",
      "Algoritmo propio de Pico y Carga para distribuir potencia entre vehículos, reservas comunitarias con reglas por sede y sedes públicas con mapa y reserva por horas",
      "Carga de visitantes por QR con cuenta de viajero, paquetes de kWh y embudo de conversión por sede",
      "Seguridad: JWT + refresh tokens, 2FA por correo, rate limiting y RBAC granular (superadmin, admin de sede, residente, visitante, comercial, soporte, contabilidad y socio)",
      "Trazabilidad inmutable: auditoría de cada acción exportada a diario a S3 con Object Lock (WORM, 365 días)",
      "Operación de cargadores: chequeo diario de salud con aviso a soporte por WhatsApp, mantenimiento programado y triaje automático de incidencias",
      "Informes de gestión en Word y de kWh e incidencias en PDF/Excel, CRM comercial en Kanban y firma electrónica de documentos",
      "Comunicaciones omnicanal: Gmail API con plantillas HTML, WhatsApp Cloud API con plantillas Meta y notificaciones push",
      "DevOps: entornos dev → QA → producción en AWS ECS con workflow reutilizable de GitHub Actions, guarda de promoción entre ramas y clonado de producción a staging anonimizando datos personales",
      "Más de 4.000 tests automatizados de backend, pruebas e2e contra MySQL real y migración de usuarios y saldos desde la plataforma anterior"
    ],
    client: "Action EV · CTO & Cofundador",
    status: "En producción"
  },
  {
    title: "Gestión Ops — Automatizaciones con IA",
    description: "Plataforma para liberar trabajo operativo repetitivo. Su módulo de correo sincroniza buzones, clasifica cada correo primero con reglas deterministas y después con IA (Gemini o Claude), y muestra en una bandeja de pendientes solo lo que una persona debe revisar. Su módulo de catálogo convierte fotos pegadas con Ctrl+V en fichas de producto listas para publicar.",
    summary: "Plataforma de automatizaciones con IA: clasifica correos con reglas y LLMs (Gemini o Claude) y genera fichas de catálogo a partir de fotos. Despliegue continuo a producción con GitHub Actions.",
    tags: [
      "FastAPI", "SQLAlchemy async", "PostgreSQL", "Alembic", "Pydantic",
      "React", "TypeScript", "Tailwind CSS", "TanStack Query", "Zustand", "Zod", "Radix UI",
      "Gemini API", "Claude API", "Nano Banana", "IMAP",
      "Docker Compose", "Caddy", "GHCR", "GitHub Actions",
      "pytest", "Vitest", "MSW", "mypy", "ruff"
    ],
    highlights: [
      "Clasificación en dos etapas: reglas deterministas primero y LLM después, con bandeja de pendientes para revisión humana",
      "Categorización en cuatro dimensiones; si la IA propone un área nueva, la sugiere sin crearla sola, y la recategorización solo toca correos sin categoría o con baja confianza",
      "Sincronización de buzones Gmail / Google Workspace por IMAP (por UID) con carga histórica por lotes",
      "Configuración de IA desde la app: la API key se valida con el proveedor, se guarda cifrada y el modelo de cada tarea se cambia sin reiniciar",
      "Catálogo: la IA extrae nombre, REF, empaque, precio y medidas de las fotos; Nano Banana deja el producto sobre fondo blanco y la app compone la ficha con la marca del proveedor",
      "RBAC con permisos fijos y roles editables, sesión en cookie httpOnly y contraseñas con Argon2",
      "Calidad estricta: mypy --strict, ruff, ESLint, Prettier, pytest con integración contra PostgreSQL y Vitest + MSW",
      "Despliegue continuo: GitHub Actions verifica, publica imágenes en GHCR y despliega por SSH en un VPS detrás de Caddy",
      "Decisiones de arquitectura documentadas en ADRs"
    ],
    status: "En producción"
  },
  {
    title: "CRM para Gestión de Brokers Inmobiliarios",
    description: "Plataforma para la gestión de brokers inmobiliarios que centraliza leads, seguimiento de clientes, embudos de venta y administración de oportunidades, con RBAC granular por roles.",
    tags: ["FastAPI", "SQLAlchemy", "JWT", "React", "TypeScript", "Vite", "MySQL", "Docker", "AWS ECS", "GitHub Actions"],
    highlights: [
      "Despliegue continuo a AWS ECS desde GitHub Actions",
      "Autenticación JWT con sesión y control de roles (superadmin, admin, broker, asesor)",
      "Reportes, auditoría y asignación de leads en tiempo real",
      "Bootstrap de usuarios y datos demo configurable por entorno"
    ],
    client: "Cliente privado",
    status: "En producción"
  },
  {
    title: "Plataforma de Gestión Energética y Pagos",
    description: "API para la gestión de consumo energético en comunidades, con recargas de saldo y pagos integrados a Wompi y Mercado Pago, incluyendo reconciliación de transacciones y webhooks.",
    tags: ["FastAPI", "Python", "MySQL", "Docker", "AWS ECS", "ECR", "GitHub Actions", "Wompi", "Mercado Pago"],
    highlights: [
      "Pipeline CI/CD a AWS ECS con publicación de imágenes en ECR",
      "Integración con pasarelas Wompi y Mercado Pago (checkout, webhooks y reconciliación idempotente)",
      "Manejo multi-entorno (dev / staging / producción) por configuración",
      "Túneles para pruebas de webhooks (Cloudflare / ngrok) en desarrollo"
    ],
    client: "Cliente privado",
    status: "En producción"
  },
  {
    title: "Plataforma Comercial Interna",
    description: "Monorepo con backend FastAPI y frontend React para la operación interna de un negocio: usuarios, scheduler de tareas y dashboards. Despliegue automatizado al hacer merge de Pull Request a main.",
    tags: ["FastAPI", "React", "Vite", "MySQL", "Nginx", "Docker Compose", "GitHub Actions"],
    highlights: [
      "Despliegue por GitHub Actions disparado al merge de PR a main",
      "Frontend servido por Nginx con proxy a la API en la red Docker",
      "Scheduler de tareas en background y documentación segmentada por dominio",
      "Hot reload en desarrollo con volúmenes Docker"
    ],
    client: "Cliente privado",
    status: "En producción"
  },
  {
    title: "Sistema de Inventario y Facturación",
    description: "Plataforma para la administración de productos, clientes, facturas y pagos, con generación de facturas en PDF, dashboards analíticos y autenticación con refresh tokens.",
    tags: ["FastAPI", "SQLAlchemy", "React", "Material UI", "MySQL", "Docker", "ReportLab", "GitHub Actions"],
    highlights: [
      "Workflow de despliegue activado al cierre de PR sobre main",
      "Generación de facturas PDF (ReportLab) desde BD o payload JSON",
      "Seeders integrales para poblar datasets demo del dashboard",
      "Autenticación JWT con access y refresh tokens independientes"
    ],
    client: "Cliente privado",
    status: "En producción"
  }
];

export const otherProjects: Project[] = [
  {
    title: "Generador de Catálogos de Productos con IA",
    description: "Pipeline que convierte fotos de productos en fichas de catálogo (PNG de 1500 × 2000) y en un catálogo PDF con la marca de cada cliente. Gemini lee los datos de las fotos y Nano Banana las retoca; los textos los dibuja el código, no la IA, así que referencias y precios salen siempre exactos.",
    tags: ["Python", "Gemini API", "Nano Banana", "Pillow", "pypdfium2", "Pydantic", "Jupyter", "pytest"],
    highlights: [
      "Extracción con IA de nombre, categoría, REF, empaque, precio y medidas desde fotos, imágenes sueltas o catálogos viejos en PDF",
      "Retoque con Nano Banana: deja solo el producto sobre fondo blanco, sin cotas, códigos ni logos",
      "Composición de la ficha con la marca del proveedor: encabezado, medidas, precio y pie con logo, teléfonos, sedes y redes",
      "Flujo multi-cliente por carpetas y regla de negocio que no procesa (ni paga el retoque de) productos sin precio",
      "Suite de tests con pytest para composición, PDF y pipeline"
    ],
    client: "Cliente privado",
    status: "En uso"
  },
  {
    title: "Mejora de Imágenes con IA",
    description: "Herramienta para mejorar banners, tarjetas y fotos con la IA de Google: retoque guiado por indicaciones, ampliación de resolución sin cambiar el encuadre y pasos locales sin costo, con un control que avisa si la IA alteró algún texto.",
    tags: ["Python", "Gemini API", "Nano Banana", "Pillow", "NumPy", "Jupyter", "pytest"],
    highlights: [
      "Retoque con Nano Banana según indicaciones (\"más luz en la cara\"), con fotos de referencia opcionales",
      "Ampliación a 2K, 4K u 8K sin cambiar contenido ni encuadre",
      "Verificación de textos antes y después de cada paso con IA: avisa si cambió una letra o un número (teléfono, correo)",
      "Pasos locales gratuitos: recorte de bordes e igualación exacta del color de marca en textos e íconos",
      "Historial por imagen con pasos numerados, costo de cada uno y opción de volver a cualquier paso"
    ]
  },
  {
    title: "Métodos Numéricos para EDERs",
    description: "Código y experimentos numéricos de mi monografía de maestría «Ecuaciones Diferenciales Estocásticas Regresivas: una Introducción» (Universidad de Antioquia, 2026), publicados para que cada resultado sea verificable y reproducible.",
    tags: ["Python", "NumPy", "SciPy", "Matplotlib", "Jupyter", "Cálculo Estocástico"],
    highlights: [
      "EDER de Black–Scholes resuelta con el esquema de Euler regresivo y comparada contra la solución exacta",
      "Análisis de convergencia: genera las figuras y la tabla de errores del capítulo 3 de la monografía",
      "Material de apoyo sobre procesos de difusión, ecuaciones de Kolmogorov y fórmula de Feynman–Kac",
      "Notebooks ejecutados, legibles directamente en GitHub sin instalar nada"
    ],
    github: "https://github.com/KevinCardenasGallego/eder-metodos-numericos",
    status: "Académico"
  },
  {
    title: "Arquitectura Lakehouse Híbrida",
    description: "Implementación de arquitectura lakehouse a gran escala integrando AWS y GCP para procesamiento optimizado de datos.",
    tags: ["PySpark", "Databricks", "Delta Lake", "AWS S3", "GCP BigQuery", "Cloud Storage"],
    highlights: [
      "Pipelines de datos procesando millones de registros",
      "Optimización significativa en costos de procesamiento",
      "Reducción de tiempos de consulta mediante arquitectura híbrida",
      "Integración serverless con AWS Lambda"
    ]
  },
  {
    title: "Soluciones de IA y Automatización",
    description: "Liderazgo de proyectos de transformación digital enfocados en inteligencia artificial y automatización de procesos.",
    tags: ["IA", "Machine Learning", "Automatización", "Python", "Cloud"],
    highlights: [
      "Transformación digital y automatización de procesos",
      "Implementación de soluciones de IA empresarial",
      "Generación de eficiencia operativa mediante data-driven decisions",
      "Metodologías ágiles y gestión de equipos multidisciplinarios"
    ]
  },
  {
    title: "Pipelines de Datos en la Nube",
    description: "Desarrollo de pipelines ETL escalables utilizando servicios cloud de GCP y AWS para procesamiento serverless.",
    tags: ["GCP Dataproc", "AWS Lambda", "BigQuery", "Python", "SQL"],
    highlights: [
      "Procesamiento serverless y escalable",
      "Integración de múltiples fuentes de datos",
      "Optimización de costos cloud",
      "Monitoreo y alertas automatizadas"
    ]
  }
];

export const allProjects: Project[] = [...productionProjects, ...otherProjects];

// Tecnologías distintas que aparecen en las etiquetas de todos los proyectos.
export const technologiesCount = new Set(allProjects.flatMap((p) => p.tags)).size;
