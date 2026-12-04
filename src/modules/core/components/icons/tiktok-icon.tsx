import { forwardRef } from 'react';
import type { LucideProps } from 'lucide-react';

// lucide-react has no TikTok icon. Drawn with the same 24x24 grid and
// stroke conventions so it sits next to the other social icons.
export const TikTok = forwardRef<SVGSVGElement, LucideProps>(
  (
    { color = 'currentColor', size = 24, strokeWidth = 2, className, ...props },
    ref,
  ) => (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M9 12a4 4 0 1 0 4 4V3a5 5 0 0 0 5 5" />
    </svg>
  ),
);

TikTok.displayName = 'TikTok';
