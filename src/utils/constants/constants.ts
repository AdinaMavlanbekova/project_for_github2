import type { CreditProduct } from '@/module/creditCalculator/type/types';

export const geeksLink = 'https://geeks.kg/';

export const API_BASE_URL = import.meta.env.VITE_API_URL as string;
export const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

export const RECAPTCHA_SCRIPT_ID = 'google-recaptcha-script';
export const RECAPTCHA_SCRIPT_SRC =
  'https://www.google.com/recaptcha/api.js?onload=onRecaptchaLoad&render=explicit';

export const paths = {
  home: '/',
  about: 'about',
  contacts: 'contacts',
  credits: 'credits',
  openCredits: '/credits/:id',
  news: 'news',
  openNews: '/news/:id',
  loanApplication: 'loanApplication',
  vacancies: 'vacancies',
  openVacancies: '/vacancies/:id',
  support: 'support',
};

export const HeaderLink = [
  { path: '/about', label: 'nav.aboutCompany' },
  { path: '/credits', label: 'nav.credits' },
  { path: '/support', label: 'nav.support' },
  { path: '/news', label: 'nav.news' },
  { path: '/contacts', label: 'nav.contacts' },
];

export const BreadCrumbsLocale: Record<string, string> = {
  about: 'breadcrumbs.about',
  contacts: 'breadcrumbs.contacts',
  credits: 'breadcrumbs.credits',
  news: 'breadcrumbs.news',
  support: 'breadcrumbs.support',
  vacancies: 'breadcrumbs.vacancies',
  loanApplication: 'breadcrumbs.loanApplication',
};

export const products: CreditProduct[] = [
  {
    id: 1,
    age: 'от 18 лет',
    komission: 'от суммы кредита',
    grafikPog: 'аннуитетный и дифференцированный',
  },
  {
    id: 2,
    age: 'от 18 лет',
    komission: 'от суммы кредита',
    grafikPog: 'аннуитетный и дифференцированный',
  },
  {
    id: 3,
    age: 'от 18 лет',
    komission: 'от суммы кредита',
    grafikPog: 'аннуитетный и дифференцированный',
  },
];

export const fmt = (n: number) => new Intl.NumberFormat('ru-RU').format(n);

export const pledgeMap = {
  guaranteed: 'Под поручительство',
  immovable: 'Под недвижимое имущество',
  movable: 'Под движимое имущество',
};

export const PLEDGE_OPTIONS = [
  { value: 'guaranteed', label: 'Под поручительство' },
  { value: 'immovable', label: 'Под недвижимое имущество' },
  { value: 'movable', label: 'Под движимое имущество' },
] as const;

export const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

export const phoneLabel = 'Номер телефона';
export const creditGoalLabel = 'Цель кредита';
export const branchLabel = 'Филиал';

export const phonePlaceholder = '+996555555555';
export const creditGoalPlaceholder = 'Выберите цель кредита';
export const branchPlaceholder = 'Выберите филиал';
export const branchLoadingPlaceholder = 'Загрузка филиалов...';

export const lastNameLabel = 'Фамилия';
export const firstNameLabel = 'Имя';
export const middleNameLabel = 'Отчество';
export const creditSumLabel = 'Сумма кредита';

export const lastNamePlaceholder = 'Асанов';
export const firstNamePlaceholder = 'Асан';
export const middleNamePlaceholder = 'Асанович';
export const creditSumPlaceholder = '10 000';

export const currencySom = 'сом';

export const creditSumHint = 'От 10 000 до 9 000 000';

export const agreementText =
  'Я соглашаюсь с условиями обработки и использования моих персональных данных';

export const agreementHint = 'Пожалуйста, установите флажок в поле';

export const submitText = 'Отправить заявку';
export const submitLoadingText = 'Отправка...';
