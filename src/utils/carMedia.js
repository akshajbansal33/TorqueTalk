/*
  Centralized Car Media Utility
  - Normalizes each vehicle's 5-photo gallery (3 exterior + 2 interior)
  - Provides a clean SVG fallback image if any remote image fails to load
*/

export const CAR_IMAGE_FALLBACK =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
      <rect width="800" height="500" fill="#0d1424"/>
      <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#38bdf8" font-family="system-ui,sans-serif" font-size="28" font-weight="700" letter-spacing="4">TORQUE TALK</text>
      <text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="14">Showroom Image Unavailable</text>
    </svg>`
  );

export function handleCarImageError(event) {
  const img = event?.currentTarget;
  if (!img || img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = 'true';
  img.src = CAR_IMAGE_FALLBACK;
}

const DEFAULT_SLOTS = [
  { category: 'exterior', angle: 'Front 3/4' },
  { category: 'exterior', angle: 'Side Profile' },
  { category: 'exterior', angle: 'Rear 3/4' },
  { category: 'interior', angle: 'Dashboard & Cockpit' },
  { category: 'interior', angle: 'Cabin & Seats' }
];

export function getCarGallery(car) {
  if (!car) return [];
  const labelPrefix = `${car.brand || ''} ${car.name || ''}`.trim();

  if (Array.isArray(car.gallery) && car.gallery.length > 0) {
    return car.gallery.map((item, idx) => {
      const defaults = DEFAULT_SLOTS[idx] || { category: 'exterior', angle: `View ${idx + 1}` };
      if (typeof item === 'string') {
        return {
          url: item,
          category: defaults.category,
          angle: defaults.angle,
          alt: `${labelPrefix} — ${defaults.angle}`
        };
      }
      const category = item.category || defaults.category;
      const angle = item.angle || defaults.angle;
      return {
        url: item.url,
        category,
        angle,
        alt: `${labelPrefix} — ${angle}`
      };
    });
  }

  if (car.image) {
    return [
      {
        url: car.image,
        category: 'exterior',
        angle: 'Front 3/4',
        alt: `${labelPrefix} — Front 3/4`
      }
    ];
  }

  return [];
}
