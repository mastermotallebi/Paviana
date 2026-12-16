export type CategoryId =
  | 'all'
  | 'shomiz'
  | 'knitwear'
  | 'sets'
  | 'skirts-pants'
  | 'outerwear';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام مدل‌های شومیز، بافت و ست‌های زنانه در فروشگاه نمونه پاویانا',
  },
  {
    id: 'shomiz',
    title: 'شومیز و بلوز',
    shortTitle: 'شومیز',
    description: 'شومیزهای ساتن، پوپلین و حریر با طراحی ظریف، کلاسیک و مینیمال',
  },
  {
    id: 'knitwear',
    title: 'لباس بافت',
    shortTitle: 'بافت',
    description: 'کاردیگان‌های دکمه‌دار، پلیور یقه اسکی و وست‌های بافت لطیف',
  },
  {
    id: 'sets',
    title: 'ست‌های زنانه',
    shortTitle: 'ست‌ها',
    description: 'ست‌های دوتکه هماهنگ برای استایل‌های روزمره، اداری و مجلسی',
  },
  {
    id: 'skirts-pants',
    title: 'شلوار و دامن',
    shortTitle: 'شلوار و دامن',
    description: 'دامن‌های پلیسه و شلوارهای راسته پارچه‌ای مناسب ست‌کردن با شومیز و بافت',
  },
  {
    id: 'outerwear',
    title: 'کت و بلیزر',
    shortTitle: 'کت',
    description: 'بلیزرهای خوش‌فرم و کلاسیک برای تکمیل استایل‌های چندلایه',
  },
];
