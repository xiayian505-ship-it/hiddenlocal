/* 2026.12 公開商家資料查核，依使用者核准的 26 家名單。
 * chain 收錄跨地區連鎖品牌；local 收錄其他在地店家（含地方分店）。
 * 原始短網址未能一一解析，採店名＋地址與可用的 Google Place ID 產生搜尋導航。
 * 時段以公開商家資料為主；非即時營業確認。 */
const HIDDEN_LOCAL_DUMPLINGS = [
  {"id":"sihai-toufen","group":"chain","name":"四海遊龍－頭份店","address":"苗栗縣頭份市中華路888號","phone":"037-665370","hours":["每日 11:00–20:00"],"closed":"無固定公休日（依公告）","placeId":"ChIJdZkRO89MaDQRaMSyrzbXuxc"},
  {"id":"sihai-jianguo","group":"chain","name":"四海遊龍－建國店","address":"苗栗縣頭份市建國路53號","phone":"037-691077","hours":["每日 10:00–21:30"],"closed":"無固定公休日（依公告）","placeId":"ChIJLUkKXbpMaDQRRDCtQWlpx2s"},
  {"id":"sihai-douhuan","group":"chain","name":"四海遊龍－斗煥店","address":"苗栗縣頭份市大營路3號","phone":"037-688511","hours":["週三至週日 11:00–20:00"],"closed":"週一、週二","placeId":"ChIJvXOBuopMaDQRjreVBRboWos"},
  {"id":"sihai-xindong","group":"chain","name":"四海遊龍－信東店","address":"苗栗縣頭份市信東路二段212號","phone":"037-665861","hours":["週一、週三至週日 11:00–19:30"],"closed":"週二"},
  {"id":"sihai-zhunan","group":"chain","name":"四海遊龍－竹南店","address":"苗栗縣竹南鎮博愛街292號","phone":"037-467566","hours":["每日 08:00–21:00"],"closed":"無固定公休日（依公告）","placeId":"ChIJfex_h3izaTQRx5lDIryD9bE","note":"店家 LINE 頁面另列 22:00 打烊，出發前可致電確認。"},
  {"id":"sihai-dongzhan","group":"chain","name":"四海遊龍－東站店","address":"苗栗縣竹南鎮天文路176-2號","phone":"037-634351","hours":["週一、週三至週日 11:00–20:30"],"closed":"週二","placeId":"ChIJ9Si2-zqzaTQRd-QFrET8Xd0"},
  {"id":"sihai-longshan","group":"chain","name":"四海遊龍－龍山店","address":"苗栗縣竹南鎮龍山路三段254號","phone":"037-615416","hours":["每日 08:30–20:30"],"closed":"無固定公休日（依公告）","placeId":"ChIJJQ-KqEWzaTQRqvbIZt1NG7Q"},
  {"id":"bafang-toufen","group":"chain","name":"八方雲集－苗栗頭份店","address":"苗栗縣頭份市信義路101號","phone":"037-595584","hours":["每日 07:35–20:30"],"closed":"無固定公休日（依公告）","placeId":"ChIJ56CsKsZMaDQROm2olpXlacs"},
  {"id":"bafang-jianguo","group":"chain","name":"八方雲集－頭份建國店","address":"苗栗縣頭份市建國路112之2號","phone":"037-590383","hours":["週一至週六 10:00–20:30"],"closed":"週日","placeId":"ChIJi8_csrtMaDQRGoaDyZQSZKc"},
  {"id":"bafang-yanping","group":"chain","name":"八方雲集－竹南延平店","address":"苗栗縣竹南鎮延平路158之9號","phone":"037-552220","hours":["週日至週五 11:00–20:30","週六 11:00–15:30"],"closed":"無固定公休日（依公告）","placeId":"ChIJLQaAlnmzaTQRw1Djo6tprpM"},
  {"id":"bafang-zhongzheng","group":"chain","name":"八方雲集－竹南中正店","address":"苗栗縣竹南鎮中正路177號","phone":"037-482077","hours":["週一至週五 11:00–20:00"],"closed":"週六、週日","placeId":"ChIJ-1br_yazaTQR3aD3RQdOQCE"},
  {"id":"bafang-zhonghua","group":"chain","name":"八方雲集－竹南中華店","address":"苗栗縣竹南鎮中華路4號","phone":"037-661334","hours":["每日 11:00–19:50"],"closed":"無固定公休日（依公告）","placeId":"ChIJGfvgXLizaTQRrcdlAz7OhgI"},
  {"id":"bafang-kezhuan","group":"chain","name":"八方雲集－竹南科專店","address":"苗栗縣竹南鎮科專七路195號","phone":"037-580495","hours":["週日至週五 11:00–13:45、16:00–19:50"],"closed":"週六","placeId":"ChIJ-zpVxCZNaDQRjgAXaFxO_-I"},
  {"id":"wuhuama","group":"chain","name":"五花馬水餃館－頭份店","address":"苗栗縣頭份市中央路328號","phone":"037-681188","hours":["每日 11:00–14:00、17:00–20:30"],"closed":"無固定公休日（依公告）"},
  {"id":"fengxian","group":"chain","name":"奉餡・汁心餃子－頭份建國店","address":"苗栗縣頭份市建國路136號","phone":"037-680177","hours":["每日 11:00–21:00"],"closed":"無固定公休日（依公告）","placeId":"ChIJSZ6nmx5NaDQRf93S_sn85ZY"},
  {"id":"douhuan","group":"local","name":"斗煥坪水餃館","address":"苗栗縣頭份市中正二路210號","phone":"037-660166","hours":["週一、週二、週四至週日 10:45–14:00、16:00–19:30","週三 10:45–14:00"],"closed":"無固定公休日（依公告）","note":"各來源營業時間略有差異，以上採商家資料與食尚玩家一致的時段。"},
  {"id":"quanquan","group":"local","name":"圈圈水餃","address":"苗栗縣頭份市建國路41號","phone":"037-670585","hours":["週一至週五 11:00–13:00、17:00–20:00"],"closed":"週六、週日","placeId":"ChIJ7QomhF5NaDQRLVCqcZYrq3g"},
  {"id":"zhenxiang","group":"local","name":"珍饗－水餃 煎餃 酸辣湯","address":"苗栗縣頭份市中華路958號","phone":"0966-553379","hours":["週日至週五 10:30–21:00"],"closed":"週六","placeId":"ChIJJwxtzMdMaDQRzoVC9j6tyos"},
  {"id":"guagua-xinhua","group":"local","name":"呱呱水餃麵食館－頭份新華店","address":"苗栗縣頭份市中正一路10號","phone":"037-661354","hours":["每日 11:00–21:00"],"closed":"無固定公休日（依公告）","placeId":"ChIJbRDfAVBNaDQR4MJubc_E7mc"},
  {"id":"xiedachu","group":"local","name":"謝大廚手工水餃","address":"苗栗縣頭份市信義路690巷2弄59號","phone":"0972-978383","hours":["週一至週五 18:00–翌日 02:00","週六 18:00–24:00","週日 18:00–翌日 02:30"],"closed":"無固定公休日（依公告）","placeId":"ChIJSzuG_u2zaTQRIVy-x6y36mQ","note":"外送平台的時段與商家資料有差異，出發前建議確認。"},
  {"id":"shenjiaose","group":"local","name":"神餃色（神拌麵）","address":"苗栗縣頭份市中正二路109號","phone":"0910-156991","hours":["週一、週二、週五至週日 11:00–19:30"],"closed":"週三、週四","placeId":"ChIJRZywcPdNaDQRTSHsrauJsBM"},
  {"id":"mianrong","group":"local","name":"麵容餃好－頭份店","address":"苗栗縣頭份市建國路二段33號","phone":"037-695173","hours":["週一、週三至週日 11:00–14:30、17:00–20:30"],"closed":"週二","placeId":"ChIJSUhb5KpNaDQRHhOA8YWtd1k"},
  {"id":"guagua-yanping","group":"local","name":"呱呱水餃麵食館－竹南延平店","address":"苗栗縣竹南鎮延平路51號","phone":"037-476805","hours":["每日 11:00–14:00、16:30–20:00"],"closed":"無固定公休日（依公告）","placeId":"ChIJuy6U7TyzaTQRwgUUjkvw7sQ"},
  {"id":"meiyue","group":"local","name":"美月水餃酸辣湯鍋燒麵","address":"苗栗縣竹南鎮忠義街20號（中興市場64號）","phone":"0955-684768","hours":["每日 09:30–14:30、16:30–20:30"],"closed":"無固定公休日（依公告）","placeId":"ChIJuXb0UKmzaTQRADe7-zas9W4"},
  {"id":"azhoushi","group":"local","name":"阿洲師水餃牛肉麵","address":"苗栗縣竹南鎮大業街83號","phone":"037-473113","hours":["每日 17:00–21:00"],"closed":"無固定公休日（依公告）","placeId":"ChIJfb9vPxizaTQRh2q8Ouxd0Q0"},
  {"id":"zuozuo","group":"local","name":"佐佐ぎょうざ日式煎餃專賣店","address":"苗栗縣竹南鎮科專八路300號","phone":"037-581099","hours":["週一至週五 11:00–14:00、16:30–19:30","週六 11:00–19:30"],"closed":"週日","placeId":"ChIJuY191q1NaDQRW5Qzu-EBI2M"}
];
