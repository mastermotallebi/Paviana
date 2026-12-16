import type { CategoryId } from './categories';

import heroEditorialImg from '../assets/images/hero_paviana_editorial_1797404840440.jpg';
import shomizSatinImg from '../assets/images/product_shomiz_satin_1797404840697.jpg';
import knitCardiganImg from '../assets/images/product_knit_cardigan_1797404839663.jpg';
import chicSetImg from '../assets/images/product_chic_set_1797404841427.jpg';
import shomizPoplinImg from '../assets/images/product_shomiz_poplin_1797404839350.jpg';
import knitSweaterImg from '../assets/images/product_knit_sweater_1797404841965.jpg';
import pleatedSkirtSvg from '../assets/images/product_pleated_skirt.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-editorial',
    eyebrow: 'کالکشن منتخب پاویانا',
    title: 'ظرافت در سادگی و استایل روز',
    subtitle: 'شومیزهای ساتن، بافت‌های لطیف و ست‌های هماهنگ زنانه — با قابلیت ترکیب بی‌نقص در کمد لباس شما',
    ctaLabel: 'مشاهده شومیز ساتن',
    targetProductId: 'paviana-shomiz-satin',
    image: heroEditorialImg,
    gradientBg: 'from-[#190a0b] via-[#2b151a] to-[#401e27]',
  },
  {
    id: 'slide-knitwear',
    eyebrow: 'بافت‌های لطیف پاییزی و بهاری',
    title: 'کاردیگان و پلیورهای ریزبافت',
    subtitle: 'رنگ‌های ملایم رز و کرم با تن‌خور ظریف برای تکمیل استایل‌های چندلایه و روزمره',
    ctaLabel: 'بررسی کاردیگان رز',
    targetProductId: 'paviana-knit-cardigan',
    image: knitCardiganImg,
    gradientBg: 'from-[#190a0b] via-[#321820] to-[#4b232e]',
  },
  {
    id: 'slide-sets',
    eyebrow: 'ست‌های دوتکه هماهنگ',
    title: 'انتخابی آماده برای استایلی بی‌دردسر',
    subtitle: 'ست‌های بلیزر و شلوار با دوخت تمیز و رنگ‌های خنثی، ست‌پذیر با انواع شومیزهای پاویانا',
    ctaLabel: 'مشاهده ست‌های زنانه',
    targetCategory: 'sets',
    image: chicSetImg,
    gradientBg: 'from-[#190a0b] via-[#29171b] to-[#3f2028]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-shomiz',
    tag: 'ظرافت کلاسیک',
    title: 'شومیزهای ساتن و پوپلین',
    subtitle: 'برش تمیز و تن‌خور استاندارد',
    categoryId: 'shomiz',
    image: shomizPoplinImg,
    surfaceGradient: 'from-[#190a0b] via-[#2f171e] to-[#4a222d]',
  },
  {
    id: 'quad-knit',
    tag: 'لطافت پاییزی',
    title: 'کاردیگان و پلیور بافت',
    subtitle: 'بافت نرم در رنگ‌های ملایم',
    categoryId: 'knitwear',
    image: knitSweaterImg,
    surfaceGradient: 'from-[#190a0b] via-[#2a161b] to-[#431f29]',
  },
  {
    id: 'quad-sets',
    tag: 'کپسول استایل',
    title: 'ست‌های دوتکه هماهنگ',
    subtitle: 'ترکیب آماده روزمره و رسمی',
    categoryId: 'sets',
    image: chicSetImg,
    surfaceGradient: 'from-[#190a0b] via-[#2d1a1f] to-[#47252e]',
  },
  {
    id: 'quad-skirts',
    tag: 'تکمیل استایل',
    title: 'دامن پلیسه و بلیزر',
    subtitle: 'ست‌پذیر با شومیز و بافت',
    categoryId: 'skirts-pants',
    image: pleatedSkirtSvg,
    surfaceGradient: 'from-[#190a0b] via-[#31171f] to-[#4f222f]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-satin', name: 'Satin Luxe', subtitle: 'شومیزهای ساتن براق و مات' },
  { id: 'c-poplin', name: 'Minimal Poplin', subtitle: 'پیراهن و شومیز کتان روزمره' },
  { id: 'c-rose', name: 'Rose Capsule', subtitle: 'تناژ صورتی پودری و رز' },
  { id: 'c-knit', name: 'Pearl Knit', subtitle: 'کاردیگان و پلیورهای ظریف' },
  { id: 'c-linen', name: 'Linen Classic', subtitle: 'ست‌های خنک و تنفس‌پذیر' },
  { id: 'c-atelier', name: 'Atelier Cut', subtitle: 'بلیزرهای خوش‌دوخت زنانه' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-silk', name: 'Silk Touch', subtitle: 'مدل‌های حریر یقه پاپیونی' },
  { id: 'c-daily', name: 'Everyday Chic', subtitle: 'استایل راحت و آراسته روزانه' },
  { id: 'c-neutral', name: 'Soft Neutrals', subtitle: 'طیف رنگ شیری، بژ و موکا' },
  { id: 'c-layer', name: 'Layering Edit', subtitle: 'ترکیب وست بافت و شومیز' },
  { id: 'c-pleat', name: 'Pleat Studio', subtitle: 'دامن‌های پلیسه میدی' },
  { id: 'c-modern', name: 'Modern Classic', subtitle: 'سادگی ماندگار مطابق ترند' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-shomiz',
    title: 'شومیزهای ساتن، پوپلین و حریر',
    subtitle: 'طراحی مینیمال برای ست‌کردن با شلوار، دامن و بلیزر',
    categoryId: 'shomiz',
    image: shomizSatinImg,
  },
  {
    id: 'spot-knit',
    title: 'لباس‌های بافت و کاردیگان‌های لطیف',
    subtitle: 'پلیورهای یقه اسکی، وست بافت و ژاکت دکمه‌دار',
    categoryId: 'knitwear',
    image: knitCardiganImg,
  },
];
