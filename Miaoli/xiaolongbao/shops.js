/* 店家資料：2026.12，來源為使用者提供的 Google Maps 店家頁面。 */
const HIDDEN_LOCAL_SHOPS = [
  {
    "id": "fresh",
    "name": "鮮肉湯包",
    "city": "頭份",
    "group": "early",
    "address": "苗栗縣頭份市民權里中華路716號",
    "phone": "037 696 114",
    "hours": [
      "週二至週五 06:00–13:30",
      "週六、日 05:30–14:00"
    ],
    "closed": "週一",
    "map": "jKp9DQ8qNPzkPXNi9"
  },
  {
    "id": "ziqiang",
    "name": "自強鮮肉湯包",
    "city": "頭份",
    "group": "early",
    "address": "苗栗縣頭份市忠孝里忠孝二路42號",
    "phone": "037 665 011",
    "hours": [
      "週一、週三至週日 05:00–12:30"
    ],
    "closed": "週二",
    "map": "wt2WnGH4fCcMT1So7"
  },
  {
    "id": "bao-home",
    "name": "小籠包之家",
    "city": "頭份",
    "group": "late",
    "address": "苗栗縣頭份市自強里中華路1151號",
    "phone": "037 591 149",
    "hours": [
      "週四至週日 00:00–07:00、17:00–24:00"
    ],
    "closed": "週一至週三",
    "map": "x2JCbE58xpd2kySo8"
  },
  {
    "id": "fenglong",
    "name": "豐籠手工鮮肉湯包",
    "city": "頭份",
    "group": "meals",
    "address": "苗栗縣頭份市頭份里中華路1160號",
    "phone": "0918 161 900",
    "hours": [
      "每日 06:30–22:30"
    ],
    "closed": "無固定公休",
    "map": "tRfsUr9RS3CFRSNW8"
  },
  {
    "id": "shidingxiang",
    "name": "親愛的小籠湯包（食鼎香）",
    "city": "頭份",
    "group": "late",
    "address": "苗栗縣頭份市自強里中華路1059號",
    "phone": "037 662 966",
    "hours": [
      "每日 07:00–24:00"
    ],
    "closed": "無固定公休",
    "map": "rWPNPLPC9opsvVG69"
  },
  {
    "id": "weiyuan-toufen",
    "name": "偉園鮮肉湯包－頭份店",
    "city": "頭份",
    "group": "early",
    "address": "苗栗縣頭份市仁愛路92號",
    "phone": "0989 553 551",
    "hours": [
      "每日 06:00–13:00"
    ],
    "closed": "無固定公休",
    "map": "JFvjmvkxjHkzipZd6"
  },
  {
    "id": "dingrongfeng",
    "name": "鼎榮豐湯包",
    "city": "頭份",
    "group": "early",
    "address": "苗栗縣頭份市文化里文化街2-6號",
    "phone": "037 673 918",
    "hours": [
      "每日 05:30–11:00"
    ],
    "closed": "無固定公休",
    "map": "xiYBrtY2BYQ7Q8VU9"
  },
  {
    "id": "jianshan-ziqiang",
    "name": "尖山小籠湯包－自強路",
    "city": "頭份",
    "group": "early",
    "address": "苗栗縣頭份市東庄里自強路127號",
    "phone": "037 682 118",
    "hours": [
      "週一至週五 06:00–10:00",
      "週六 06:00–10:30",
      "週日 06:00–11:00"
    ],
    "closed": "無固定公休",
    "map": "s1pis7P5TDfajfZn8"
  },
  {
    "id": "beifang",
    "name": "北方老麵小籠包",
    "city": "頭份",
    "group": "meals",
    "address": "苗栗縣頭份市中華路1107號",
    "phone": "0908 121 558",
    "hours": [
      "週一、三、四 05:30–12:00、16:30–19:30",
      "週二 16:30–19:30",
      "週五、六 05:30–12:00"
    ],
    "closed": "週日",
    "map": "1FkUJEEbKR9soa9U9"
  },
  {
    "id": "yupinzhuan",
    "name": "御品饌湯包",
    "city": "竹南",
    "group": "late",
    "address": "苗栗縣竹南鎮竹南里延平路27-4號",
    "phone": "0960 908 300",
    "hours": [
      "週二至週日 06:00–11:00、17:00–23:00"
    ],
    "closed": "週一",
    "map": "3ZSVcnqtQihtSXsF7"
  },
  {
    "id": "weiyuan-wenhua",
    "name": "偉園麟手工鮮肉湯包－頭份文化店",
    "city": "頭份",
    "group": "early",
    "address": "苗栗縣頭份市山下里文化街138號",
    "phone": "0912 840 847",
    "hours": [
      "週一至週五 06:00–10:00",
      "週六、日 06:00–11:00"
    ],
    "closed": "無固定公休",
    "map": "aYnUeu665eb4fP7v5"
  },
  {
    "id": "yuguanyuan",
    "name": "御冠園鮮肉湯包－頭份建國店",
    "city": "頭份",
    "group": "early",
    "address": "苗栗縣頭份市成功里建國路188號",
    "phone": "037 666 664",
    "hours": [
      "週二至週日 06:00–10:30"
    ],
    "closed": "週一",
    "map": "QgXb72hQKXzSJPPT6"
  },
  {
    "id": "lang",
    "name": "（郎）港式鮮肉包－頭份為恭醫院",
    "city": "頭份",
    "group": "meals",
    "address": "苗栗縣頭份市自強路（Google Maps 未列門牌）",
    "phone": "0988 607 257",
    "hours": [
      "週一、週三至週日 13:30–19:00"
    ],
    "closed": "週二",
    "map": "gqiaE8p7moC3Xmmx5"
  },
  {
    "id": "chunyi",
    "name": "淳億湯包苗栗店",
    "city": "頭份",
    "group": "early",
    "address": "苗栗縣頭份市土牛里中正路379號",
    "phone": "0976 999 755",
    "hours": [
      "每日 06:00–13:30"
    ],
    "closed": "無固定公休",
    "map": "gz2CqMwTAQuwsiB48"
  },
  {
    "id": "yushan-zhongzheng",
    "name": "御膳手工湯包－中正路",
    "city": "竹南",
    "group": "early",
    "address": "苗栗縣竹南鎮正南里中正路133號",
    "phone": "0939 743 108",
    "hours": [
      "週一、週三至週日 05:30–13:30"
    ],
    "closed": "週二",
    "map": "nv2qZ2XR4ZeTSkyr9"
  },
  {
    "id": "jiang-boai",
    "name": "江記湯包",
    "city": "竹南",
    "group": "late",
    "address": "苗栗縣竹南鎮竹南里博愛街175號",
    "phone": "037 469 905",
    "hours": [
      "每日 05:30–11:00",
      "週一、二、三、五、六、日 17:00–翌日01:00",
      "週四 17:30–翌日01:00"
    ],
    "closed": "無固定公休",
    "map": "vuKJRSdd5d6AkS7SA"
  },
  {
    "id": "tianxin",
    "name": "天心坊湯包－竹南正覺店",
    "city": "竹南",
    "group": "meals",
    "address": "苗栗縣竹南鎮大埔里正覺路73號",
    "phone": "0965 112 598",
    "hours": [
      "週一至週六 06:30–10:00、16:30–20:30"
    ],
    "closed": "週日",
    "map": "PpJ5wqqER4ny18uo9"
  },
  {
    "id": "jiang-longshan1",
    "name": "江－手工鮮肉湯包",
    "city": "竹南",
    "group": "early",
    "address": "苗栗縣竹南鎮天文里龍山路一段336號",
    "phone": "0976 050 653",
    "hours": [
      "週一、三、四、五 05:00–10:30",
      "週六、日 05:00–11:30"
    ],
    "closed": "週二",
    "map": "iZhLu1RsSr11NGSu5"
  },
  {
    "id": "jiang-longshan3",
    "name": "江記湯包－龍山店",
    "city": "竹南",
    "group": "meals",
    "address": "苗栗縣竹南鎮山佳里龍山路三段296號",
    "phone": "037 611 720",
    "hours": [
      "每日 16:00–21:00",
      "週六、日另有 11:00–13:00"
    ],
    "closed": "無固定公休",
    "map": "9XrTGeP1WtgJA2Lh9"
  },
  {
    "id": "shidingxiang-kingyuan",
    "name": "親愛的小籠湯包（食鼎香）京元店",
    "city": "竹南",
    "group": "meals",
    "address": "苗栗縣竹南鎮頂埔里中華路131號",
    "phone": "037 681 289",
    "hours": [
      "每日 06:00–22:00"
    ],
    "closed": "無固定公休",
    "map": "bEqPK8ksvXBQLdD67"
  },
  {
    "id": "chaoi",
    "name": "超愛吃湯包",
    "city": "竹南",
    "group": "late",
    "address": "苗栗縣竹南鎮竹南里博愛街51號",
    "phone": "037 551 207",
    "hours": [
      "每日 10:00–翌日02:00"
    ],
    "closed": "無固定公休",
    "map": "fPA1jKnJtdF6QD6Z8"
  },
  {
    "id": "weiyuan-longtian",
    "name": "偉園鮮肉湯包龍天店",
    "city": "竹南",
    "group": "early",
    "address": "苗栗縣竹南鎮聖福里龍天路58號",
    "phone": "0961 538 896",
    "hours": [
      "週一、二、四、五 06:00–10:00",
      "週六、日 06:00–11:00"
    ],
    "closed": "週三",
    "map": "4a3wM3nY1feBbPXf6"
  },
  {
    "id": "meimei",
    "name": "美美小籠包",
    "city": "頭份",
    "group": "early",
    "address": "苗栗縣頭份市田寮里南田街165號",
    "phone": "037 635 169",
    "hours": [
      "週一至週五 05:30–10:00",
      "週六 06:00–10:30"
    ],
    "closed": "週日",
    "map": "NeGvgnvriyA8bFwj8"
  },
  {
    "id": "yushan-yongzhen",
    "name": "御膳手工湯包專賣店－永貞路",
    "city": "竹南",
    "group": "early",
    "address": "苗栗縣竹南鎮永貞路二段與民族路交叉口",
    "phone": "0939 743 107",
    "hours": [
      "每日 06:00–10:00"
    ],
    "closed": "無固定公休",
    "map": "idh3MQdBBdvqDxjq7"
  },
  {
    "id": "shangyi",
    "name": "上宜湯包",
    "city": "竹南",
    "group": "early",
    "address": "苗栗縣竹南鎮海口里仁德路550號",
    "phone": "037 483 359",
    "hours": [
      "每日 04:00–14:00"
    ],
    "closed": "無固定公休",
    "map": "1eFfevpnV49QKbuz5"
  },
  {
    "id": "zaodian",
    "name": "早奌湯包",
    "city": "頭份",
    "group": "early",
    "address": "苗栗縣頭份市文英街67號",
    "phone": "0912 619 285",
    "hours": [
      "週一至週五 05:00–09:00",
      "週六、日 05:00–09:30"
    ],
    "closed": "無固定公休",
    "map": "Z9tXUaEL6KoJZxUX6"
  },
  {
    "id": "douhuan",
    "name": "小籠湯包",
    "city": "頭份",
    "group": "early",
    "address": "苗栗縣頭份市斗煥里中正二路198號",
    "phone": "037 687 539",
    "hours": [
      "每日 05:00–10:00"
    ],
    "closed": "無固定公休",
    "map": "RsaB7GQmfWpcLd328"
  },
  {
    "id": "wuming-boai",
    "name": "無名湯包－竹南博愛街",
    "city": "竹南",
    "group": "late",
    "address": "苗栗縣竹南鎮竹南里博愛街49號",
    "phone": "0968 008 666",
    "hours": [
      "每日 21:30–翌日01:30"
    ],
    "closed": "無固定公休",
    "map": "JcyFGTzehvL1HFK98"
  },
  {
    "id": "jianshan-jianfeng",
    "name": "尖山小籠湯包－尖豐路",
    "city": "頭份",
    "group": "early",
    "address": "苗栗縣頭份市尖山里尖豐路10號",
    "phone": "037 626 098",
    "hours": [
      "週一至週五 05:30–10:00",
      "週六 05:30–10:30",
      "週日 05:30–11:00"
    ],
    "closed": "無固定公休",
    "map": "8bujKDX8iGFWmF8B7"
  },
  {
    "id": "yubao",
    "name": "玉寶鮮肉湯包",
    "city": "竹南",
    "group": "early",
    "address": "苗栗縣竹南鎮大埔里公義路1052號",
    "phone": "0920 813 330",
    "hours": [
      "週一至週六 06:00–10:30"
    ],
    "closed": "週日",
    "map": "Ab3zi6zdQHf2sqkS9"
  }
];
