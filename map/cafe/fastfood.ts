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
      location: [39.665721, 66.948169],
      yandexMap: 'https://yandex.com/maps/org/159769236043',
    },
  ],
} satisfies MapCategory;
