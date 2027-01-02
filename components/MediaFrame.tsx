import Image from "next/image";
import type { MediaAsset } from "@/lib/media";

export function MediaFrame({
  asset,
  priority = false,
  ratio = "16 / 9",
  showCaption = false,
  className = "",
}: {
  asset: MediaAsset;
  priority?: boolean;
  ratio?: string;
  showCaption?: boolean;
  className?: string;
}) {
  return (
    <figure className={`media-frame ${className}`.trim()}>
      <div className="media-viewport" style={{ aspectRatio: ratio }}>
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          priority={priority}
          sizes="(max-width: 760px) 100vw, (max-width: 1180px) 50vw, 560px"
          className="media-img"
        />
      </div>
      {showCaption && asset.caption && (
        <figcaption className="media-caption">{asset.caption}</figcaption>
      )}
    </figure>
  );
}
