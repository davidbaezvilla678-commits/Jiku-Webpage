import type { ReactNode } from "react";

export const LOGO_URL =
  "https://media.base44.com/images/public/6a0baacf0e4296f296e3dbf7/db409e7fa_ChatGPTImageMay18202606_05_34PM.png";

type Item = { title: string; description: string; icon: ReactNode };

export const SERVICES: (Item & { features: string[] })[] = [
  {
    title: "Módulo de Presencia",
    description: "Tu marca visible las 24 horas. Diseñamos tu página web y gestionamos tus redes sociales con inteligencia artificial.",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </>
    ),
    features: [
      "Página web optimizada para conversión",
      "Contenido para redes generado con IA",
      "Programación y publicación automática",
      "Análisis de rendimiento mensual",
    ],
  },
  {
    title: "Módulo de Atención",
    description: "Un asistente virtual que atiende, responde y agenda por ti. Tus clientes reciben atención instantánea, sin esperas.",
    icon: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
    features: [
      "Chatbot inteligente en tu web y WhatsApp",
      "Respuestas personalizadas a cada cliente",
      "Reservas y citas automatizadas",
      "Disponible 24/7, sin costo extra de personal",
    ],
  },
  {
    title: "Módulo de Optimización",
    description: "Elimina las tareas repetitivas que te roban tiempo. Automatizamos tus procesos internos para que te enfoques en crecer.",
    icon: (
      <>
        <path d="M12 20V10" />
        <path d="M18 20V4" />
        <path d="M6 20v-4" />
      </>
    ),
    features: [
      "Facturación y recordatorios automáticos",
      "Seguimiento de clientes y leads",
      "Integración con tus herramientas actuales",
      "Reportes inteligentes de tu negocio",
    ],
  },
];

export const REASONS: Item[] = [
  {
    title: "Pensado para ti",
    description: "No somos una agencia genérica. Cada solución se diseña para las necesidades reales de tu negocio local.",
    icon: (
      <>
        <path d="M20 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </>
    ),
  },
  {
    title: "Resultados rápidos",
    description: "En menos de 2 semanas tu negocio ya tiene presencia digital profesional y automatizaciones funcionando.",
    icon: (
      <>
        <path d="m13 2-2 2.5h3L12 7" />
        <path d="M10 14v-3" />
        <path d="M14 14v-3" />
        <path d="M11 19H6.9a2.9 2.9 0 0 1 0-5.8A2.9 2.9 0 0 1 12 10a2.9 2.9 0 0 1 5.1 3.2H17a3 3 0 0 1 0 6h-3" />
        <path d="M12 19v3" />
      </>
    ),
  },
  {
    title: "Sin complicaciones",
    description: "Tú manejas tu negocio, nosotros nos encargamos de la tecnología. Sin jerga técnica, sin dolores de cabeza.",
    icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  },
  {
    title: "Crece sin límites",
    description: "Nuestras soluciones escalan contigo. Desde tu primer chatbot hasta la automatización total de tu operación.",
    icon: (
      <>
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </>
    ),
  },
];
