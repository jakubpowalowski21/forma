import Image from "next/image";

export type PhotoAsset = { file: string; alt: string; pexels: number; position?: string };

export function Photo({ asset, className = "", sizes = "(max-width: 700px) 100vw, 65vw", priority = false }: {
  asset: PhotoAsset;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={`photo ${className}`}>
      <Image
        src={`/images/${asset.file}.jpg`}
        alt={asset.alt}
        fill
        sizes={sizes}
        loading={priority ? "eager" : undefined}
        fetchPriority={priority ? "high" : undefined}
        style={{ objectPosition: asset.position }}
      />
    </div>
  );
}
