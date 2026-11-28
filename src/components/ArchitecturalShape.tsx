type Shape = "building" | "plan" | "light" | "context";

const paths: Record<Shape, string> = {
  building: "M20 92l68-34 74 31-68 37z M43 81V46l44-22 52 21v33 M43 46l51 23 45-24 M94 69v57 M60 73V55m15 26V62m34 23V62m14 15V54 M20 92v13l74 34 68-37V89 M8 111l86 39 80-43 M30 51l57-30 65 27 M87 24v34",
  plan: "M27 27h124v92H27z M47 46h82v53H47z M47 73h82 M83 46v27 M103 73v26 M36 104v25m106-25v25 M36 126h106 M19 40H9m10 70H9m4-70v70 M55 51v15m7-15v15m7-15v15 M109 82h13m-13 6h13",
  light: "M28 115l74-28 55 18-75 29z M63 101V51l39-16 30 10v52m-69-46 32 11 37-17 M95 62v28 M108 53v25l13-5V48 M105 78l-56 46m73-51l-50 58 M18 32l34 13M37 18l26 16m-17 1l8 3",
  context: "M18 105l70-31 70 27-69 36z M47 93V66l41-19 38 14v29 M47 66l41 18 38-23 M88 84v53 M28 69V49m-9 5l9-21 10 21z M146 80V52m-12 9l12-30 12 30z M9 118l80 33 82-42 M39 119l25-13m48 20l22-12",
};

export function ArchitecturalShape({ shape = "building", className }: { shape?: Shape; className?: string }) {
  return (
    <svg viewBox="0 0 180 155" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M10 15h13m-6-6v13m141 116h13m-6-6v13M10 145h36m95-129h30" opacity=".38" />
      <path d={paths[shape]} />
    </svg>
  );
}
