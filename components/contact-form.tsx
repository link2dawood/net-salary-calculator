"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

type FormStatus = "idle" | "submitting" | "success" | "error";

const subjects = [
  "Segnalazione errore di calcolo",
  "Aliquota o regola non aggiornata",
  "Domanda sul calcolatore",
  "Privacy",
  "Altro",
];

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [privacyChecked, setPrivacyChecked] = useState(false);

  // Honeypot for anti-spam
  const [honeypot, setHoneypot] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Anti-spam: if honeypot is filled, silently reject
    if (honeypot) {
      setStatus("success");
      return;
    }

    setStatus("submitting");

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Add Web3Forms access key
    formData.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "");
    formData.append("from_name", "Quanto Prendo Netto");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        form.reset();
        setPrivacyChecked(false);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="contact-form-success">
        <CheckCircle className="size-12 text-emerald-500" />
        <h3>Grazie per il tuo messaggio!</h3>
        <p>
          Ti risponderemo all&apos;indirizzo email indicato. Se non ricevi risposta
          entro qualche giorno, controlla la cartella spam o scrivici direttamente
          a <a href="mailto:quantoprendonetti@gmail.com">quantoprendonetti@gmail.com</a>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      {/* Web3Forms honeypot for spam protection */}
      <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} />

      {/* Additional honeypot field - hidden from users, catches bots */}
      <input
        type="text"
        name="website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        style={{ position: "absolute", left: "-9999px" }}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="contact-form-row">
        <div className="contact-form-field">
          <label htmlFor="contact-name">Nome *</label>
          <input
            type="text"
            id="contact-name"
            name="name"
            required
            maxLength={100}
            placeholder="Il tuo nome"
            disabled={status === "submitting"}
          />
        </div>

        <div className="contact-form-field">
          <label htmlFor="contact-email">Email *</label>
          <input
            type="email"
            id="contact-email"
            name="email"
            required
            placeholder="nome@esempio.it"
            disabled={status === "submitting"}
          />
        </div>
      </div>

      <div className="contact-form-field">
        <label htmlFor="contact-subject">Oggetto / Motivo *</label>
        <select
          id="contact-subject"
          name="subject"
          required
          disabled={status === "submitting"}
        >
          <option value="">Seleziona un motivo...</option>
          {subjects.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="contact-form-field">
        <label htmlFor="contact-message">Messaggio *</label>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={20}
          maxLength={2000}
          rows={5}
          placeholder="Descrivi la tua richiesta o segnalazione..."
          disabled={status === "submitting"}
        />
        <span className="contact-form-hint">Minimo 20 caratteri</span>
      </div>

      <div className="contact-form-checkbox">
        <input
          type="checkbox"
          id="contact-privacy"
          name="privacy"
          required
          checked={privacyChecked}
          onChange={(e) => setPrivacyChecked(e.target.checked)}
          disabled={status === "submitting"}
        />
        <label htmlFor="contact-privacy">
          Ho letto l&apos;<Link href="/privacy">informativa privacy</Link> e
          acconsento al trattamento dei dati inseriti per ricevere risposta
          alla mia richiesta. *
        </label>
      </div>

      {status === "error" && (
        <div className="contact-form-error">
          <AlertCircle className="size-5" />
          <span>
            Invio non riuscito. Riprova tra qualche minuto oppure scrivici a{" "}
            <a href="mailto:quantoprendonetti@gmail.com">quantoprendonetti@gmail.com</a>.
          </span>
        </div>
      )}

      <button
        type="submit"
        className="contact-form-submit"
        disabled={status === "submitting" || !privacyChecked}
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="size-5 animate-spin" />
            Invio in corso...
          </>
        ) : (
          <>
            <Send className="size-5" />
            Invia messaggio
          </>
        )}
      </button>
    </form>
  );
}
