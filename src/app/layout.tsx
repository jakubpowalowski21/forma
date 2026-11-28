import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "FORMA® — Studio architektoniczne", template: "%s — FORMA®" },
  description: "Niezależne studio architektoniczne. Projektujemy domy, wnętrza i miejsca, w których dobrze jest być.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl">
      <body>
        <a className="skip-link" href="#tresc">Przejdź do treści</a>
        <Header />
        <main id="tresc">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
