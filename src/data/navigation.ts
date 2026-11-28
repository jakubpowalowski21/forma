export const navigation = [
  { label: "Studio", href: "/studio" },
  { label: "Projekty", href: "/projekty" },
  { label: "Usługi", href: "/uslugi" },
  { label: "Proces", href: "/proces" },
  { label: "Kontakt", href: "/kontakt" },
] as const;

export const studioEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "kontakt@forma.example";
