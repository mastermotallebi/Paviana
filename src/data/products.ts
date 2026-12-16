import type { CategoryId } from './categories';

import heroEditorialImg from '../assets/images/hero_paviana_editorial_1797404840440.jpg';
import shomizSatinImg from '../assets/images/product_shomiz_satin_1797404840697.jpg';
import knitCardiganImg from '../assets/images/product_knit_cardigan_1797404839663.jpg';
import chicSetImg from '../assets/images/product_chic_set_1797404841427.jpg';
import shomizPoplinImg from '../assets/images/product_shomiz_poplin_1797404839350.jpg';
import knitSweaterImg from '../assets/images/product_knit_sweater_1797404841965.jpg';
import pleatedSkirtSvg from '../assets/images/product_pleated_skirt.svg';
import knitVestSvg from '../assets/images/product_knit_vest.svg';
import linenSetSvg from '../assets/images/product_linen_set.svg';
import blazerCoatSvg from '../assets/images/product_blazer_coat.svg';
import shomizRibbonSvg from '../assets/images/product_shomiz_ribbon.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'paviana-shomiz-satin',
    title: 'شومیز ساتن ابریشمی پاویانا مدل ایوری کلاسیک',
    englishModel: 'PAVIANA Ivory Satin Blouse',
    brandName: 'PAVIANA',
    categoryId: 'shomiz',
    categoryLabel: 'شومیز و بلوز',
    image: shomizSatinImg,
    gallery: [shomizSatinImg, heroEditorialImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'شومیز ساتن مات با ریزش لطیف، دکمه‌های صدفی و یقه کلاسیک مناسب استایل‌های روزمره و رسمی.',
    fullDescription:
      'این مدل نمونه برای نمایش جزئیات سایز، رنگ‌بندی و ترکیب استایل در فروشگاه پاویانا طراحی شده است. پارچه ساتن با درخشش ملایم و برش استاندارد، به‌راحتی با شلوار پارچه‌ای، دامن پلیسه یا زیر کت بلیزر ست می‌شود.',
    variants: [
      {
        id: 'satin-ivory-s',
        label: 'شیری شامپاینی · سایز ۳۶-۳۸ (S)',
        colorName: 'شیری شامپاینی',
        colorHex: '#f1e3d3',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'سایز ۳۶-۳۸ (S)',
        price: 1680000,
        originalPrice: 1950000,
        stock: 8,
        image: shomizSatinImg,
      },
      {
        id: 'satin-ivory-m',
        label: 'شیری شامپاینی · سایز ۳۸-۴۰ (M)',
        colorName: 'شیری شامپاینی',
        colorHex: '#f1e3d3',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'سایز ۳۸-۴۰ (M)',
        price: 1680000,
        originalPrice: 1950000,
        stock: 5,
        image: shomizSatinImg,
      },
      {
        id: 'satin-blush-m',
        label: 'صورتی پودری · سایز ۳۸-۴۰ (M)',
        colorName: 'صورتی پودری',
        colorHex: '#e7b9c0',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'سایز ۳۸-۴۰ (M)',
        price: 1720000,
        stock: 4,
        image: shomizSatinImg,
      },
      {
        id: 'satin-espresso-l',
        label: 'شکلاتی تیره · سایز ۴۰-۴۲ (L)',
        colorName: 'شکلاتی تیره',
        colorHex: '#4b3739',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'سایز ۴۰-۴۲ (L)',
        price: 1720000,
        stock: 0,
        image: shomizSatinImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن مات ابریشمی لطیف بدون آبرفت' },
      { label: 'فرم و تن‌خور', value: 'کلاسیک استاندارد (Regular Fit)' },
      { label: 'قد شومیز', value: 'حدود ۶۶ سانتی‌متر' },
      { label: 'جزئیات طراحی', value: 'دکمه‌های صدفی، سرآستین دکمه‌دار و یقه برگردان' },
      { label: 'پیشنهاد نگهداری', value: 'شستشو با آب سرد و شوینده ملایم، اتوکشی با دمای پایین' },
    ],
    faqs: [
      {
        question: 'آیا پارچه شومیز ساتن بدن‌نما است؟',
        answer: 'در این مدل نمونه از ساتن مات با تراکم متوسط استفاده شده تا ایستایی مناسب و پوشش کامل برای استایل روزمره و رسمی داشته باشد.',
      },
      {
        question: 'چطور این شومیز را برای یک استایل هماهنگ ست کنیم؟',
        answer: 'ترکیب شومیز شیری با دامن پلیسه یا شلوار راسته کرم و کفش تخت مینیمال، استایلی کلاسیک و به‌روز می‌سازد.',
      },
    ],
  },
  {
    id: 'paviana-knit-cardigan',
    title: 'کاردیگان ریزبافت زنانه پاویانا مدل رز دکمه‌دار',
    englishModel: 'PAVIANA Rose Pearl Cardigan',
    brandName: 'PAVIANA',
    categoryId: 'knitwear',
    categoryLabel: 'لباس بافت',
    image: knitCardiganImg,
    gallery: [knitCardiganImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پرطرفدار',
    bestSellerRank: 2,
    shortDescription:
      'ژاکت بافت ظریف با دکمه‌های مرواریدی، یقه گرد کلاسیک و بافت لطیف مناسب پاییز و بهار.',
    fullDescription:
      'کاردیگان مدل رز با رنگ صورتی چرک الهام‌گرفته از هویت پاویانا و کشباف ظریف در سرآستین و پایین لباس، به‌تنهایی یا روی شومیزهای یقه کلاسیک جلوه‌ای بسیار ظریف و زنانه ایجاد می‌کند.',
    variants: [
      {
        id: 'cardigan-rose-s',
        label: 'رز چرک · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'رز چرک',
        colorHex: '#c38c8d',
        optionGroupLabel: 'سایز بافت',
        optionValue: 'سایز ۱ (۳۶ تا ۴۰)',
        price: 1890000,
        originalPrice: 2240000,
        stock: 11,
        image: knitCardiganImg,
      },
      {
        id: 'cardigan-rose-m',
        label: 'رز چرک · سایز ۲ (۴۰ تا ۴۴)',
        colorName: 'رز چرک',
        colorHex: '#c38c8d',
        optionGroupLabel: 'سایز بافت',
        optionValue: 'سایز ۲ (۴۰ تا ۴۴)',
        price: 1890000,
        originalPrice: 2240000,
        stock: 6,
        image: knitCardiganImg,
      },
      {
        id: 'cardigan-cream-1',
        label: 'کرم شیری · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'کرم شیری',
        colorHex: '#ece2d6',
        optionGroupLabel: 'سایز بافت',
        optionValue: 'سایز ۱ (۳۶ تا ۴۰)',
        price: 1940000,
        stock: 7,
        image: knitCardiganImg,
      },
    ],
    specs: [
      { label: 'جنس بافت (نمونه)', value: 'ترکیب نخ ویسکوز و الیاف لطیف ضدحساسیت' },
      { label: 'نوع بافت', value: 'ریزبافت یکنواخت با کشباف سرآستین' },
      { label: 'قد کار', value: 'حدود ۵۸ سانتی‌متر' },
      { label: 'نحوه بسته‌شدن', value: 'دکمه‌های ظریف مرواریدی در جلو' },
    ],
    faqs: [
      {
        question: 'آیا روی شومیزهای آستین‌بلند به‌راحتی قرار می‌گیرد؟',
        answer: 'بله، الگوی حلقه آستین آزادتر طراحی شده تا لایه‌پوشی روی شومیز بدون کشیدگی انجام شود.',
      },
    ],
  },
  {
    id: 'paviana-chic-set',
    title: 'ست کت بلیزر و شلوار راسته پاویانا مدل مینیمال بژ',
    englishModel: 'PAVIANA Tailored Two-Piece Set',
    brandName: 'PAVIANA',
    categoryId: 'sets',
    categoryLabel: 'ست‌های زنانه',
    image: chicSetImg,
    gallery: [chicSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'ست دوتکه شامل کت بلیزر خوش‌برش و شلوار دم‌پا آزاد با ایستایی شیک و مدرن.',
    fullDescription:
      'ست مینیمال پاویانا با رنگ خنثی بژ شنی و دوخت تمیز، گزینه‌ای بی‌دردسر برای استایل‌های رسمی، قرارهای کاری و مهمانی‌های روزانه است که می‌توان هر تکه را به‌صورت مجزا با شومیز و بافت نیز ترکیب کرد.',
    variants: [
      {
        id: 'set-oat-36',
        label: 'بژ شنی · سایز ۳۶-۳۸',
        colorName: 'بژ شنی',
        colorHex: '#d5c7b5',
        optionGroupLabel: 'سایز ست',
        optionValue: 'سایز ۳۶-۳۸',
        price: 3980000,
        originalPrice: 4550000,
        stock: 6,
        image: chicSetImg,
      },
      {
        id: 'set-oat-40',
        label: 'بژ شنی · سایز ۴۰-۴۲',
        colorName: 'بژ شنی',
        colorHex: '#d5c7b5',
        optionGroupLabel: 'سایز ست',
        optionValue: 'سایز ۴۰-۴۲',
        price: 3980000,
        originalPrice: 4550000,
        stock: 4,
        image: chicSetImg,
      },
      {
        id: 'set-charcoal-38',
        label: 'ذغالی کلاسیک · سایز ۳۸-۴۰',
        colorName: 'ذغالی کلاسیک',
        colorHex: '#373033',
        optionGroupLabel: 'سایز ست',
        optionValue: 'سایز ۳۸-۴۰',
        price: 4120000,
        stock: 3,
        image: chicSetImg,
      },
    ],
    specs: [
      { label: 'اجزای ست', value: 'کت بلیزر تک‌ردیفه + شلوار راسته کمر بلند' },
      { label: 'جنس پارچه (نمونه)', value: 'کرپ مازراتی پاییزی با آستر سبک تنفس‌پذیر' },
      { label: 'قد کت / شلوار', value: 'کت ۷۰ سانتی‌متر · شلوار ۱۰۳ سانتی‌متر' },
      { label: 'کاربرد استایل', value: 'استایل اسمارت کژوال، رسمی و ست‌پذیر با شومیز' },
    ],
    faqs: [
      {
        question: 'آیا کت و شلوار هر دو در یک بسته ارائه می‌شوند؟',
        answer: 'بله، در این محصول نمونه هر دو تکه کت و شلوار با سایز هم‌خوان همراه هم ثبت می‌شوند.',
      },
    ],
  },
  {
    id: 'paviana-shomiz-poplin',
    title: 'شومیز پوپلین نخی پاویانا مدل بلاش ریلکس',
    englishModel: 'PAVIANA Blush Poplin Shirt',
    brandName: 'PAVIANA',
    categoryId: 'shomiz',
    categoryLabel: 'شومیز و بلوز',
    image: shomizPoplinImg,
    gallery: [shomizPoplinImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'شومیز کتان پوپلین خنک با تن‌خور آزاد، جیب سینه و سرآستین پهن در رنگ صورتی ملایم.',
    fullDescription:
      'شومیز بلاش ریلکس با الیاف نخ‌پنبه‌ای تنفس‌پذیر و دوخت ظریف، انتخابی روزمره و بسیار راحت برای استایل‌های کژوال دخترانه و زنانه است.',
    variants: [
      {
        id: 'poplin-blush-s',
        label: 'صورتی روشن · سایز S-M',
        colorName: 'صورتی روشن',
        colorHex: '#f2cfd2',
        optionGroupLabel: 'سایز شومیز',
        optionValue: 'سایز S-M (۳۶ تا ۴۰)',
        price: 1380000,
        originalPrice: 1590000,
        stock: 14,
        image: shomizPoplinImg,
      },
      {
        id: 'poplin-white-l',
        label: 'سفید یخی · سایز L-XL',
        colorName: 'سفید یخی',
        colorHex: '#f5f4f6',
        optionGroupLabel: 'سایز شومیز',
        optionValue: 'سایز L-XL (۴۲ تا ۴۶)',
        price: 1380000,
        stock: 9,
        image: shomizPoplinImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'پوپلین کتان پنبه‌ای خنک و ایستایی تمیز' },
      { label: 'تن‌خور', value: 'آزاد و ریلکس (Relaxed Fit)' },
      { label: 'قد شومیز', value: 'حدود ۷۲ سانتی‌متر' },
      { label: 'جزئیات', value: 'جیب کاربردی روی سینه و سرآستین کلاسیک' },
    ],
    faqs: [
      {
        question: 'آیا برای پوشیدن زیر وست بافت مناسب است؟',
        answer: 'بله، یقه کلاسیک و پارچه کتان این شومیز ترکیب بسیار زیبایی زیر وست بافت می‌سازد.',
      },
    ],
  },
  {
    id: 'paviana-knit-turtleneck',
    title: 'پلیور بافت کبریتی یقه اسکی پاویانا مدل کشمیر کرم',
    englishModel: 'PAVIANA Ribbed Knit Turtleneck',
    brandName: 'PAVIANA',
    categoryId: 'knitwear',
    categoryLabel: 'لباس بافت',
    image: knitSweaterImg,
    gallery: [knitSweaterImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'پلیور یقه اسکی با بافت راه‌راه ظریف، بافت نرم و گرم و فرم‌دهی شیک به بالاتنه.',
    fullDescription:
      'پلیور بافت کبریتی پاویانا یکی از پایه‌های اصلی کمد کپسولی پاییز و زمستان است که هم به‌تنهایی و هم زیر کت بلیزر و پالتو استایلی مرتب و گرم می‌سازد.',
    variants: [
      {
        id: 'knit-cream-std',
        label: 'کرم استخوانی · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'کرم استخوانی',
        colorHex: '#ede3d4',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز کشسان (۳۶ تا ۴۲)',
        price: 1750000,
        originalPrice: 2050000,
        stock: 10,
        image: knitSweaterImg,
      },
      {
        id: 'knit-mocha-std',
        label: 'موکا لاته · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'موکا لاته',
        colorHex: '#a38979',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز کشسان (۳۶ تا ۴۲)',
        price: 1750000,
        stock: 7,
        image: knitSweaterImg,
      },
    ],
    specs: [
      { label: 'نوع بافت', value: 'کبریتی راه‌راه نرم با کشسانی متعادل' },
      { label: 'نوع یقه', value: 'یقه اسکی برگردان (بدون فشار روی گردن)' },
      { label: 'قد لباس', value: 'حدود ۶۰ سانتی‌متر' },
      { label: 'پیشنهاد شستشو', value: 'شستشوی دستی یا برنامه لباس ظریف و خشک‌کردن روی سطح صاف' },
    ],
    faqs: [
      {
        question: 'آیا سایز فری برای سایز ۴۲ هم راحت است؟',
        answer: 'بافت کبریتی دارای کشسانی طبیعی بوده و در این مدل نمونه برای سایزهای ۳۶ تا ۴۲ متناسب است.',
      },
    ],
  },
  {
    id: 'paviana-pleated-skirt',
    title: 'دامن میدی پلیسه ریز پاویانا مدل رز موو',
    englishModel: 'PAVIANA Pleated Midi Skirt',
    brandName: 'PAVIANA',
    categoryId: 'skirts-pants',
    categoryLabel: 'شلوار و دامن',
    image: pleatedSkirtSvg,
    gallery: [pleatedSkirtSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'دامن میدی با پلیسه‌های ظریف ماندگار و کمر کشی راحت در رنگ گلبهی-رز چرک.',
    fullDescription:
      'دامن میدی پلیسه پاویانا با ایستایی روان و ریزش زیبا، بهترین همراه برای شومیزهای ساتن و کاردیگان‌های کوتاه است و برای استفاده روزمره و مهمانی طراحی شده است.',
    variants: [
      {
        id: 'skirt-mauve-1',
        label: 'رز موو · فری‌سایز (۳۶ تا ۴۴)',
        colorName: 'رز موو',
        colorHex: '#c98a95',
        optionGroupLabel: 'قد و سایز',
        optionValue: 'قد ۸۵ سانتی‌متر · کمر کشی',
        price: 1290000,
        originalPrice: 1490000,
        stock: 12,
        image: pleatedSkirtSvg,
      },
      {
        id: 'skirt-black-1',
        label: 'مشکی مات · فری‌سایز (۳۶ تا ۴۴)',
        colorName: 'مشکی مات',
        colorHex: '#252023',
        optionGroupLabel: 'قد و سایز',
        optionValue: 'قد ۸۵ سانتی‌متر · کمر کشی',
        price: 1290000,
        stock: 9,
        image: pleatedSkirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ حریر آستردار با پلیسه حرارتی' },
      { label: 'قد دامن', value: '۸۵ سانتی‌متر (میدی)' },
      { label: 'کمر', value: 'کش مخفی با کشسانی بالا' },
    ],
    faqs: [
      {
        question: 'آیا دامن آستر دارد؟',
        answer: 'بله، این مدل نمونه دارای آستر سبک هم‌رنگ است تا هنگام حرکت و نور روز کاملاً پوشیده باشد.',
      },
    ],
  },
  {
    id: 'paviana-knit-vest',
    title: 'وست بافت یقه هفت پاویانا مدل کلاسیک استخوانی',
    englishModel: 'PAVIANA Minimal Knit Vest',
    brandName: 'PAVIANA',
    categoryId: 'knitwear',
    categoryLabel: 'لباس بافت',
    image: knitVestSvg,
    gallery: [knitVestSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'جلیقه بافت یقه هفت با طرح گیس‌بافت ظریف، ایده‌آل برای ست‌کردن روی شومیز پوپلین.',
    fullDescription:
      'وست بافت مینیمال پاویانا یک تکه کلیدی برای استایل لایه‌ای ترند است که روی شومیزهای سفید و صورتی ملایم ظاهر بسیار مرتب و دانشجویی-شیک می‌سازد.',
    variants: [
      {
        id: 'vest-oat-free',
        label: 'استخوانی گرم · فری‌سایز',
        colorName: 'استخوانی گرم',
        colorHex: '#e8ded4',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۲)',
        price: 1180000,
        originalPrice: 1380000,
        stock: 15,
        image: knitVestSvg,
      },
    ],
    specs: [
      { label: 'طرح بافت', value: 'گیس‌بافت ظریف با کشباف حاشیه' },
      { label: 'فرم یقه', value: 'یقه هفت متعادل مناسب شومیز' },
      { label: 'قد وست', value: 'حدود ۵۶ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'بهترین ترکیب برای این وست چیست؟',
        answer: 'پوشیدن آن روی شومیز پوپلین یا شومیز یقه پاپیونی به همراه شلوار راسته ترکیب بسیار جذابی ایجاد می‌کند.',
      },
    ],
  },
  {
    id: 'paviana-linen-set',
    title: 'ست جلیقه و شلوار کتان پاویانا مدل بلاش نچرال',
    englishModel: 'PAVIANA Linen Waistcoat Set',
    brandName: 'PAVIANA',
    categoryId: 'sets',
    categoryLabel: 'ست‌های زنانه',
    image: linenSetSvg,
    gallery: [linenSetSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'ست خنک و شیک شامل جلیقه دکمه‌دار و شلوار واید کتان در تناژ صورتی ملایم.',
    fullDescription:
      'ست جلیقه و شلوار پاویانا با برش تمیز کمر و تن‌خور آزاد شلوار، استایلی مدرن و تابستانی-بهاری می‌سازد و با شومیز زیر جلیقه یا به‌صورت تک‌تکه قابل استفاده است.',
    variants: [
      {
        id: 'linen-blush-38',
        label: 'صورتی نچرال · سایز ۳۶-۳۸',
        colorName: 'صورتی نچرال',
        colorHex: '#ead7d8',
        optionGroupLabel: 'سایز ست',
        optionValue: 'سایز ۳۶-۳۸',
        price: 2780000,
        stock: 8,
        image: linenSetSvg,
      },
      {
        id: 'linen-blush-42',
        label: 'صورتی نچرال · سایز ۴۰-۴۲',
        colorName: 'صورتی نچرال',
        colorHex: '#ead7d8',
        optionGroupLabel: 'سایز ست',
        optionValue: 'سایز ۴۰-۴۲',
        price: 2780000,
        stock: 5,
        image: linenSetSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'لینن کتان ترکیبی کم‌چروک' },
      { label: 'تکه‌ها', value: 'جلیقه برش‌دار + شلوار دم‌پا گشاد' },
      { label: 'قد شلوار', value: '۱۰۲ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا امکان پوشیدن شومیز زیر جلیقه وجود دارد؟',
        answer: 'بله، برش حلقه آستین جلیقه طوری طراحی شده که به‌راحتی با شومیزهای سبک ست شود.',
      },
    ],
  },
  {
    id: 'paviana-blazer-coat',
    title: 'کت بلیزر دودکمه پاویانا مدل اسپرسو کلاسیک',
    englishModel: 'PAVIANA Espresso Blazer',
    brandName: 'PAVIANA',
    categoryId: 'outerwear',
    categoryLabel: 'کت و بلیزر',
    image: blazerCoatSvg,
    gallery: [blazerCoatSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'کت بلیزر چهارفصل با یقه انگلیسی، اپل ظریف و دکمه‌های مات در رنگ قهوه‌ای اسپرسو.',
    fullDescription:
      'کت بلیزر اسپرسو کلاسیک برای کامل‌کردن استایل شومیزها، پلیورهای یقه اسکی و دامن‌های پلیسه طراحی شده است و به هر ترکیب ساده‌ای ساختار و وقار می‌بخشد.',
    variants: [
      {
        id: 'blazer-espresso-m',
        label: 'قهوه‌ای اسپرسو · سایز ۳۸-۴۰',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#3b2f33',
        optionGroupLabel: 'سایز کت',
        optionValue: 'سایز ۳۸-۴۰ (M)',
        price: 2950000,
        originalPrice: 3350000,
        stock: 9,
        image: blazerCoatSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'سوئیت فاستونی لطیف با آستر ساتن' },
      { label: 'یقه و بسته‌شدن', value: 'یقه انگلیسی کلاسیک، دودکمه' },
      { label: 'قد کت', value: '۷۲ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا کت آسترکشی کامل دارد؟',
        answer: 'بله، آستر داخلی باعث می‌شود کت روی شومیز و بافت به‌نرمی بنشیند.',
      },
    ],
  },
  {
    id: 'paviana-shomiz-ribbon',
    title: 'شومیز حریر یقه پاپیونی پاویانا مدل پرل سفید',
    englishModel: 'PAVIANA Pearl Bow Blouse',
    brandName: 'PAVIANA',
    categoryId: 'shomiz',
    categoryLabel: 'شومیز و بلوز',
    image: shomizRibbonSvg,
    gallery: [shomizRibbonSvg],
    hasVariants: true,
    shortDescription:
      'شومیز لطیف سفید شیری با بند پاپیونی رز ملایم در یقه و سرآستین ظریف.',
    fullDescription:
      'شومیز یقه پاپیونی پاویانا با ترکیب رنگ سفید شیری و روبان صورتی چرک، حس رمانتیک و ظریف به استایل مهمانی و قرارهای رسمی می‌بخشد.',
    variants: [
      {
        id: 'ribbon-white-s',
        label: 'سفید / پاپیون رز · سایز ۳۶-۳۸',
        colorName: 'سفید و رز',
        colorHex: '#f4cfd4',
        optionGroupLabel: 'سایز شومیز',
        optionValue: 'سایز ۳۶-۳۸ (S)',
        price: 1540000,
        originalPrice: 1790000,
        stock: 10,
        image: shomizRibbonSvg,
      },
      {
        id: 'ribbon-white-m',
        label: 'سفید / پاپیون رز · سایز ۴۰-۴۲',
        colorName: 'سفید و رز',
        colorHex: '#f4cfd4',
        optionGroupLabel: 'سایز شومیز',
        optionValue: 'سایز ۴۰-۴۲ (M)',
        price: 1540000,
        stock: 6,
        image: shomizRibbonSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ حریر لطیف با ایستایی تمیز' },
      { label: 'جزئیات یقه', value: 'بند پاپیونی قابل گره‌زدن در جلو' },
      { label: 'قد شومیز', value: '۶۵ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا بند پاپیونی از یقه جدا می‌شود؟',
        answer: 'در این طراحی بند پاپیونی به یقه دوخته شده و قابلیت گره‌زدن به مدل کراواتی یا پاپیونی را دارد.',
      },
    ],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
