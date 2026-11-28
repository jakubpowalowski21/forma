import type { PhotoAsset } from "@/components/Photo";

export function stock(file: string, pexels: number, alt: string, position?: string): PhotoAsset {
  return { file, pexels, alt, position };
}

export const photos = {
  hero: stock("hero-bochum", 21415155, "Geometryczna bryła z betonu i szkła widziana od strony ulicy", "50% 52%"),
  forest: stock("forest-house", 7598374, "Drewniany dom z dużymi przeszkleniami otoczony zielenią", "50% 53%"),
  forestSide: stock("forest-side", 7598375, "Boczny widok drewnianego domu w otoczeniu drzew"),
  forestWood: stock("forest-wood", 7587825, "Drewniana elewacja i przeszklenia współczesnego domu"),
  forestLight: stock("forest-light", 11516766, "Światło słoneczne przecinające sosnowy las"),
  apartment: stock("apartment", 7166945, "Jasny salon w ciepłych odcieniach z drewnianymi akcentami"),
  apartmentHall: stock("apartment-hall", 6312073, "Przejście między przedpokojem a częścią dzienną"),
  apartmentLiving: stock("apartment-living", 6890397, "Otwarta przestrzeń dzienna z jasnym drewnem"),
  pavilion: stock("pavilion", 11312129, "Betonowa elewacja z dużymi przeszkleniami"),
  villa: stock("villa", 38808615, "Współczesna geometryczna fasada z jasnego betonu"),
  villaLiving: stock("villa-living", 3747073, "Wnętrze z miękkim światłem i naturalnymi materiałami"),
  studio: stock("studio17", 6207946, "Minimalistyczne mieszkanie z drewnianą ścianą i szklanymi podziałami"),
  studioLight: stock("studio-light", 19049997, "Pas światła na ścianie w minimalistycznym wnętrzu"),
  studioOffice: stock("studio-office", 30609234, "Przestrzeń do pracy oświetlona dziennym światłem"),
  atelier: stock("atelier", 35879031, "Kawiarnia z obszernym przeszkleniem i naturalnymi materiałami"),
  atelierCounter: stock("atelier-counter", 7565592, "Detal lady we wnętrzu kawiarni"),
  atelierRoom: stock("atelier-room", 29394569, "Kameralne wnętrze kawiarni"),
  concrete: stock("concrete-detail", 7078411, "Jasny geometryczny detal elewacji przecięty cieniem"),
  grid: stock("concrete-grid", 3038740, "Rytm modułów i cieni na elewacji"),
  glass: stock("facade-glass", 17660884, "Okna odbijające niebo w betonowej fasadzie"),
  living: stock("living-light", 6636309, "Przestrzeń mieszkalna rozświetlona światłem dziennym"),
  workspace: stock("workspace", 6614823, "Stół roboczy w pracowni projektowej"),
  drafting: stock("drafting", 6285159, "Dłonie i narzędzia nad rysunkiem architektonicznym"),
  portraitOne: stock("work-portrait", 5582589, "Projektantka przy biurku, zdjęcie ilustracyjne", "57% 50%"),
  portraitTwo: stock("work-portrait-2", 3760532, "Projektant przy szkicowniku, zdjęcie ilustracyjne", "52% 38%"),
};

export const projectFilters = [
  { value: "wszystkie", label: "Wszystkie" },
  { value: "domy", label: "Domy" },
  { value: "wnetrza", label: "Wnętrza" },
  { value: "komercyjne", label: "Komercyjne" },
] as const;

type Category = (typeof projectFilters)[number]["value"];

export type Project = {
  slug: string;
  name: string;
  index: string;
  category: Exclude<Category, "wszystkie">;
  type: string;
  year: number;
  location: string;
  area: number;
  cover: PhotoAsset;
  heading: string;
  description: [string, string];
  gallery: [PhotoAsset, PhotoAsset, PhotoAsset, PhotoAsset, PhotoAsset];
};

