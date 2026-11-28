import type { Metadata } from "next";
import { PageIntro } from "@/components/Editorial";
import { studioEmail } from "@/data/navigation";

export const metadata: Metadata = { title: "Polityka prywatności" };

export default function PrivacyPage() {
  return (
    <>
      <PageIntro label="Informacje o danych" className="privacy-intro">Polityka<br />prywatności<span>.</span></PageIntro>
      <div className="wrap legal-copy">
        <p className="legal-note">Treść demonstracyjna. Przed uruchomieniem serwisu wymaga uzupełnienia danymi administratora i dostosowania do jego zasad przechowywania danych.</p>
        <section>
          <h2>Administrator i kontakt</h2>
          <p>Administratorem danych z formularza jest podmiot prowadzący studio FORMA. Pytania dotyczące danych osobowych można kierować na adres {studioEmail}.</p>
        </section>
        <section>
          <h2>Cel i zakres przetwarzania</h2>
          <p>Formularz przekazuje imię i nazwisko, adres e-mail, rodzaj projektu oraz treść wiadomości. Dane służą udzieleniu odpowiedzi i są przetwarzane na podstawie zgody udzielonej w formularzu, zgodnie z art. 6 ust. 1 lit. a RODO. Podanie danych jest dobrowolne i niezbędne do wysłania zapytania przez formularz.</p>
        </section>
        <section>
          <h2>Dostawcy i przechowywanie</h2>
          <p>Formularz przesyła wiadomości przez Resend. Informacje o przetwarzaniu i możliwych transferach danych poza Europejski Obszar Gospodarczy opisuje <a href="https://resend.com/legal/dpa">umowa powierzenia przetwarzania danych Resend</a>.</p>
          <p>Korespondencja jest przechowywana przez okres potrzebny do obsługi zapytania. W razie dalszej współpracy mogą obowiązywać inne podstawy i okresy przechowywania.</p>
        </section>
        <section>
          <h2>Twoje prawa</h2>
          <p>Możesz wycofać zgodę w dowolnym momencie. Wycofanie zgody pozostaje bez wpływu na zgodność z prawem wcześniejszego przetwarzania. Możesz również żądać dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania i przeniesienia w przypadkach przewidzianych w RODO. Masz prawo złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych.</p>
        </section>
        <section>
          <h2>Media i analityka</h2>
          <p>Fotografie i fonty serwujemy z tej samej witryny. Projekt nie używa narzędzi marketingowych ani analitycznych.</p>
        </section>
      </div>
    </>
  );
}
