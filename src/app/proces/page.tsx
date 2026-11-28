import type { Metadata } from "next";
import { ContactBand, PageIntro } from "@/components/Editorial";
import { ProcessTimeline } from "@/components/ProcessTimeline";

export const metadata: Metadata = {
  title: "Proces",
  description: "Pięć etapów projektowania w studiu FORMA, od pierwszej rozmowy do wsparcia podczas realizacji.",
};

export default function ProcessPage() {
  return (
    <>
      <PageIntro label="04 / Proces">Jak<br />pracujemy<span>.</span></PageIntro>
      <section className="process-section technical-grid">
        <div className="wrap">
          <p className="mono process-label">Oś projektu / 01—05</p>
          <ProcessTimeline />
        </div>
      </section>
      <ContactBand />
    </>
  );
}
