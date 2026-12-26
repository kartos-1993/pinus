import { photo, photoUrl, srcSet, type PhotoName } from "@/lib/photos";

type Props = {
  name: PhotoName;
  alt: string;
  /** How wide the photo is on screen, so the browser downloads the right size. */
  sizes: string;
  /** A different crop for phones. */
  phone?: { name: PhotoName; sizes: string; media?: string };
  eager?: boolean;
  className?: string;
  id?: string;
};

export default function Picture({ name, alt, sizes, phone, eager, className, id }: Props) {
  const p = photo(name);
  const q = phone && photo(phone.name);
  const media = phone?.media ?? "(max-width: 760px)";
  return (
    <picture>
      {q && (
        <>
          <source media={media} type="image/avif" srcSet={srcSet(q, "avif")} sizes={phone.sizes} width={q.width} height={q.height} />
          <source media={media} type="image/webp" srcSet={srcSet(q, "webp")} sizes={phone.sizes} width={q.width} height={q.height} />
        </>
      )}
      <source type="image/avif" srcSet={srcSet(p, "avif")} sizes={sizes} />
      <img
        id={id}
        className={className}
        src={photoUrl(name, 1200)}
        srcSet={srcSet(p, "webp")}
        sizes={sizes}
        width={p.width}
        height={p.height}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
        style={p.blur ? { backgroundImage: `url("${p.blur}")`, backgroundSize: "cover" } : undefined}
      />
    </picture>
  );
}
