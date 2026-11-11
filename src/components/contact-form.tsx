"use client";

import { useRef, useState, type FormEvent } from "react";

export function ContactForm({
  mode = "contact",
}: {
  mode?: "contact" | "project";
} = {}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const submissionInProgress = useRef(false);
  const idempotencyKey = useRef<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionInProgress.current) {
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const requestType = String(formData.get("requestType") || "");
    const organization = String(formData.get("organization") || "").trim();
    const budget = String(formData.get("budget") || "").trim();
    const description = String(formData.get("description") || "");
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      subject:
        mode === "project"
          ? `Demande de collaboration — ${requestType}`
          : String(formData.get("subject") || ""),
      message:
        mode === "project"
          ? [
              organization ? `Organisation : ${organization}` : "",
              `Type de demande : ${requestType}`,
              budget ? `Budget indicatif : ${budget}` : "",
              `Description du besoin :\n${description}`,
            ]
              .filter(Boolean)
              .join("\n\n")
          : String(formData.get("message") || ""),
      website: String(formData.get("website") || ""),
    };

    submissionInProgress.current = true;
    setIsSubmitting(true);
    setStatusType("loading");
    setStatusMessage("Transmission de votre message en cours...");
    idempotencyKey.current ??= crypto.randomUUID();

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": idempotencyKey.current,
        },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as {
        success?: boolean;
        confirmationSent?: boolean;
        error?: string;
      };

      if (!response.ok || !result.success) {
        setStatusType("error");
        setStatusMessage(
          result.error ||
            "Une erreur est survenue lors de la transmission de votre message. Veuillez réessayer ultérieurement.",
        );
        if (response.status < 500 && response.status !== 429) {
          idempotencyKey.current = null;
        }
        return;
      }

      form.reset();
      idempotencyKey.current = null;
      setStatusType("success");
      setStatusMessage(
        result.confirmationSent
          ? "Votre message a été transmis avec succès. Merci pour votre prise de contact. Je vous répondrai dans les meilleurs délais."
          : "Votre message a bien été transmis. L’e-mail de confirmation n’a pas pu être envoyé ; je vous répondrai dans les meilleurs délais.",
      );
    } catch {
      setStatusType("error");
      setStatusMessage(
        "Une erreur est survenue lors de la transmission de votre message. Veuillez réessayer ultérieurement.",
      );
    } finally {
      submissionInProgress.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      aria-busy={isSubmitting}
    >
      <div className="contact-form-honeypot" aria-hidden="true">
        <label>
          Ne pas remplir
          <input
            autoComplete="off"
            name="website"
            tabIndex={-1}
          />
        </label>
      </div>
      <div className="form-row">
        <label>
          {mode === "project" ? "Nom et prénom" : "Votre nom"}
          <input autoComplete="name" name="name" required />
        </label>
        <label>
          Votre e-mail
          <input autoComplete="email" name="email" type="email" required />
        </label>
      </div>
      {mode === "project" ? (
        <>
          <label>
            Organisation <span>(facultatif)</span>
            <input autoComplete="organization" name="organization" />
          </label>
          <label>
            Type de demande
            <select name="requestType" required defaultValue="">
              <option value="" disabled>
                Sélectionner un domaine
              </option>
              <option>Maintenance industrielle et expertise technique</option>
              <option>Solutions numériques</option>
              <option>Gestion de projets et développement</option>
              <option>Rédaction professionnelle et documentation</option>
              <option>Autre demande</option>
            </select>
          </label>
          <label>
            Budget indicatif <span>(facultatif)</span>
            <input
              name="budget"
              type="text"
              autoComplete="off"
              placeholder="Montant ou fourchette, si défini"
            />
          </label>
          <label>
            Description du besoin
            <textarea name="description" rows={5} required />
          </label>
        </>
      ) : (
        <>
          <label>
            Objet
            <input name="subject" required />
          </label>
          <label>
            Votre message
            <textarea name="message" rows={5} required />
          </label>
        </>
      )}
      <button
        className="button button-primary"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <span className="contact-form-spinner" aria-hidden="true" />
            Transmission en cours...
          </>
        ) : (
          <>
            {mode === "project" ? "Envoyer la demande" : "Envoyer le message"}{" "}
            <span aria-hidden="true">↗</span>
          </>
        )}
      </button>
      <p
        className={`form-note contact-form-status contact-form-status--${statusType}`}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {statusMessage || "Veuillez remplir les champs obligatoires pour envoyer votre demande."}
      </p>
    </form>
  );
}
