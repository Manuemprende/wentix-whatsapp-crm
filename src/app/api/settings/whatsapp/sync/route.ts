import { apiError, withAuth } from "@/lib/api";
import { canConfigure } from "@/lib/auth/roles";
import { graphRequest, MetaApiError } from "@/lib/meta/client";
import { checkRateLimit } from "@/lib/rate-limit";
import { getCredentialsByOrg } from "@/server/whatsapp/credentials";

/**
 * Dispara bajo demanda la sincronización de Coexistencia (`smb_app_data`) para
 * traer contactos (`smb_app_state_sync`) e historial (`history`) desde la app
 * de WhatsApp Business del teléfono.
 */
export const dynamic = "force-dynamic";

export const POST = withAuth(async (session) => {
  if (!canConfigure(session.role)) {
    return apiError(403, "forbidden", "Solo quien administra la cuenta puede sincronizar WhatsApp.");
  }
  if (
    !checkRateLimit(`wa-sync:${session.organizationId}`, {
      max: 5,
      windowMs: 60_000,
    }).allowed
  ) {
    return apiError(429, "rate_limit", "Espera un minuto antes de volver a sincronizar.");
  }

  const creds = await getCredentialsByOrg(session.organizationId);
  if (!creds || creds.status !== "connected") {
    return apiError(400, "not_connected", "Conecta tu número de WhatsApp primero.");
  }

  const results: { contacts: boolean; history: boolean; message?: string } = {
    contacts: false,
    history: false,
  };

  let lastError: string | undefined;
  for (const [key, syncType] of [
    ["contacts", "smb_app_state_sync"],
    ["history", "history"],
  ] as const) {
    try {
      await graphRequest(`${creds.phoneNumberId}/smb_app_data`, {
        token: creds.token,
        method: "POST",
        body: { messaging_product: "whatsapp", sync_type: syncType },
      });
      results[key] = true;
    } catch (err) {
      if (err instanceof MetaApiError) {
        lastError = err.message;
      }
    }
  }

  if (!results.contacts && !results.history) {
    return apiError(
      422,
      "sync_unavailable",
      lastError
        ? `Meta no aceptó la sincronización (${lastError}). Verifica que el número esté conectado en modo Coexistencia.`
        : "Meta no aceptó la sincronización. Esta opción aplica a números conectados en modo Coexistencia."
    );
  }

  return Response.json(
    {
      ok: true,
      ...results,
      message: "Sincronización solicitada a Meta. Los contactos y chats llegarán por webhook en unos momentos.",
    },
    { headers: { "Cache-Control": "no-store" } }
  );
});
