import { LOGO_SRC } from '../../utils/constants';

// The source logo is a 1254x1254 square with generous white margins. We crop the
// margins with overflow-hidden (no stretching – aspect ratio is preserved).
const SRC = 1254;
const REGIONS = {
  full: { x: 40, y: 290, w: 1200, h: 610 },
  icon: { x: 40, y: 290, w: 390, h: 610 },
};

export default function Logo({ variant = 'full', width = 160, className = '' }) {
  const r = REGIONS[variant];
  const scale = width / r.w;
  return (
    <div className={`relative shrink-0 overflow-hidden ${className}`} style={{ width, height: r.h * scale }} role="img" aria-label="VPro Skills">
      <img
        src={LOGO_SRC}
        alt=""
        draggable={false}
        className="absolute max-w-none select-none"
        style={{ width: SRC * scale, height: SRC * scale, left: -r.x * scale, top: -r.y * scale }}
      />
    </div>
  );
}
