/**
 * POST /api/contact — fonction serverless Vercel.
 * Reçoit le formulaire du portfolio et l'envoie par email via Resend,
 * depuis le domaine vérifié rakotna.me (SPF + DKIM), pour éviter le dossier spam.
 *
 * Variables d'environnement (Vercel > Settings > Environment Variables) :
 *   RESEND_API_KEY  clé secrète Resend (obligatoire, ne jamais la commiter)
 *   CONTACT_TO      destinataire (facultatif, par défaut DEFAULT_TO ci-dessous)
 *   CONTACT_FROM    expéditeur (facultatif, par défaut DEFAULT_FROM ci-dessous)
 */

// Fichier autonome : pas d'import local (le runtime ESM de Vercel exige des extensions .js).
const DEFAULT_TO = "fanantenanaezra@gmail.com";
const DEFAULT_FROM = "Portfolio <contact@rakotna.me>";

declare const process: { env: Record<string, string | undefined> };

const LIMITS = { name: 100, email: 200, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO || DEFAULT_TO;
  const from = process.env.CONTACT_FROM || DEFAULT_FROM;
  if (!apiKey) {
    console.error("contact: variable RESEND_API_KEY manquante");
    return json({ ok: false, error: "server_config" }, 500);
  }

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: "bad_request" }, 400);
  }

  // Piège anti-robot : un humain ne coche jamais ce champ invisible.
  // On répond « succès » pour ne pas renseigner le robot.
  if (data.botcheck) return json({ ok: true });

  const name = String(data.name ?? "").trim();
  const email = String(data.email ?? "").trim();
  const message = String(data.message ?? "").trim();

  if (
    !name || name.length > LIMITS.name ||
    !EMAIL_RE.test(email) || email.length > LIMITS.email ||
    !message || message.length > LIMITS.message
  ) {
    return json({ ok: false, error: "invalid" }, 400);
  }

  // Retirer les retours à la ligne du sujet (injection d'en-têtes)
  const subject = `Portfolio : message de ${name.replace(/[\r\n]+/g, " ")}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email, // « Répondre » dans Gmail écrit directement au visiteur
      subject,
      text: `${message}\n\n— ${name} <${email}>`,
      html: `<p style="white-space:pre-wrap">${escapeHtml(message)}</p><hr><p>${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>`,
    }),
  });

  if (!res.ok) {
    console.error("contact: Resend a répondu", res.status, await res.text());
    return json({ ok: false, error: "send_failed" }, 502);
  }
  return json({ ok: true });
}
