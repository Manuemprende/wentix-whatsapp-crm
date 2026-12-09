/**
 * La marca Wentix AI WhatsApp CRM.
 *
 * Vive aquí, sin React, porque la usan dos mundos: los componentes (el isotipo
 * del panel lateral y del login) y el servidor (el favicon generado SVG).
 *
 * Monograma geométrico "W" con ala ascendente cian eléctrico: centrado y nítido
 * tanto en 16px (favicon) como en 32px (barra lateral).
 */

/** Cuerpo de la "W" (brazo izquierdo + vértice central): hereda `currentColor`. */
export const BRAND_MARK_BODY =
  "M3.5 6.5L7.3 17.5L12 9.5L15.4 17.5";

/** Ala derecha ascendente de la "W", siempre en cian eléctrico. */
export const BRAND_MARK_TAIL = "M15.4 17.5L20.5 6.5";

export const BRAND_MARK_STROKE = 2.8;

/** Cian sobre fondos claros (texto azul al lado). */
export const BRAND_CYAN = "#00c6f5";

/** Cian sobre el mosaico azul: un punto más claro para que no se hunda. */
export const BRAND_CYAN_ON_TILE = "#3fdcff";

/**
 * ¿Esta instancia usa la marca por defecto (Wentix CRM)? Solo entonces se
 * dibuja el isotipo propio; si un negocio cambia el nombre en Ajustes → Marca
 * sin subir logo, se dibuja su inicial white-label.
 */
export function isVoceroName(name: string): boolean {
  const n = name.trim().toLowerCase();
  return n === "wentix crm" || n === "wentix" || n === "wentix ai" || n === "vocero";
}
