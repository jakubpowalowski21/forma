"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactProjectTypes, contactSchema, formErrors, type ContactData } from "@/lib/contact";
import { LongArrow } from "./Arrows";

export function ContactForm() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "", consent: false },
  });
  const [notice, setNotice] = useState<{ type: "success" | "error"; message: string }>();

  async function send(data: ContactData) {
    try {
      const response = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const result = await response.json();
        setNotice({ type: "error", message: result.message ?? formErrors.failed });
        return;
      }
      reset();
      setNotice({ type: "success", message: "Dziękujemy. Twoja wiadomość została wysłana." });
    } catch {
      setNotice({ type: "error", message: formErrors.failed });
    }
  }

  return (
    <form className="contact-form" onSubmit={(event) => { setNotice(undefined); void handleSubmit(send)(event); }} noValidate aria-busy={isSubmitting}>
      <fieldset disabled={isSubmitting}>
        <div className="form-field">
          <label htmlFor="contact-name">Imię i nazwisko</label>
          <input id="contact-name" autoComplete="name" maxLength={100} required placeholder="Wpisz imię i nazwisko" aria-invalid={!!errors.name} aria-describedby={errors.name ? "error-name" : undefined} {...register("name")} />
          {errors.name && <span id="error-name" className="field-error" role="alert">{errors.name.message}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">E-mail</label>
          <input id="contact-email" type="email" autoComplete="email" maxLength={254} required placeholder="Wpisz adres e-mail" aria-invalid={!!errors.email} aria-describedby={errors.email ? "error-email" : undefined} {...register("email")} />
          {errors.email && <span id="error-email" className="field-error" role="alert">{errors.email.message}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="contact-type">Rodzaj projektu</label>
          <select id="contact-type" defaultValue="" required aria-invalid={!!errors.projectType} aria-describedby={errors.projectType ? "error-type" : undefined} {...register("projectType")}>
            <option value="" disabled>Wybierz z listy</option>
            {contactProjectTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
          {errors.projectType && <span id="error-type" className="field-error" role="alert">{errors.projectType.message}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="contact-message">Wiadomość</label>
          <textarea id="contact-message" rows={4} maxLength={3000} required placeholder="Napisz kilka słów o swoim projekcie" aria-invalid={!!errors.message} aria-describedby={errors.message ? "error-message" : undefined} {...register("message")} />
          {errors.message && <span id="error-message" className="field-error" role="alert">{errors.message.message}</span>}
        </div>
        <div className="form-consent">
          <label><input type="checkbox" required aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "error-consent" : undefined} {...register("consent")} />Wyrażam zgodę na przetwarzanie danych z formularza w celu udzielenia odpowiedzi na moje zapytanie.</label>
          <Link href="/polityka-prywatnosci">Polityka prywatności</Link>
          {errors.consent && <span id="error-consent" className="field-error" role="alert">{errors.consent.message}</span>}
        </div>
        <button className="form-submit" type="submit"><span className="mono">{isSubmitting ? "Wysyłanie…" : "Wyślij wiadomość"}</span><LongArrow /></button>
      </fieldset>
      <div className="form-feedback" aria-live="polite">
        {notice && <p className={notice.type === "error" ? "field-error" : "form-success"}>{notice.message}</p>}
      </div>
    </form>
  );
}
