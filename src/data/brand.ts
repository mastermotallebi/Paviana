export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
  blush: string;
  blushHover: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const BASE = import.meta.env.BASE_URL || '/';

export const BRAND: BrandConfig = {
  id: 'paviana',
  persianName: 'پاویانا',
  latinName: 'PAVIANA',
  domainTitle: 'پوشاک زنانه و دخترانه · شومیز، بافت و ست‌های شیک',
  slogan: 'ظرافت، سادگی و استایل روز',
  description:
    'پیش‌نمایش فروشگاه اینترنتی پاویانا برای نمایش انواع شومیز، لباس بافت و ست‌های زنانه و دخترانه با تمرکز بر استایل‌های مینیمال، کلاسیک و مدل‌های مطابق با ترندهای روز و قابلیت ترکیب آسان.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و شرایط خرید نمونه هستند.',
  logoUrl: `${BASE}assets/aistudio/564925989_17846601987581551_1468652181826760388_n_7fc2eb24.jpg`,
  palette: {
    primary: '#b84b66',
    primaryHover: '#9d3b54',
    primarySoft: 'rgba(249, 209, 218, 0.42)',
    secondary: '#4a665a',
    background: '#fdf9fa',
    surface: '#ffffff',
    surfaceAlt: '#fbf0f3',
    text: '#190a0b',
    muted: '#6b585c',
    border: '#f0d5dc',
    dark: '#190a0b',
    darkElevated: '#261619',
    blush: '#f9d1da',
    blushHover: '#f2bcc8',
  },
  searchKeywords: [
    'شومیز ساتن',
    'کاردیگان بافت',
    'ست دوتکه زنانه',
    'شومیز پوپلین',
    'پلیور یقه اسکی',
    'دامن پلیسه',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
  root.style.setProperty('--brand-blush', palette.blush);
  root.style.setProperty('--brand-blush-hover', palette.blushHover);
}
