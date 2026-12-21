import type { Venue } from "./types";

// Shown while the directory is empty and examples are enabled. These rows never reach Supabase.
const example = { certified_on: null, website: null };
export const sampleVenues: Venue[] = [
  {
    ...example,
    id: "1",
    slug: "demo-hotel",
    name: "Hotel Brisa de Papel",
    category: "hotel",
    city: "Bogotá",
    country: "CO",
    summary_en: "Ask at reception for a quieter check-in area or a sensory kit.",
    summary_es: "Pide en recepción un espacio tranquilo para registrarte o un kit sensorial.",
    features: ["quiet_space", "sensory_kit", "trained_staff"],
  },
  {
    ...example,
    id: "2",
    slug: "demo-restaurant",
    name: "Café Nube de Sol",
    category: "restaurant",
    city: "Mérida",
    country: "MX",
    summary_en: "The first hour of breakfast has softer lighting and no background music.",
    summary_es: "La primera hora del desayuno tiene luz tenue y no hay música de fondo.",
    features: ["low_sensory_hours", "visual_guides"],
  },
  {
    ...example,
    id: "3",
    slug: "demo-museum",
    name: "Museo Isla Imaginaria",
    category: "attraction",
    city: "Panamá",
    country: "PA",
    summary_en: "Preview the galleries with a visual guide and ask about waiting outside the line.",
    summary_es: "Conoce las salas con una guía visual y pregunta cómo esperar fuera de la fila.",
    features: ["flexible_queue", "visual_guides", "quiet_space"],
  },
];
