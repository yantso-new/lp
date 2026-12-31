import Image from "next/image";

/** Pixel sizes of the files in public/portfolio, so pages never shift while images load. */
const sizes = {
  "con-before": [760, 1500],
  "con-dates": [760, 1035],
  "con-locked": [760, 1398],
  "con-open": [760, 1687],
  "con-qa": [760, 1500],
  "con-verify": [760, 1547],
  "eco-dome": [1800, 1125],
  "eka-date": [720, 1574],
  "eka-door": [720, 1600],
  "eka-hours": [720, 1849],
  "eka-paid": [720, 1600],
  "eka-pay": [720, 1309],
  "ev-home": [2000, 1260],
  "ev-list": [750, 1624],
  "ev-product": [750, 1624],
  eva: [895, 1757],
  fk: [600, 1298],
  hyper: [1382, 860],
  "ih-dome-coastal": [1424, 900],
  "ih-landing": [1424, 900],
  "ih-dome-noir": [1424, 900],
  "ih-page": [1424, 9879],
  "ih-page-top": [1424, 2800],
  "ih-progress": [1280, 800],
  "ih-dome-sanctuary": [1424, 900],
  nanit: [1200, 900],
  "odt-cal": [800, 600],
  "odt-desk": [1600, 1200],
  "odt-patients": [1400, 787],
  "pj-home": [746, 1614],
  "pj-id": [375, 812],
  "pj-wallet": [375, 807],
  "wix-ads": [1400, 875],
  "wix-choose": [1400, 868],
  "wix-coupons": [1400, 1100],
  "wix-methods": [1400, 909],
  "wix-providers": [1600, 851],
  yaniv: [384, 384],
} as const;

export type ScreenshotName = keyof typeof sizes;

type Props = {
  name: ScreenshotName;
  alt: string;
  className?: string;
  /** Rendered width, for picking the right file. */
  sizes?: string;
  priority?: boolean;
};

export function Screenshot({
  name,
  alt,
  sizes: rendered = "(max-width: 760px) 100vw, 1400px",
  ...props
}: Props) {
  const [width, height] = sizes[name];
  return (
    <Image
      alt={alt}
      src={`/portfolio/${name}.webp`}
      width={width}
      height={height}
      sizes={rendered}
      {...props}
    />
  );
}
