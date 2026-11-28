import { z } from "zod";

export const contactProjectTypes = [
  "Dom jednorodzinny",
  "Wnętrze",
  "Obiekt komercyjny",
  "Koncepcja lub konsultacja",
  "Inny projekt",
] as const;

export const formErrors = {
  unavailable: "Formularz jest teraz niedostępny. Spróbuj ponownie później.",
  invalid: "Sprawdź dane w formularzu i spróbuj ponownie.",
  failed: "Nie udało się wysłać wiadomości. Spróbuj ponownie.",
};

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Wpisz imię i nazwisko.").max(100, "Wpisz maksymalnie 100 znaków."),
  email: z.string().trim().max(254).pipe(z.email("Wpisz poprawny adres e-mail.")),
  projectType: z.enum(contactProjectTypes, { error: "Wybierz rodzaj projektu." }),
  message: z.string().trim().min(10, "Opisz swój projekt w co najmniej 10 znakach.").max(3000, "Skróć wiadomość do 3000 znaków."),
  consent: z.boolean().refine((value) => value, "Zaznacz zgodę, aby wysłać wiadomość."),
});

export type ContactData = z.infer<typeof contactSchema>;
