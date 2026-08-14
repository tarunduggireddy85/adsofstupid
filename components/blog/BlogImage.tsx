import Image from "next/image";

/*
 * Hostname next/image is allowed to optimise. Mirrors `images.remotePatterns`
 * in next.config.ts — set NEXT_PUBLIC_IMAGE_HOST to your image CDN's hostname
 * (e.g. res.cloudinary.com). Local /public paths are always optimised.
 *
 * Anything from an unconfigured host falls back to a plain <img>. next/image
 * throws on a remote src that isn't in remotePatterns, and featuredImage is a
 * free-text CMS field — without this fallback, one pasted URL would take the
 * article page down.
 */
const IMAGE_HOST = process.env.NEXT_PUBLIC_IMAGE_HOST?.trim();

function isOptimisable(src: string) {
  if (src.startsWith("/")) return true; // asset in /public
  if (!IMAGE_HOST) return false;
  try {
    return new URL(src).hostname === IMAGE_HOST;
  } catch {
    return false; // not a parseable absolute URL
  }
}

export function BlogImage({
  src,
  alt,
  className = "",
  priority = false,
  sizes = "100vw"
}: {
  src?: string;
  alt: string;
  className?: string;
  /* Set this on the LCP image only — the article hero and the featured card on
     /blog. Those are above the fold, so lazy-loading them delays the fetch until
     after layout and directly inflates LCP. Everything else stays lazy. */
  priority?: boolean;
  /* Rendered width at each breakpoint, so the browser picks the right srcset
     entry instead of downloading a desktop-sized file onto a phone. Pass the
     container's real width — the default assumes full-bleed. */
  sizes?: string;
}) {
  if (src) {
    // Every call site wraps this in a positioned, aspect-ratio'd container,
    // which is what `fill` needs.
    const cls = `w-full h-full object-cover ${className}`;

    if (isOptimisable(src)) {
      return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={cls} />;
    }

    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        className={cls}
      />
    );
  }

  // branded gradient placeholder for posts without a featured image
  return (
    <div
      aria-hidden
      className={`w-full h-full flex items-center justify-center bg-gradient-to-br from-[#f4f0ff] via-[#efe9ff] to-[#e7e0ff] ${className}`}
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8c76ff] to-[#5c43fd] shadow-[0_10px_24px_rgba(92,67,253,0.3)]">
        <svg className="h-7 w-7 text-white fill-current" viewBox="0 0 24 24">
          <path d="M12 2a4 4 0 0 1 4 4v2a4 4 0 0 1-4 4 4 4 0 0 1-4-4V6a4 4 0 0 1 4-4zm0 20a4 4 0 0 1-4-4v-2a4 4 0 0 1 4-4 4 4 0 0 1 4 4v2a4 4 0 0 1-4 4zm-8-8a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4 4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zm20 0a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4 4 4 0 0 1 4-4h2a4 4 0 0 1 4 4z" />
        </svg>
      </span>
    </div>
  );
}