export const projects: Project[] = [
  {
    slug: "dom-w-lesie", name: "Dom w lesie", index: "01", category: "domy", type: "Dom jednorodzinny", year: 2026,
    location: "Puszcza Notecka", area: 168, cover: photos.forest, heading: "Dom na skraju polany.",
    description: [
      "Rzut domu wynika z układu drzew na działce. Niska, wydłużona bryła biegnie wzdłuż krawędzi polany, a część dzienna otwiera się na światło od zachodu. Od strony lasu elewacja ma mniej otworów i zapewnia prywatność sypialniom.",
      "Drewno na elewacji z czasem poszarzeje. Szerokie przejście między salonem a tarasem pozwala zostawić jadalnię pod otwartym niebem przez znaczną część roku.",
    ],
    gallery: [photos.forestSide, photos.forestLight, photos.forestWood, photos.concrete, photos.forest],
  },
  {
    slug: "apartament-04", name: "Apartament 04", index: "02", category: "wnetrza", type: "Wnętrze", year: 2025,
    location: "Warszawa", area: 94, cover: photos.apartment, heading: "Codzienność w cieplejszym świetle.",
    description: [
      "Środek mieszkania zajmuje zabudowa z jasnego drewna. Od wejścia mieści garderobę, od salonu staje się kuchnią, a za jej krótszą ścianą zaczyna się prywatna część mieszkania.",
      "Naturalny tynk, dąb i tkaniny rozpraszają światło wpadające przez zachodnie okna. Wieczorem lampy oświetlają wybrane powierzchnie, od stołu po wnękę do czytania.",
    ],
    gallery: [photos.apartmentLiving, photos.apartmentHall, photos.studioLight, photos.living, photos.apartment],
  },
  {
    slug: "pawilon-m", name: "Pawilon M", index: "03", category: "komercyjne", type: "Obiekt komercyjny", year: 2024,
    location: "Wrocław", area: 312, cover: photos.pavilion, heading: "Miejsce otwarte na miasto.",
    description: [
      "Pawilon domyka krawędź placu, zachowując widok na zieleń po drugiej stronie działki. Podcień tworzy zadaszone przejście między ulicą a salą spotkań.",
      "Prosta konstrukcja pozwala dzielić wnętrze w zależności od wydarzenia. Surowy beton podkreśla rytm słupów, a przeszklenia otwierają salę na przechodniów.",
    ],
    gallery: [photos.hero, photos.glass, photos.grid, photos.concrete, photos.pavilion],
  },
  {
    slug: "villa-s", name: "Villa S", index: "04", category: "domy", type: "Dom jednorodzinny", year: 2024,
    location: "okolice Krakowa", area: 228, cover: photos.villa, heading: "Dwa skrzydła, jeden ogród.",
    description: [
      "Dwa skrzydła domu obejmują ogród od północy i wschodu. W niższym mieści się część dzienna, a w wyższym sypialnie z widokiem ponad sąsiednimi dachami.",
      "Ogródek śródziemnomorski osłania od ulicy betonowa ściana. Wzdłuż niej biegnie zadaszona ścieżka prowadząca do wejścia.",
    ],
    gallery: [photos.villaLiving, photos.grid, photos.concrete, photos.studioLight, photos.villa],
  },
  {
    slug: "studio-17", name: "Studio 17", index: "05", category: "wnetrza", type: "Wnętrze", year: 2023,
    location: "Poznań", area: 48, cover: photos.studio, heading: "Mały metraż, pełny plan.",
    description: [
      "Studio łączy mieszkanie i miejsce do pracy na 48 metrach kwadratowych. Drewniana zabudowa porządkuje przechowywanie, a szklana przegroda doświetla strefę wejścia.",
      "Biurko mieści się przy oknie. Po godzinach zasłona odcina miejsce pracy od pokoju, a stół na co dzień służy zarówno do rysowania, jak i do wspólnych posiłków.",
    ],
    gallery: [photos.studioOffice, photos.studioLight, photos.apartmentHall, photos.living, photos.studio],
  },
  {
    slug: "atelier-n", name: "Atelier N", index: "06", category: "komercyjne", type: "Obiekt komercyjny", year: 2022,
    location: "Łódź", area: 126, cover: photos.atelier, heading: "Pracownia przy ulicy.",
    description: [
      "Atelier mieści kawiarnię i miejsce warsztatów. Od ulicy widać wspólny stół, a w głębi lokalu są mniejsze miejsca do pracy i rozmów.",
      "Lada skupia ruch w centralnej części wnętrza. Oświetlenie, ustawienie mebli i akustyczny sufit pomagają korzystać z obu stref równocześnie.",
    ],
    gallery: [photos.atelierRoom, photos.atelierCounter, photos.studioLight, photos.concrete, photos.atelier],
  },
];
