import type { TPeriods } from '../types';

export const HISTORICAL_PERIODS: TPeriods = [
  {
    id: 'technology',
    title: 'Технологии',
    startYear: 1980,
    endYear: 1986,
    events: [
      {
        year: 1980,
        description: 'Sinclair Research выпускает домашний компьютер ZX80',
      },
      {
        year: 1982,
        description:
          'Появился домашний компьютер ZX Spectrum, выпущенный британской компанией Sinclair Research',
      },
      {
        year: 1983,
        description: 'Apple выпустила Lisa — персональный компьютер с графическим интерфейсом',
      },
      {
        year: 1984,
        description: 'Представлен первый компьютер семейства Macintosh',
      },
      { year: 1985, description: 'Microsoft выпустила Windows 1.0' },
      {
        year: 1986,
        description: 'На орбиту выведен базовый блок станции «Мир»',
      },
    ],
  },
  {
    id: 'cinema',
    title: 'Кино',
    startYear: 1987,
    endYear: 1991,
    events: [
      {
        year: 1987,
        description: '«Хищник»/Predator, США (реж. Джон Мактирнан)',
      },
      {
        year: 1988,
        description:
          '«Кто подставил кролика Роджера»/Who Framed Roger Rabbit, США (реж. Роберт Земекис)',
      },
      {
        year: 1989,
        description: '«Назад в будущее 2»/Back To The Future 2, США (реж. Роберт Земекис)',
      },
      {
        year: 1990,
        description: '«Крепкий орешек 2»/Die Hard 2, США (реж. Ренни Харлин)',
      },
      {
        year: 1991,
        description: '«Семейка Аддамс»/The Addams Family, США (реж. Барри Зонненфельд)',
      },
    ],
  },
  {
    id: 'literature',
    title: 'Литература',
    startYear: 1992,
    endYear: 1997,
    events: [
      {
        year: 1992,
        description:
          'Нобелевская премия по литературе — Дерек Уолкотт, «За блестящий образец карибского эпоса в 64 разделах»',
      },
      { year: 1994, description: '«Бессонница» — роман Стивена Кинга' },
      {
        year: 1995,
        description: 'Нобелевская премия по литературе — Шеймас Хини',
      },
      {
        year: 1997,
        description: '«Гарри Поттер и философский камень» — роман Джоан Роулинг',
      },
    ],
  },
  {
    id: 'theatre',
    title: 'Театр',
    startYear: 1999,
    endYear: 2004,
    events: [
      {
        year: 1999,
        description:
          'Премьера балета «Золушка» в постановке Жан-Кристофа Майо, сценография Эрнеста Пиньона',
      },
      { year: 2000, description: 'Возобновлено издание журнала «Театр»' },
      {
        year: 2002,
        description:
          'Премьера трилогии Тома Стоппарда «Берег Утопии», Королевский Национальный театр, Лондон',
      },
      {
        year: 2003,
        description: 'В Венеции открылся театр «Ла Фениче», восстановленный после пожара',
      },
      {
        year: 2004,
        description: 'Миланский театр «Ла Скала» открылся после реконструкции',
      },
    ],
  },
  {
    id: 'sport',
    title: 'Спорт',
    startYear: 2006,
    endYear: 2014,
    events: [
      {
        year: 2006,
        description: 'Баскетбольный клуб ЦСКА стал победителем национального первенства России',
      },
      {
        year: 2008,
        description: 'С 8 по 24 августа в Пекине прошли XXIX летние Олимпийские игры',
      },
      {
        year: 2010,
        description: '12–28 февраля в Ванкувере прошли XXI зимние Олимпийские игры',
      },
      {
        year: 2012,
        description: 'С 27 июля по 12 августа в Лондоне прошли XXX летние Олимпийские игры',
      },
      { year: 2014, description: 'XXII зимние Олимпийские игры (Сочи, Россия)' },
    ],
  },
  {
    id: 'science',
    title: 'Наука',
    startYear: 2015,
    endYear: 2022,
    events: [
      {
        year: 2015,
        description:
          '13 сентября — частное солнечное затмение, видимое в Южной Африке и части Антарктиды',
      },
      {
        year: 2016,
        description:
          'Телескоп «Хаббл» обнаружил самую удалённую из всех обнаруженных галактик, получившую обозначение GN-z11',
      },
      {
        year: 2017,
        description:
          'Компания Tesla официально представила первый в мире электрический грузовик Tesla Semi',
      },
      {
        year: 2018,
        description:
          'Старт космического аппарата Solar Probe Plus, предназначенного для изучения Солнца',
      },
      {
        year: 2019,
        description: 'Google объявил о создании 53-кубитного квантового компьютера',
      },
      {
        year: 2020,
        description: 'Корабль Crew Dragon вернулся на Землю из первого пилотируемого полёта',
      },
      { year: 2021, description: 'Запущен космический телескоп «Джеймс Уэбб»' },
      {
        year: 2022,
        description: 'Аппарат DART изменил орбиту астероида Диморф',
      },
    ],
  },
];
