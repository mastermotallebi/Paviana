import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  if (BRAND.logoUrl) {
    return (
      <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
        <span
          className={`inline-flex items-center justify-center rounded-xl overflow-hidden shrink-0 bg-[#F9D1DA] ${
            isLightText ? 'border border-white/15' : ''
          } ${compact ? 'w-9 h-9' : 'w-11 h-11'}`}
        >
          <img
            src={BRAND.logoUrl}
            alt={BRAND.persianName}
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </span>

        <span className="flex flex-col leading-none text-right">
          <span
            className={`font-extrabold tracking-tight ${
              compact ? 'text-sm' : 'text-lg'
            } ${isLightText ? 'text-white' : 'text-[#190A0B]'}`}
          >
            {BRAND.persianName}
          </span>
          {!compact && (
            <span
              dir="ltr"
              className={`text-[10px] font-semibold tracking-[0.2em] mt-1 ${
                isLightText ? 'text-[#F9D1DA]' : 'text-[#624C4F]'
              }`}
            >
              {BRAND.latinName}
            </span>
          )}
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-base' : 'text-lg'
          } ${isLightText ? 'text-white' : 'text-[#190A0B]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.18em] mt-1 ${
              isLightText ? 'text-[#F9D1DA]' : 'text-[#624C4F]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
