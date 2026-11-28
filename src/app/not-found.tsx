import { PageIntro } from "@/components/Editorial";
import { TextLink } from "@/components/Arrows";

export default function NotFound() {
  return (
    <>
      <PageIntro label="404 / Strona nie istnieje">Poza<br />planem<span>.</span></PageIntro>
      <div className="wrap section-tail not-found-links"><TextLink href="/">Strona główna</TextLink><TextLink href="/projekty">Projekty</TextLink></div>
    </>
  );
}
