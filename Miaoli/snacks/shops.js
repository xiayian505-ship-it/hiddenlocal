/* 苗栗縣零食店家：2026.12 查核使用者提供的 Google Maps 地點。
 * 僅收錄指定地點。group 為依購買情境初分的分類，不代表店家限制購買量。 */
const HIDDEN_LOCAL_SNACKS = [
  {id:'chueikun', group:'stock', brand:'垂坤食品', name:'垂坤食品－旗艦店', address:'苗栗縣苑裡鎮山柑里77-16號', phone:'037-746780', hours:['週一至週四 07:30–21:00','週五至週日 07:30–21:30'], closed:'無固定公休日', map:'D22eiXA2rdHrTsMt5'},
  {id:'yufang-sanyi', group:'stock', brand:'裕芳食品', name:'裕芳食品－三義店', address:'苗栗縣三義鄉廣盛村中正路174-3號', phone:'037-877298', hours:['每日 09:30–19:30'], closed:'無固定公休日', map:'miTtZeSDfgasNord8'},
  {id:'yufang-tongxiao', group:'stock', brand:'裕芳食品', name:'裕芳食品－通霄店', address:'苗栗縣通霄鎮內湖里烏眉路288號', phone:'037-765889', hours:['每日 08:30–20:30'], closed:'無固定公休日', map:'MJv95DiSisjAsNVh7'},
  {id:'yufang-tianxin', group:'stock', brand:'裕芳食品', name:'裕芳食品－苑裡田心店', address:'苗栗縣苑裡鎮田心里50-22號', phone:'037-860756', hours:['每日 08:00–19:00'], closed:'無固定公休日', map:'YdEPVjP3fpC23qG38'},
  {id:'zhengmeixiang', group:'stock', brand:'鄭美香食品', name:'鄭美香食品旗艦店', address:'苗栗縣後龍鎮龍坑里16鄰十班坑156之77號', phone:'037-726660', hours:['週一至週五 08:00–20:00','週六、週日 08:00–21:00'], closed:'無固定公休日', map:'cde1xRR8t22kVKd67'},
  {id:'meixiang', group:'stock', brand:'美香食品', name:'美香食品（60年土豆的故鄉）', address:'苗栗縣後龍鎮北龍里中華路61號', phone:'037-722639', hours:['每日 08:00–21:00'], closed:'無固定公休日', map:'gEeZ1mLYSj5RsuMs5'},
  {id:'wanda', group:'treat', name:'萬大行糖果南北貨食品批發', address:'苗栗縣竹南鎮中華里大同街37號', phone:'037-469730', hours:['週二至週日 04:00–10:30'], closed:'週一', map:'2AsqVBxH69s9xw9M7'},
  {id:'jiangji', group:'treat', name:'江記永安喜餅旗艦店', address:'苗栗縣卓蘭鎮新厝里3697-12號', phone:'04-25899888', hours:['週一至週五 09:00–18:00','週六、週日 09:00–19:00'], closed:'無固定公休日', map:'nedEqKN9doTPjXKJ8'},
  {id:'wuzhenxiang', group:'treat', name:'吳珍香玩具糖果行', address:'苗栗縣頭份市和平里中正路44號', phone:'037-663716', hours:['週一至週六 09:00–21:00','週日 08:00–12:00'], closed:'無固定公休日', map:'hnctGxzDwT6pumHg6'},
  {id:'hejia', group:'treat', name:'禾家糖餅屋', address:'苗栗縣頭份市民權里民族路208號', phone:'037-591090', hours:['每日 09:00–18:00'], closed:'無固定公休日', map:'VNuEK1FbP9wWVpYV9'},
  {id:'jiding', group:'treat', name:'吉町小舖竹南店', address:'苗栗縣竹南鎮照南里民族街120號', phone:'037-460205', hours:['週日至週四 08:30–23:00','週五、週六 08:30–翌日 00:00'], closed:'無固定公休日', map:'ajmLiNfhjY8cUCg78'},
  {id:'xinlianxing', group:'treat', name:'新聯興餅店', address:'苗栗縣頭份市和平里中正路52之6號', phone:'037-671183', hours:['每日 08:30–21:30'], closed:'無固定公休日', map:'1C1nR7Yw9rzNtZSYA'},
  {id:'shancheng', group:'treat', name:'山城小站柑仔店', address:'苗栗縣苗栗市建功里建功街7-6號1樓', phone:'037-374812', hours:['每日 10:30–21:00'], closed:'無固定公休日', map:'gyQGjQbjkWq5JVVA6'}
];
