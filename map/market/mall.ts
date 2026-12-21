import type { MapCategory } from '../lib/types';

export default {
  id: 'mall',
  label: 'Торговые центры',
  type: 'category',
  items: [
    {
      label: 'Family Park',
      location: [39.663462, 66.907895],
      yandexMap: 'https://yandex.uz/maps/org/104778732221/',
      twoGis: 'https://2gis.uz/samarkand/firm/70000001077221362',
      googleMap: 'https://goo.gl/maps/SsY9YpPyNEneRBcu5',
      telegram: 'https://t.me/familyparkbymirankulgroup',
      facebook: 'https://www.facebook.com/familyparkuz/',
      instagram: 'https://www.instagram.com/family_park.uz/',
      youtube: 'https://www.youtube.com/channel/UCyh_xqaAIKjZ_0Qk7P8YKSg',
      phones: [
        '+998 (97) 928-29-99',
        '+998 (93) 664-07-30',
        '+998 (91) 531-62-70',
      ],
    },
    {
      label: 'Makon Mall (ГУМ)',
      location: [39.65523, 66.956999],
      yandexMap: 'https://yandex.uz/maps/org/50823680342/',
      twoGis: 'https://2gis.uz/samarkand/firm/70000001077785438',
      googleMap: 'https://goo.gl/maps/tFAMeLnWpefkcEv27',
      instagram: 'https://www.instagram.com/makonmall',
      facebook: 'https://www.facebook.com/makonmall',
      phones: ['+998 (90) 285-55-55'],
    },
    {
      label: 'M.Baraka (Корзинка)',
      location: [39.658147, 66.944444],
      yandexMap: 'https://yandex.uz/maps/org/101179618695/',
      twoGis: 'https://2gis.uz/samarkand/firm/70000001078338275',
      googleMap: 'https://goo.gl/maps/G4qpwrmZAj4LGZE37',
      instagram: 'https://www.instagram.com/mbaraka.uz/',
      phones: [
        '+998 (93) 330-14-13',
        '+998 (94) 478-14-14',
        '+998 (78) 210-14-14',
      ],
    },
    {
      label: 'Atlas',
      location: [39.64598, 66.924246],
      yandexMap:
        'https://yandex.uz/maps/10334/samarkand/house/Yk8YfwVkS0EBQF1jfXp1dHVrZA==',
      twoGis: 'https://2gis.uz/samarkand/firm/70000001079116021',
      phones: ['+998 (95) 611‒66‒66'],
    },
    {
      label: 'Festival Mall',
      location: [39.670405, 66.936369],
      address: 'Фархадская 57а',
      googleMap: 'https://maps.google.com/?cid=11150125775087683071',
      yandexMap: 'https://yandex.uz/maps/org/festival_mall/205628716541/',
      twoGis: 'https://2gis.uz/samarkand/firm/70000001096915190',
      telegram: 'https://t.me/festivalmall',
      instagram: 'https://www.instagram.com/festival.mall/',
      phones: [
        '+998 (90) 606-04-94',
        '+998 (99) 053-88-83',
        '+998 (90) 604-00-04',
      ],
      openHours: [{ time: '10:00 - 23:00' }],
      description: 'Открылся в октябре 2025.',
    },
  ],
} satisfies MapCategory;
