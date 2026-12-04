import { useState, type FormEvent } from "react";
import { PROFILE, type FormText } from "../content";
import { TerminalBar } from "./TerminalBar";

type Status = "idle" | "sending" | "success" | "error" | "mailto";

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

const field =
  "w-full rounded-md border border-line bg-canvas px-3 py-2.5 text-heading placeholder-muted focus:border-accent focus:outline-none focus-visible:ring-1 focus-visible:ring-accent";
const label = "mb-1.5 block font-mono text-sm text-accent";

/**
 * Envoie le message via Web3Forms si VITE_WEB3FORMS_KEY est défini,
 * sinon ouvre le client mail du visiteur (mailto) en secours.
 */
export function ContactForm({ form }: { form: FormText }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  function openMailClient() {
    const subject = encodeURIComponent(`Projet : message de ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus("mailto");
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!WEB3FORMS_KEY) return openMailClient();

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio : message de ${name}`,
          from_name: name,
          name,
          email,
          message,
          botcheck,
        }),
      });
      const data = (await res.json()) as { success?: boolean };
      if (!res.ok || !data.success) throw new Error("submit failed");
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  const sending = status === "sending";

  return (
    <form onSubmit={onSubmit} className="overflow-hidden rounded-lg border border-line bg-canvas">
      <TerminalBar title={form.terminal} />
      <div className="space-y-4 p-5">
        <div>
          <label htmlFor="name" className={label}>
            {form.name}
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={field}
          />
        </div>
        <div>
          <label htmlFor="email" className={label}>
            {form.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={field}
          />
        </div>
        <div>
          <label htmlFor="message" className={label}>
            {form.project}
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={form.placeholder}
            className={`${field} resize-none`}
          />
        </div>
        {/* Piège anti-spam : invisible pour les humains */}
        <input
          type="checkbox"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          className="hidden"
          checked={botcheck}
          onChange={(e) => setBotcheck(e.target.checked)}
        />
        <button type="submit" disabled={sending} className="btn-primary w-full px-4 py-3 disabled:opacity-60">
          {sending ? form.sending : form.submit}
        </button>
        <div role="status" aria-live="polite" className="text-sm">
          {status === "success" && <p className="text-success">{form.success}</p>}
          {(status === "error" || status === "mailto") && (
            <p className="text-muted">
              {status === "error" ? form.error : form.opened}{" "}
              <a href={`mailto:${PROFILE.email}`} className="focus-ring text-accent underline">
                {PROFILE.email}
              </a>
              .
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
