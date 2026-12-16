import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'shirt'
  | 'sparkles'
  | 'layers'
  | 'feather'
  | 'heart'
  | 'tag'
  | 'bookmark'
  | 'scissors';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-satin',
    title: 'شومیز ساتن',
    icon: 'sparkles',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'شومیز ساتن ایوری با ریزش لطیف',
        caption: 'دکمه‌های صدفی و برش کلاسیک، قابل ست‌کردن با دامن پلیسه و کت بلیزر.',
        accentLabel: 'کالکشن شومیز',
        targetProductId: 'paviana-shomiz-satin',
        gradientClass: 'from-[#190a0b] via-[#381922] to-[#190a0b]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ و سایز در صفحه محصول',
        caption: 'مشاهده رنگ‌بندی شیری، صورتی پودری و شکلاتی همراه با وضعیت موجودی نمونه.',
        accentLabel: 'تنوع رنگ و سایز',
        targetProductId: 'paviana-shomiz-satin',
        gradientClass: 'from-[#190a0b] via-[#451d28] to-[#190a0b]',
      },
    ],
  },
  {
    id: 'story-cardigan',
    title: 'بافت پاییزی',
    icon: 'heart',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'کاردیگان ریزبافت مدل رز',
        caption: 'دکمه‌های مرواریدی و رنگ صورتی چرک، مناسب پوشیدن روی شومیز یا به‌تنهایی.',
        accentLabel: 'بافت لطیف',
        targetProductId: 'paviana-knit-cardigan',
        gradientClass: 'from-[#190a0b] via-[#3e1b25] to-[#190a0b]',
      },
    ],
  },
  {
    id: 'story-sets',
    title: 'ست دوتکه',
    icon: 'layers',
    slides: [
      {
        id: 'st-3-1',
        headline: 'ست بلیزر و شلوار راسته بژ',
        caption: 'ترکیب آماده و هماهنگ برای استایل روزمره و رسمی با قابلیت ست مجزا.',
        accentLabel: 'ست‌های زنانه',
        targetProductId: 'paviana-chic-set',
        gradientClass: 'from-[#190a0b] via-[#351a21] to-[#190a0b]',
      },
    ],
  },
  {
    id: 'story-poplin',
    title: 'پوپلین بلاش',
    icon: 'shirt',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'شومیز نخی پوپلین صورتی ملایم',
        caption: 'پارچه خنک و تنفس‌پذیر با تن‌خور ریلکس و سرآستین پهن کلاسیک.',
        accentLabel: 'استایل روزمره',
        targetProductId: 'paviana-shomiz-poplin',
        gradientClass: 'from-[#190a0b] via-[#421c27] to-[#190a0b]',
      },
    ],
  },
  {
    id: 'story-turtleneck',
    title: 'یقه اسکی',
    icon: 'feather',
    slides: [
      {
        id: 'st-5-1',
        headline: 'پلیور کبریتی کشمیر کرم',
        caption: 'گرم، سبک و کشسان؛ پایه اصلی ترکیب‌های پاییزی و زیر کت بلیزر.',
        accentLabel: 'کمد کپسولی',
        targetProductId: 'paviana-knit-turtleneck',
        gradientClass: 'from-[#190a0b] via-[#3b1c24] to-[#190a0b]',
      },
    ],
  },
  {
    id: 'story-skirt',
    title: 'دامن پلیسه',
    icon: 'tag',
    slides: [
      {
        id: 'st-6-1',
        headline: 'دامن میدی پلیسه رز موو',
        caption: 'پلیسه‌های ریز ماندگار با آستر هم‌رنگ؛ مناسب ترکیب با شومیز و کاردیگان.',
        accentLabel: 'ظرافت زنانه',
        targetProductId: 'paviana-pleated-skirt',
        gradientClass: 'from-[#190a0b] via-[#461e2a] to-[#190a0b]',
      },
    ],
  },
  {
    id: 'story-vest',
    title: 'وست بافت',
    icon: 'bookmark',
    slides: [
      {
        id: 'st-7-1',
        headline: 'وست یقه هفت استخوانی',
        caption: 'لایه مکمل ترند برای پوشیدن روی شومیزهای یقه کلاسیک و پاپیونی.',
        accentLabel: 'لایه‌پوشی شیک',
        targetProductId: 'paviana-knit-vest',
        gradientClass: 'from-[#190a0b] via-[#361b22] to-[#190a0b]',
      },
    ],
  },
  {
    id: 'story-blazer',
    title: 'کت بلیزر',
    icon: 'scissors',
    slides: [
      {
        id: 'st-8-1',
        headline: 'بلیزر دودکمه اسپرسو کلاسیک',
        caption: 'دوخت تمیز با یقه انگلیسی برای تکمیل استایل‌های شومیز و شلوار.',
        accentLabel: 'کلاسیک مدرن',
        targetProductId: 'paviana-blazer-coat',
        gradientClass: 'from-[#190a0b] via-[#2e161d] to-[#190a0b]',
      },
    ],
  },
];
