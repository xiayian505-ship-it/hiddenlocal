/* 2026.12：僅收錄使用者提供的七家店。
 * Google Maps 分享短網址未逐一解析；上癮原始網址已確認。
 * 其他店家使用已核對的 Place ID 或店名＋完整地址製作 Maps 搜尋連結，
 * 不將任何未確認的原始短網址任意配對。
 * Bar 沃及酌日的營業時間依 2026.12.23 使用者提供的 Google Maps 截圖。
 */
const HIDDEN_LOCAL_BARS = [
  {
    id: 'obsession',
    name: '上癮餐酒館',
    address: '苗栗縣竹南鎮新南里公北一路151號',
    hours: ['每日 17:00–02:00'],
    closed: '無固定公休',
    phone: '0901-193949',
    map: 'https://maps.app.goo.gl/STYk9FgeqWeTcJ9b6'
    // 公開來源：https://www.fonfood.com/store/2185788
  },
  {
    id: 'lastnight',
    name: '酌日 Last Night Bar',
    address: '苗栗縣竹南鎮新南里公園路106號1樓（馥藝金鬱金香酒店）',
    hours: ['週日至週四 09:30–02:00', '週五、週六 09:30–03:00'],
    closed: '無固定公休',
    phone: '037-539888 分機6212',
    tel: '037539888;ext=6212',
    note: '白天亦提供咖啡服務，調酒供應時段另洽店家。',
    placeId: 'ChIJFYRVG1azaTQRY3oUt-fGdxI',
    mapAddress: '苗栗縣竹南鎮公園路106號1樓'
  },
  {
    id: 'starry',
    name: '星空音樂餐酒館',
    address: '苗栗縣頭份市蟠桃里中央路365號',
    hours: ['每日 20:00–04:00'],
    closed: '無固定公休',
    phone: '037-683838',
    placeId: 'ChIJ0YBC8NJNaDQR3oGHLOv7OEE'
    // 公開來源：https://travel.yam.com/place/16844
  },
  {
    id: 'barwo',
    name: 'Bar 沃',
    address: '苗栗縣頭份市東庄里尚順路71-3號',
    hours: ['週日至週四 20:00–24:00', '週五、週六 20:00–01:00'],
    closed: '每月休假依店家最新動態公告',
    phone: '0978-360553'
  },
  {
    id: 'unclemc',
    name: 'Uncle Mc 麥大叔美式餐酒館',
    address: '苗栗縣頭份市頭份里信東路59號',
    hours: ['週日至週四 18:00–01:00', '週五、週六 17:00–02:00'],
    closed: '無固定公休',
    phone: '037-680105',
    placeId: 'ChIJ0SDdHABNaDQRrwD9YvehYA0'
    // 公開來源：店家 LINE 社群
  },
  {
    id: 'regal',
    name: 'Regal Oasis 君沐閣',
    address: '苗栗縣頭份市育樂街6號2樓（尚順君樂飯店）',
    hours: ['每日 14:00–24:00'],
    closed: '無固定公休',
    phone: '037-591697',
    placeId: 'ChIJd3NEEABNaDQR-kXHGdPxl0Y',
    mapAddress: '苗栗縣頭份市育樂街6號2樓'
    // 公開來源：https://www.ss-plaza.com.tw/食尚饗宴/
  },
  {
    id: 'siblings',
    name: '二哥三弟餐館',
    address: '苗栗縣頭份市文化里文化街72號',
    hours: ['週一至週六 18:30–02:00'],
    closed: '週日；臨時店休請留意粉絲專頁',
    phone: '0972-837607',
    note: '最後收客 01:00。',
    placeId: 'ChIJ_TrifCyhQjQRqBw1xb62F9c'
    // 公開來源：https://www.fonfood.com/store/3578415
  }
];
