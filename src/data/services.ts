import { photos } from "./projects";

export const services = [
  {
    slug: "architektura", label: "Architektura", title: "Architektura budynków", photo: photos.forest,
    intro: "Projektujemy domy i obiekty komercyjne. Zaczynamy od terenu, światła i potrzeb osób, które będą korzystać z budynku.",
    scope: ["Analiza działki i uwarunkowań", "Koncepcja i projekt architektoniczny", "Dokumentacja w uzgodnionym zakresie", "Wsparcie podczas realizacji"],
  },
  {
    slug: "wnetrza", label: "Wnętrza", title: "Projektowanie wnętrz", photo: photos.apartment,
    intro: "Porządkujemy układ pomieszczeń, dobieramy materiały i konstruujemy światło. Detale zabudowy opracowujemy razem z całym wnętrzem.",
    scope: ["Układ funkcjonalny i koncepcja wnętrza", "Dobór wykończeń i oświetlenia", "Rysunki zabudowy na wymiar", "Zestawienie wyposażenia"],
  },
  {
    slug: "koncepcje", label: "Koncepcje", title: "Koncepcje architektoniczne", photo: photos.pavilion,
    intro: "Sprawdzamy możliwości miejsca, zanim zapadną decyzje o budowie. Pokazujemy warianty i omawiamy ich konsekwencje dla programu, kosztów i otoczenia.",
    scope: ["Studium potencjału działki lub lokalu", "Analiza nasłonecznienia i otoczenia", "Warianty układu lub bryły", "Wizualne przedstawienie koncepcji"],
  },
  {
    slug: "konsultacje", label: "Konsultacje", title: "Konsultacje projektowe", photo: photos.drafting,
    intro: "Omawiamy konkretny problem projektowy. Możemy przyjrzeć się mieszkaniu przed zakupem, przeanalizować rzut lub pomóc zawęzić wybór materiałów.",
    scope: ["Przegląd materiałów przed spotkaniem", "Rozmowa online lub na miejscu", "Podsumowanie ustaleń i kolejnych kroków"],
  },
] as const;
