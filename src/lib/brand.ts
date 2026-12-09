/**
 * La marca WACRM — Wentix AI WhatsApp CRM.
 *
 * Isotipo infinito + burbuja de WhatsApp con auricular en degradado verde
 * esmeralda → teal → azul rey, compartido entre la barra lateral, el login y
 * el favicon SVG del servidor.
 */

/** Loop izquierdo del infinito (Coexistencia / CRM). */
export const BRAND_MARK_BODY =
  "M57 42.5C51.5 34.5 43.2 29.5 33.5 29.5C19.4 29.5 8 40.9 8 55C8 69.1 19.4 80.5 33.5 80.5C43.8 80.5 52.8 74.4 57.5 65.5L63.5 56";

/** Arco derecho del infinito fusionado con la burbuja de WhatsApp. */
export const BRAND_MARK_TAIL =
  "M46.5 64L59 45.5C64.5 35.5 74.2 29.5 85 29.5C99.9 29.5 112 41.6 112 56.5C112 63.4 109.4 69.7 105.1 74.5L108.5 88.5L93.8 84.4C91 85.4 88.1 86 85 86C75.5 86 67.2 81.1 62.4 73.7";

/** Burbuja interior de WhatsApp. */
export const BRAND_MARK_BUBBLE =
  "M84.5 36.5C72.6 36.5 63 45.8 63 57.3C63 61.5 64.3 65.4 66.5 68.7L64.5 77.5L73.7 75.2C76.9 77 80.6 78 84.5 78C96.4 78 106 68.7 106 57.3C106 45.8 96.4 36.5 84.5 36.5Z";

/** Auricular blanco dentro de la burbuja. */
export const BRAND_MARK_HANDSET =
  "M78.2 48.2C77.5 48.2 76.7 48.6 76.2 49.2C75.5 50 74.8 51.3 74.8 53C74.8 54.7 75.8 56.6 77.1 58.3C78.7 60.4 81.2 62.8 84.4 64.2C86.9 65.3 88.6 65.8 89.9 65.8C91.3 65.8 92.6 65.1 93.3 64.1C93.8 63.4 94.1 62.5 94 61.8C93.9 61.3 93.5 61 92.9 60.7L90 59.3C89.4 59 88.8 59.1 88.4 59.6L87.3 60.9C87 61.3 86.5 61.4 86 61.2C84.7 60.6 82.9 59.3 81.6 57.6C81.3 57.2 81.3 56.7 81.6 56.3L82.5 55.2C82.9 54.8 83 54.2 82.8 53.7L81.6 50.6C81.3 49.9 80.9 49.3 80.4 49C79.8 48.5 79 48.2 78.2 48.2Z";

export const BRAND_MARK_STROKE = 11;

/** Verde esmeralda de marca. */
export const BRAND_CYAN = "#22c55e";

/** Verde brillante sobre mosaico oscuro/azul. */
export const BRAND_CYAN_ON_TILE = "#34d399";

/**
 * ¿Esta instancia usa la marca por defecto (WACRM / Wentix)? Solo entonces se
 * dibuja el isotipo propio; si un negocio cambia el nombre en Ajustes → Marca
 * sin subir logo, se dibuja su inicial white-label.
 */
export function isVoceroName(name: string): boolean {
  const n = name.trim().toLowerCase();
  return (
    n === "wacrm" ||
    n === "wentix crm" ||
    n === "wentix" ||
    n === "wentix ai" ||
    n === "vocero"
  );
}
