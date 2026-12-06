/* eslint-disable @next/next/no-img-element -- Eigen WebP-srcSet met vooraf geoptimaliseerde afbeeldingsformaten. */

type Props = {
  base: string;
  widths: number[];
  heightFor: (w: number) => number;
  alt: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
};

// Geoptimaliseerde responsive afbeelding: WebP srcSet, vaste afmetingen (geen CLS),
// lazy loading voor niet-kritieke beelden en hoge prioriteit voor de hero (LCP).
export default function ResponsiveImage({
  base,
  widths,
  heightFor,
  alt,
  sizes = '(max-width: 768px) 100vw, 50vw',
  className,
  priority = false,
}: Props) {
  const sorted = [...widths].sort((a, b) => a - b);
  const largest = sorted[sorted.length - 1];
  const srcSet = sorted.map((w) => `${base}-${w}.webp ${w}w`).join(', ');

  return (
    <img
      src={`${base}-${largest}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      width={largest}
      height={heightFor(largest)}
      alt={alt}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  );
}
