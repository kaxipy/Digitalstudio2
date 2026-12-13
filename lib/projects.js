// Portfolio projects. Text comes from lib/i18n.base.js (p1d/p2d/p1b/p2b) plus details below.
export const PROJECTS = [
  {
    slug: 'barbershop',
    title: 'barbershop',
    host: 'portfoliobarbershop.vercel.app',
    url: 'https://portfoliobarbershop.vercel.app',
    emoji: '✂️',
    shotClass: 's1',
    descKey: 'p1d',
    tagsKey: 'p1b',
    details: {
      ka: ['სავარძლის ინტერაქტიული ჯავშანი WhatsApp-ით', 'ფასების სია ერთ გვერდზე', 'სწრაფი ჩატვირთვა მობილურზე', 'Google Maps-ის ლოკაცია'],
      en: ['Interactive chair booking via WhatsApp', 'Price list on a single page', 'Fast loading on mobile', 'Google Maps location'],
      ru: ['Интерактивная запись к мастеру через WhatsApp', 'Прайс-лист на одной странице', 'Быстрая загрузка на мобильных', 'Расположение на Google Maps'],
    },
  },
  {
    slug: 'cafe-bakery',
    title: 'Cafe & Bakery',
    host: 'kaxipy.github.io/cafe---portfolio-web',
    url: 'https://kaxipy.github.io/cafe---portfolio-web/',
    emoji: '☕',
    shotClass: 's2',
    descKey: 'p2d',
    tagsKey: 'p2b',
    details: {
      ka: ['მენიუს ფილტრი კატეგორიების მიხედვით', 'Wolt და Glovo-ს ღილაკები', 'სამენოვანი ინტერფეისი', 'სურათებით მდიდარი დიზაინი'],
      en: ['Menu filter by category', 'Wolt and Glovo delivery buttons', 'Three-language interface', 'Image-rich design'],
      ru: ['Фильтр меню по категориям', 'Кнопки доставки Wolt и Glovo', 'Интерфейс на трёх языках', 'Дизайн с акцентом на фото'],
    },
  },
];

export const getProject = (slug) => PROJECTS.find((p) => p.slug === slug) ?? null;
