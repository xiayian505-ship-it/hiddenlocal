/* 2026.12 Google Maps 查核：頭份、竹南，開店時間嚴格早於 17:00。
 * 保留地址、電話及每週營業時間齊全的 40 間門市；資料以店家公告為準。
 * 以不同地址區分分店，並依鄉鎮排列。 */
const HIDDEN_LOCAL_FRIEDGRILL = [
  // 頭份市（24）
  {id:'toufen-friedchicken', group:'toufen', name:'頭份炸雞', address:'苗栗縣頭份市建國路63號', phone:'0960-971524', hours:['每日 11:00–21:30'], closed:'無固定公休日', map:'RqMbiM8rGqmYKo86A'},
  {id:'antai', group:'toufen', name:'安泰炸雞翅', address:'苗栗縣頭份市東庄里自強路112巷351號', phone:'037-687596', hours:['每日 14:30–19:30'], closed:'無固定公休日', map:'M6Vd85k8FXzCq8XF7'},
  {id:'yipingdi', group:'toufen', name:'一坪地雞排頭份店', address:'苗栗縣頭份市中華路1080號', phone:'037-692096', hours:['週一、週三至週日 11:00–17:00'], closed:'週二', map:'KGfiW1wsPdYnamR49'},
  {id:'jianzha', group:'toufen', name:'兼炸 鹹酥雞', address:'苗栗縣頭份市下興里正興路497號', phone:'0906-730551', hours:['每日 14:30–23:00'], closed:'無固定公休日', map:'eqgmdEQyvdoiuGsJ9'},
  {id:'fatdaddy-toufen', group:'toufen', name:'胖老爹美式炸雞－頭份店', address:'苗栗縣頭份市自強里仁愛路108號', phone:'037-665902', hours:['週一、週三至週五 15:00–22:00','週六、週日 11:00–22:00'], closed:'週二', map:'VpoLRaSdEY7onbmK8'},
  {id:'fatdaddy-zhongzheng', group:'toufen', name:'胖老爹美式炸雞－頭份中正店', address:'苗栗縣頭份市中正一路558號', phone:'0912-556750', hours:['週二至週日 12:00–20:00'], closed:'週一', map:'AviugvJJvXPvcJKG9'},
  {id:'fried2326', group:'toufen', name:'2326美食炸雞（苗栗頭份店）', address:'苗栗縣頭份市東庄里仁愛路137號', phone:'0989-960686', hours:['週二、週六、週日 14:00–18:00'], closed:'週一、週三至週五', map:'FCF5qZqJSR46RfWq5'},
  {id:'jidaye', group:'toufen', name:'雞大爺－頭份店', address:'苗栗縣頭份市和平里中正路10號', phone:'037-692080', hours:['週一、週三至週六 16:30–23:20','週日 16:30–23:30'], closed:'週二', map:'BNvoxvSH4buZZr2e8'},
  {id:'friedhq-toufen', group:'toufen', name:'炸本部 Fried Headquarters（頭份店）', address:'苗栗縣頭份市忠孝里信東路215號', phone:'0909-018597', hours:['週一、週三至週日 15:00–翌日01:30'], closed:'週二', map:'ELEfFrCNCK2mJxQx6'},
  {id:'mazu', group:'toufen', name:'馬祖瘋炸雞、炸飲－炸物飲料專賣店', address:'苗栗縣頭份市忠孝里信東路131號', phone:'037-680916', hours:['每日 11:00–22:00'], closed:'無固定公休日', map:'3yBnrBP8m4GNoq4Z7'},
  {id:'jinjike', group:'toufen', name:'金吉克醬燒雞排', address:'苗栗縣頭份市信義里和平路58號', phone:'037-688727', hours:['每日 16:00–22:30'], closed:'無固定公休日', map:'J9WhVyr1yfGwgQXz6'},
  {id:'park-toufen', group:'toufen', name:'派克脆皮雞排 大碗公冰 頭份店', address:'苗栗縣頭份市民族里中華路977號', phone:'037-682097', hours:['週二至週日 13:30–22:00'], closed:'週一', map:'N42q42bE2zszWUxE6'},
  {id:'cheogajip', group:'toufen', name:'起家雞韓式炸雞 頭份中央店', address:'苗栗縣頭份市東庄里中央路148號', phone:'037-596886', hours:['每日 11:00–21:00'], closed:'無固定公休日', map:'vKAhZmfXw4jeG3rC8'},
  {id:'qiaoxin', group:'toufen', name:'巧馨湯汁雞排', address:'苗栗縣頭份市東民五街1號', phone:'0920-483909', hours:['週一至週五 15:00–21:30','週六、週日 14:00–21:00'], closed:'無固定公休日', map:'YKZ64zvM8NyMcpx58'},
  {id:'chichikan', group:'toufen', name:'吃翅看炸雞翅專賣店', address:'苗栗縣頭份市建國路二段129號', phone:'037-688618', hours:['每日 15:00–21:30'], closed:'無固定公休日', map:'SNo1b5ZqtqBuZtch8'},
  {id:'3q-jianguo', group:'toufen', name:'3Q 脆皮雞排 頭份建國店', address:'苗栗縣頭份市建國里建國路92-2號', phone:'0912-970077', hours:['週一至週五、週日 16:00–23:00'], closed:'週六', map:'F27J4Mmds1Dt6ezh7'},
  {id:'friedlion', group:'toufen', name:'炸雞大獅 頭份文化店', address:'苗栗縣頭份市山下里文化街210號', phone:'037-664660', hours:['週一 16:00–21:00','週二至週五、週日 11:00–21:00'], closed:'週六', map:'7Dov6XDVr5wSF8527'},
  {id:'jianguo', group:'toufen', name:'建國路鹽酥雞', address:'苗栗縣頭份市建國里建國路88號', phone:'0988-827112', hours:['週一、週三至週日 16:00–翌日00:30'], closed:'週二', map:'QmreMBJVyUceTkHWA'},
  {id:'alixiang-toufen', group:'toufen', name:'阿力香雞排 頭份建國店', address:'苗栗縣頭份市成功里建國路211號', phone:'0958-197207', hours:['每日 14:30–23:00'], closed:'無固定公休日', map:'jEZDkjPwWNfCJA4Z7'},
  {id:'huola', group:'toufen', name:'火辣鹹酥雞', address:'苗栗縣頭份市信一街36號', phone:'0981-072324', hours:['週一、週三至週日 16:00–23:30'], closed:'週二', map:'wxy5Buh4D91fgsELA'},
  {id:'pangpangji', group:'toufen', name:'胖胖雞', address:'苗栗縣頭份市文化里文化街59號', phone:'037-669139', hours:['週一、週四、週五 16:00–23:00','週六、週日 16:00–翌日00:00'], closed:'週二、週三', map:'NSLsyBYvh5Lj3Tz17'},
  {id:'xinchuanmenzi', group:'toufen', name:'新串門子燒烤炸物 & 煎餅果子', address:'苗栗縣頭份市中興里信義路298號', phone:'0900-424419', hours:['週三至週日 16:00–翌日00:00'], closed:'週一、週二', map:'CBJ1oDKpi89ARhE6A'},
  {id:'yuanbao', group:'toufen', name:'圓寶香雞排', address:'苗栗縣頭份市新華里中正一路403號', phone:'0977-234218', hours:['週一至週五 15:00–23:00','週六、週日 16:00–23:00'], closed:'無固定公休日', map:'o14zyynXMZNDB6Nb9'},
  {id:'milu-toufen', group:'toufen', name:'迷路炸物店－苗栗頭份店', address:'苗栗縣頭份市忠孝里信東路125-1號', phone:'0906-953317', hours:['每日 15:30–翌日01:00'], closed:'無固定公休日', map:'mw3r1nbbuBBZDQnp7'},

  // 竹南鎮（16）
  {id:'zhunan-friedchicken', group:'zhunan', name:'竹南炸雞（前竹南正騰和）', address:'苗栗縣竹南鎮照南里光復路168號', phone:'0910-378992', hours:['每日 11:00–21:00'], closed:'無固定公休日', map:'wMjidanfL1YYYXhH7'},
  {id:'chick-zhongshan', group:'zhunan', name:'Chick 炸翻天（竹南中山店）', address:'苗栗縣竹南鎮竹南里中山路109號', phone:'0906-752166', hours:['週一、週三至週日 15:30–22:00'], closed:'週二', map:'PhZyFKytUJzKyJRd6'},
  {id:'molin', group:'zhunan', name:'莫林炸雞竹南大營店', address:'苗栗縣竹南鎮大厝里大營路99號', phone:'0988-105361', hours:['週一至週五 11:00–18:00'], closed:'週六、週日', map:'AxDYbzLXADcfEtyy9'},
  {id:'cuiduozi', group:'zhunan', name:'脆多滋脆皮雞排', address:'苗栗縣竹南鎮照南里延平路63巷1號', phone:'037-473388', hours:['週一至週三、週日 14:00–翌日00:00','週四、週五 14:00–23:30'], closed:'週六', map:'KH3EqLmcNkqkPAcP9'},
  {id:'jikouxiang', group:'zhunan', name:'吉口香炸雞', address:'苗栗縣竹南鎮忠勤街20號', phone:'0988-732422', hours:['週一至週五、週日 14:00–21:00'], closed:'週六', map:'ECdxyqySGPAuPEhU7'},
  {id:'longhejia', group:'zhunan', name:'龍賀呷炸物', address:'苗栗縣竹南鎮公義路1006號', phone:'0970-812023', hours:['週二、週四 11:00–21:00','週五 11:00–翌日00:00'], closed:'週一、週三、週六、週日', map:'aoiDnhjhCx4LpACa7'},
  {id:'friedhq-zhunan', group:'zhunan', name:'炸本部 Fried Headquarters（竹南店）', address:'苗栗縣竹南鎮照南里光復路176號', phone:'0979-331856', hours:['週一、週三至週日 16:00–翌日02:30'], closed:'週二', map:'UBxo9MBqdnVMZydY9'},
  {id:'liujia', group:'zhunan', name:'六家鹽酥雞（竹南店）', address:'苗栗縣竹南鎮和興路189巷12號', phone:'0985-506145', hours:['週二 16:30–翌日00:39','週三至週六 16:30–翌日00:30'], closed:'週一、週日', map:'DXbEbi2xc1odHcB7A'},
  {id:'zhuanye', group:'zhunan', name:'專業炸雞', address:'苗栗縣竹南鎮營盤里延平路170號', phone:'0931-305883', hours:['週一 12:00–18:00','週二至週五 13:00–18:00','週六 14:30–22:00','週日 16:00–22:00'], closed:'無固定公休日', map:'BVQj4HDGSEwfxFqF6'},
  {id:'friedkitchen', group:'zhunan', name:'炸雞廚房 薄皮炸雞', address:'苗栗縣竹南鎮照南里光復路172之3號', phone:'037-480765', hours:['每日 11:00–22:00'], closed:'無固定公休日', map:'HRjhAMa9tZarn8w17'},
  {id:'devil', group:'zhunan', name:'創始惡魔雞排（苗栗竹南店）', address:'苗栗縣竹南鎮竹南里博愛街187號', phone:'0933-410576', hours:['週一、週三至週日 14:00–23:00'], closed:'週二', map:'fmQP71kMW8f1NSMy9'},
  {id:'park-zhunan', group:'zhunan', name:'2派克脆皮雞排 竹南店', address:'苗栗縣竹南鎮照南里光復路192號', phone:'037-473680', hours:['週二至週日 11:00–22:00'], closed:'週一', map:'GkaJTEeVU11Tqi1a7'},
  {id:'fatdaddy-zhunan', group:'zhunan', name:'胖老爹美式炸雞－竹南店', address:'苗栗縣竹南鎮正南里中正路139號', phone:'0963-737203', hours:['週一至週五 15:00–20:30','週六、週日 11:00–20:30'], closed:'無固定公休日', map:'oKtXGqBwyKyP9ZyQA'},
  {id:'jinjimu', group:'zhunan', name:'金雞母鹽酥雞專賣店', address:'苗栗縣竹南鎮營盤里延平路67號', phone:'0971-004806', hours:['週五 15:30–23:50','週一至週四、週六、週日 15:30–23:00'], closed:'無固定公休日', map:'tusgS8WRVepVDazK9'},
  {id:'alixiang-zhunan', group:'zhunan', name:'阿力香雞排（科專七路）', address:'苗栗縣竹南鎮大埔里科專七路440號', phone:'037-585618', hours:['週一至週六 15:00–23:00'], closed:'週日', map:'ikdRa9qWC7c4Ru4c6'},
  {id:'muzha', group:'zhunan', name:'沐炸（原胖胖雞排）', address:'苗栗縣竹南鎮龍鳳里龍山路一段231-1號', phone:'0987-507233', hours:['每日 15:30–23:30'], closed:'無固定公休日', map:'jgnftU5vd9G7CoN89'}
];
