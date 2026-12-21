import { MapCategory } from '../lib/types';

export default {
  id: 'coworking',
  label: 'Коворкинг',
  icon: 'islands#grayPocketIcon',
  type: 'category',
  items: [
    {
      label: 'IT-Park',
      location: [39.64646, 66.923615],
      address: 'Амира Тимура 224',
      yandexMap: 'https://yandex.com/web-maps/org/it_park/167798656529/',
      twoGis: 'https://2gis.uz/samarkand/firm/70000001080015629',
      instagram: 'https://www.instagram.com/itpark_samarkand/',
      web: 'https://it-park.uz/ru/itpark',
      facebook: 'https://www.facebook.com/itparksamarkand/',
      phones: ['+998 (66) 222-0-333'],
      description:
        'Помимо прочего, самый бюджетный коворкинг в городе, 20,000 сум/день',
    },
    {
      label: 'Etlon Coffee',
      location: [39.660629, 66.939763],
      address: 'Мирзо Улугбека 76',
      yandexMap: 'https://yandex.uz/maps/org/etlon_coffee/210786285430/',
      twoGis: 'https://2gis.uz/samarkand/firm/70000001088236095',
      googleMap: 'https://maps.google.com/?cid=16722842832098822349',
      telegram: 'https://t.me/etloncoffee',
      instagram: 'https://www.instagram.com/etloncoffee_uz/',
      phones: ['+998 (91) 709-63-28'],
      openHours: [{ time: '08:00 - 04:00' }],
      description:
        'Кофейня, но многие используют её вместо коворкинга: розетки на ' +
        'столах, работает до ночи, на цокольном этаже тихо.',
    },
    {
      label: 'Учебный центр IT TAT',
      location: [39.677544, 66.926537],
      address: 'Беруни 32а',
      yandexMap: 'https://yandex.uz/maps/org/it_tat/220439089891',
      twoGis: 'https://2gis.uz/samarkand/firm/70000001087417426',
      instagram: 'https://www.instagram.com/p/C12A9XVtO3T',
      phones: ['+998 (88) 611‒04‒40'],
    },
  ],
} satisfies MapCategory;
