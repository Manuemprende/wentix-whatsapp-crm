import type { Branding } from "@/lib/branding";
import {
  BRAND_CYAN,
  BRAND_CYAN_ON_TILE,
  BRAND_MARK_BODY,
  BRAND_MARK_BUBBLE,
  BRAND_MARK_HANDSET,
  BRAND_MARK_STROKE,
  BRAND_MARK_TAIL,
  isVoceroName,
} from "@/lib/brand";
import { faviconHref, faviconInitial } from "@/lib/favicon";
import { cn } from "@/lib/utils";

/**
 * Lo que la marca necesita para dibujarse: el nombre, el acento y si hay
 * logo subido (el acento entra en la URL versionada del icono generado).
 */
export type BrandingMark = Pick<Branding, "name" | "accent" | "favicon">;

/**
 * Isotipo WACRM (Infinito + burbuja de WhatsApp con auricular en degradado
 * verde esmeralda → teal → azul rey).
 */
export function BrandMark({
  className,
  cyan = BRAND_CYAN,
}: {
  className?: string;
  cyan?: string;
}) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={className} fill="none">
      <defs>
        <linearGradient id="wacrm-g-left" x1="12" y1="24" x2="66" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0ea58a" />
          <stop offset="55%" stopColor="#0f766e" />
          <stop offset="100%" stopColor="#1e40af" />
        </linearGradient>
        <linearGradient id="wacrm-g-right" x1="48" y1="22" x2="108" y2="98" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={cyan} />
          <stop offset="50%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
        <linearGradient id="wacrm-g-bubble" x1="56" y1="30" x2="102" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="55%" stopColor="#0d9488" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      <path
        d={BRAND_MARK_BODY}
        stroke="url(#wacrm-g-left)"
        strokeWidth={BRAND_MARK_STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={BRAND_MARK_TAIL}
        stroke="url(#wacrm-g-right)"
        strokeWidth={BRAND_MARK_STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d={BRAND_MARK_BUBBLE} fill="url(#wacrm-g-bubble)" />
      <path d={BRAND_MARK_HANDSET} fill="#ffffff" />
    </svg>
  );
}

/**
 * Mosaico cuadrado con el isotipo WACRM (o el logo subido en Ajustes → Marca).
 */
export function BrandTile({
  branding,
  className,
}: {
  branding: BrandingMark;
  className?: string;
}) {
  const isDefaultMark = !branding.favicon && isVoceroName(branding.name);
  return (
    <span
      className={cn(
        isDefaultMark
          ? "flex shrink-0 items-center justify-center overflow-hidden bg-slate-950 text-white shadow-sm ring-1 ring-white/10"
          : "brand-tile flex shrink-0 items-center justify-center overflow-hidden text-brand-fg",
        className
      )}
      aria-hidden
    >
      {branding.favicon ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={faviconHref(branding)}
          alt=""
          className="h-full w-full object-contain"
        />
      ) : isDefaultMark ? (
        <BrandMark className="h-[84%] w-[84%]" cyan={BRAND_CYAN_ON_TILE} />
      ) : (
        <span className="font-bold leading-none">{faviconInitial(branding.name)}</span>
      )}
    </span>
  );
}

const WORDMARK_SIZE = {
  md: "text-[21px]",
  lg: "text-[30px]",
} as const;

const MARK_SIZE = {
  md: "h-[24px] w-[24px]",
  lg: "h-[34px] w-[34px]",
} as const;

const TILE_SIZE = {
  md: "h-[30px] w-[30px] rounded-[9px] text-[15px]",
  lg: "h-[44px] w-[44px] rounded-[13px] text-[22px]",
} as const;

/**
 * La marca completa, como en la cabecera de la landing: trazo + wordmark
 * "vocero" en minúsculas y bien apretado. Una instancia rebautizada ve en su
 * lugar el mosaico con la inicial y su nombre (white-label). Con logo subido
 * gana el logo, se llame como se llame: quien sube un archivo quiere verlo.
 */
export function BrandLogo({
  branding,
  size = "md",
  className,
}: {
  branding: BrandingMark;
  size?: keyof typeof WORDMARK_SIZE;
  className?: string;
}) {
  if (isVoceroName(branding.name) && !branding.favicon) {
    return (
      <span className={cn("flex items-center gap-2 text-foreground", className)}>
        <BrandMark className={cn("shrink-0 text-brand", MARK_SIZE[size])} />
        <span
          className={cn(
            "font-[800] leading-none tracking-[-0.045em]",
            WORDMARK_SIZE[size]
          )}
        >
          vocero
        </span>
      </span>
    );
  }
  return (
    <span className={cn("flex min-w-0 items-center gap-2.5", className)}>
      <BrandTile branding={branding} className={TILE_SIZE[size]} />
      <span
        className={cn(
          "truncate font-[750] leading-none tracking-tight",
          size === "lg" ? "text-[26px]" : "text-[17px]"
        )}
      >
        {branding.name}
      </span>
    </span>
  );
}
