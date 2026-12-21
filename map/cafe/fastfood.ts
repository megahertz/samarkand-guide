import type { MapCategory } from '../lib/types';

export default {
  id: 'fastfood',
  label: 'Фастфуд',
  type: 'category',
  items: [
    {
      label: 'HAMD шаурма',
      location: [39.64527, 66.954753],
      yandexMap: 'https://yandex.uz/maps/org/13924186850/',
      googleMap: 'https://goo.gl/maps/VRxg2qPxfpk5vvzo7',
      phones: ['+998 (55) 701-09-09'],
    },
    {
      label: 'У Шевкета — крымско-татарские чебуреки',
      address: 'ул. Огахий, 31A (напротив городской больницы)',
      location: [39.665636, 66.948356],
      yandexMap: 'https://yandex.uz/maps/org/159769236043/',
      twoGis: 'https://2gis.uz/samarkand/firm/70000001077486554',
      googleMap: 'https://maps.google.com/?cid=2782839865144351194',
      telegram: 'https://t.me/chebureki_u_shevketa1',
      instagram: 'https://www.instagram.com/chebureki_u_shevketa/',
      openHours: [{ time: '07:00 - 19:00' }],
    },
  ],
} satisfies MapCategory;
