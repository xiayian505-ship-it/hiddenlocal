/* 2026.12 已核對使用者提供的店家連結：39 家。
 * 水牛城依官網餐飲時間；東棧時光依商家資訊及近期公開食記補足，出發前建議致電確認。
 * 開飯川食堂、續攤私房菜依使用者指示排除。 */
const HIDDEN_LOCAL_BANQUET = [
  // 頭份市（25）
  {"id":"banquet-Ct5NT3ykBKfdYFz67","group":"toufen","name":"范頭家客家餐廳","address":"苗栗縣頭份市東庄里和平路263號","phone":"037-592588","hours":["每日 11:00–14:00、17:00–21:00"],"closed":"無固定公休日","map":"Ct5NT3ykBKfdYFz67"},
  {"id":"banquet-qW3ybpLqY8s4zeQi6","group":"toufen","name":"老店私房菜","address":"苗栗縣頭份市頭份里中正路297號","phone":"0922-709605","hours":["週一、週三至週日 11:00–13:30、17:00–20:30"],"closed":"週二","map":"qW3ybpLqY8s4zeQi6"},
  {"id":"banquet-8gnsx5aKFsNmDviv9","group":"toufen","name":"吉緣餐廳","address":"苗栗縣頭份市頭份里中山路213號","phone":"037-672398","hours":["週一、週三至週日 11:00–14:00、17:00–21:00"],"closed":"週二","map":"8gnsx5aKFsNmDviv9"},
  {"id":"banquet-zMSQRJQpKggMwSvZ8","group":"toufen","name":"永昇客家小館","address":"苗栗縣頭份市興隆里興隆路一段45號","phone":"037-661800","hours":["週二至週日 11:00–14:10、17:00–20:00"],"closed":"週一","map":"zMSQRJQpKggMwSvZ8"},
  {"id":"banquet-qqhTnn1pLBjQgoPc8","group":"toufen","name":"古早味餐廳","address":"苗栗縣頭份市民權里東興路91號","phone":"037-684012","hours":["週二至週日 11:00–14:00、17:00–21:00"],"closed":"週一","map":"qqhTnn1pLBjQgoPc8"},
  {"id":"banquet-b2fYjVzHPzNrUn8y6","group":"toufen","name":"新華飲食店","address":"苗栗縣頭份市新華里中正一路412號","phone":"037-687223","hours":["週二至週日 11:00–13:30、17:00–19:00"],"closed":"週一","map":"b2fYjVzHPzNrUn8y6"},
  {"id":"banquet-1WKh3gpb37raVbxV8","group":"toufen","name":"龍來小館","address":"苗栗縣頭份市山下里建國路二段135號","phone":"037-670186","hours":["週三 11:00–13:30、16:30–21:00","其餘日 11:00–14:00、17:00–21:00"],"closed":"無固定公休日","map":"1WKh3gpb37raVbxV8"},
  {"id":"banquet-qg6WPTp7mF3gGRNe6","group":"toufen","name":"竣輝食堂","address":"苗栗縣頭份市建國里永安街326號","phone":"0907-671578","hours":["週一、週二、週四至週日 11:00–14:00、17:00–20:30"],"closed":"週三","map":"qg6WPTp7mF3gGRNe6"},
  {"id":"banquet-AU2U3ByRSpDZiPvx6","group":"toufen","name":"金味軒囍宴美食廣場","address":"苗栗縣頭份市山下里中華路1588號","phone":"037-674297","hours":["每日 11:00–14:00、16:00–20:00"],"closed":"無固定公休日","map":"AU2U3ByRSpDZiPvx6"},
  {"id":"banquet-xguF4zRx4c8k3ims6","group":"toufen","name":"佳餚美食料理","address":"苗栗縣頭份市頭份里興隆路9號","phone":"037-684323","hours":["週二 11:00–14:00","其餘日 11:00–14:00、17:00–21:00"],"closed":"無固定公休日","map":"xguF4zRx4c8k3ims6"},
  {"id":"banquet-gHEFBUizX46mJhnq8","group":"toufen","name":"欣桂竹園藝術餐廳","address":"苗栗縣頭份市中興里中興路499號","phone":"037-689500","hours":["每日 11:00–14:00、17:00–21:00"],"closed":"無固定公休日","map":"gHEFBUizX46mJhnq8"},
  {"id":"banquet-W1zzSmtbHV67aeMe9","group":"toufen","name":"村宴家菜","address":"苗栗縣頭份市後庄里中央路892之1號","phone":"037-622188","hours":["週一、週三至週日 11:30–14:00、17:00–21:00"],"closed":"週二","map":"W1zzSmtbHV67aeMe9"},
  {"id":"banquet-kbYMYMi2yz9ZLk4c6","group":"toufen","name":"細坪客家大粄圓苗栗頭份客家美食","address":"苗栗縣頭份市興隆里興隆路一段400號","phone":"037-672919","hours":["週二至週五、週日 11:00–13:30、17:00–19:00","週六 11:00–13:45、17:00–19:15"],"closed":"週一","map":"kbYMYMi2yz9ZLk4c6"},
  {"id":"banquet-UJVJ85BFAXyUyMT39","group":"toufen","name":"青記熱炒店","address":"苗栗縣頭份市田寮里自強路二段545號","phone":"037-626641","hours":["週一、週二、週四至週日 11:00–14:00、17:00–21:30"],"closed":"週三","map":"UJVJ85BFAXyUyMT39"},
  {"id":"banquet-JCJvAVUbGJfPRwKe8","group":"toufen","name":"好口味餐廳","address":"苗栗縣頭份市中興里中央路300號","phone":"037-674633","hours":["週一、週三至週日 11:00–14:00、17:00–21:00"],"closed":"週二","map":"JCJvAVUbGJfPRwKe8"},
  {"id":"banquet-7LLf6oaUFZz9dGKj7","group":"toufen","name":"怡明茶園","address":"苗栗縣頭份市流東里22-5號","phone":"037-601508","hours":["週二至週五 11:00–13:30","週六、週日 11:00–14:30、17:00–19:00"],"closed":"週一","map":"7LLf6oaUFZz9dGKj7"},
  {"id":"banquet-fXwZBKQZ8tFsdVCE6","group":"toufen","name":"巨星食堂","address":"苗栗縣頭份市文化里八德二路192號","phone":"0903-602672","hours":["週一、週三至週日 11:00–23:00"],"closed":"週二","map":"fXwZBKQZ8tFsdVCE6"},
  {"id":"banquet-EzXgyfshegZbAQvU9","group":"toufen","name":"牛欄窩茶餐館","address":"苗栗縣頭份市上興里水源路557-2號","phone":"037-661999","hours":["週一、週二、週四至週日 10:30–14:00、16:30–20:00"],"closed":"週三","map":"EzXgyfshegZbAQvU9"},
  {"id":"banquet-9cFhu48rLK3g9taRA","group":"toufen","name":"儷池咖啡屋","address":"苗栗縣頭份市興隆里興隆路359巷215號","phone":"037-676899","hours":["週二、週四、週五 11:30–21:00","週六、週日 11:00–21:00"],"closed":"週一、週三","map":"9cFhu48rLK3g9taRA"},
  {"id":"banquet-zPd7AgCNHZnVAEVJ9","group":"toufen","name":"金順園 川菜館","address":"苗栗縣頭份市民生里協和街52號","phone":"0910-519830","hours":["每日 11:00–14:00、17:00–21:00"],"closed":"無固定公休日","map":"zPd7AgCNHZnVAEVJ9"},
  {"id":"banquet-nmAE2CUBiUZfRW4K8","group":"toufen","name":"橋頭熱炒","address":"苗栗縣頭份市蟠桃里信義路273號","phone":"0963-820599","hours":["週二至週日 17:00–翌日00:00"],"closed":"週一","map":"nmAE2CUBiUZfRW4K8"},
  {"id":"banquet-zgfz9dhn6wr3PPms6","group":"toufen","name":"蘆竹湳灶腳","address":"苗栗縣頭份市蘆竹里191號","phone":"037-628187","hours":["週一、週三至週日 10:00–16:30"],"closed":"週二","map":"zgfz9dhn6wr3PPms6"},
  {"id":"banquet-UujC59xC9T4E7JQG9","group":"toufen","name":"富貴餐廳","address":"苗栗縣頭份市山下里中華路1682號","phone":"037-671615","hours":["每日 09:00–21:00"],"closed":"無固定公休日","map":"UujC59xC9T4E7JQG9"},
  {"id":"banquet-GUad1FmRh6BxSrcC9","group":"toufen","name":"黑白烤 炭火燒烤料理","address":"苗栗縣頭份市東庄里中央路126-1號","phone":"037-689578","hours":["週二至週日 17:00–翌日01:00"],"closed":"週一","map":"GUad1FmRh6BxSrcC9"},
  {"id":"banquet-JhVCoBhgW498Qjsq8","group":"toufen","name":"阿為沙鍋魚頭/海鮮米粉（原：鮮美味）","address":"苗栗縣頭份市民權里中華路763號","phone":"037-685139","hours":["週二至週日 11:00–13:30、16:30–19:30"],"closed":"週一","map":"JhVCoBhgW498Qjsq8"},
  // 竹南鎮（9）
  {"id":"banquet-FjmscZk6MVdG4HR66","group":"zhunan","name":"來來龍鳳城","address":"苗栗縣竹南鎮天文里龍江街103-1號","phone":"037-550517","hours":["每日 11:00–21:00"],"closed":"無固定公休日","map":"FjmscZk6MVdG4HR66"},
  {"id":"banquet-ctZtBZNEMWuKNQR16","group":"zhunan","name":"天食餐廳","address":"苗栗縣竹南鎮大埔里大埔五街182號","phone":"037-582981","hours":["週二至週日 11:30–14:00、17:30–20:00"],"closed":"週一","map":"ctZtBZNEMWuKNQR16"},
  {"id":"banquet-BJ3jjQXS81R6szJC9","group":"zhunan","name":"千八會館","address":"苗栗縣竹南鎮公園五街19號","phone":"037-623426","hours":["每日 11:00–14:00、17:00–21:00"],"closed":"無固定公休日","map":"BJ3jjQXS81R6szJC9"},
  {"id":"banquet-fdhtDGzyLXgMQtMH9","group":"zhunan","name":"東棧時光","address":"苗栗縣竹南鎮大厝里國豐路83號","phone":"037-550158","hours":["週一至週六 11:00–14:00、17:00–翌日01:00","週日 11:00–14:00、17:00–22:00","週一至週四午餐採預約制，建議先致電確認"],"closed":"無固定公休日","map":"fdhtDGzyLXgMQtMH9"},
  {"id":"banquet-64Yzsyuh8NtDRGKY8","group":"zhunan","name":"一品煊美食館 苗栗竹南店","address":"苗栗縣竹南鎮正南里中正路89號","phone":"037-479310","hours":["週二至週五 11:00–13:00、17:00–20:00","週六、週日 11:00–13:30、17:00–20:00"],"closed":"週一","map":"64Yzsyuh8NtDRGKY8"},
  {"id":"banquet-UA3GjyPriqbGZ5je8","group":"zhunan","name":"味香盛海鮮餐廳","address":"苗栗縣竹南鎮天文里龍江街372巷133-1號","phone":"037-470076","hours":["週二至週日 11:30–14:00、17:00–20:30"],"closed":"週一","map":"UA3GjyPriqbGZ5je8"},
  {"id":"banquet-rjBaUxCxbYsx3QgP8","group":"zhunan","name":"錦津海鮮餐廳","address":"苗栗縣竹南鎮公義里公義路1628號","phone":"037-581917","hours":["週二至週日 11:30–14:30、17:30–21:00"],"closed":"週一","map":"rjBaUxCxbYsx3QgP8"},
  {"id":"banquet-8EyzUAakrjT5hVap9","group":"zhunan","name":"漁泉海鮮料理","address":"苗栗縣竹南鎮營盤里新生路330號","phone":"037-482516","hours":["每日 10:00–14:00、17:00–21:00"],"closed":"無固定公休日","map":"8EyzUAakrjT5hVap9"},
  {"id":"banquet-182M9rDUHFPf7bvh8","group":"zhunan","name":"賴桑港口海鮮","address":"苗栗縣竹南鎮龍鳳里龍江街265之2號","phone":"0989-852740","hours":["週二至週日 11:00–14:00、16:30–20:00"],"closed":"週一","map":"182M9rDUHFPf7bvh8"},
  // 其他（5）：後龍水牛城置首，接續三灣
  {"id":"banquet-QvkTz3DDa3scizaA7","group":"other","name":"台灣水牛城","address":"苗栗縣後龍鎮龍坑里17鄰十班坑181-11號","phone":"037-732097","hours":["每日 11:00–21:00（餐廳部）"],"closed":"原則上全年無休，年節或臨時店休請先致電確認","map":"QvkTz3DDa3scizaA7"},
  {"id":"banquet-P38Ee9mU5Nwjgw3p6","group":"other","name":"憶鄉味農莊","address":"苗栗縣三灣鄉銅鏡村19-1號","phone":"037-833626","hours":["週一、週四至週日 10:00–20:00"],"closed":"週二、週三","map":"P38Ee9mU5Nwjgw3p6"},
  {"id":"banquet-G2GWf4oyWoeeSEBD7","group":"other","name":"美鳳的家","address":"苗栗縣三灣鄉和平街29號","phone":"037-833931","hours":["週六、週日 12:00–14:00"],"closed":"週一至週五","map":"G2GWf4oyWoeeSEBD7"},
  {"id":"banquet-qvVRotXct8yVNSH27","group":"other","name":"阿戊嫂の店（需預約）","address":"苗栗縣三灣鄉三灣村民生街34號","phone":"0912-353163","hours":["週六、週日 11:00–15:00","需預約"],"closed":"週一至週五","map":"qvVRotXct8yVNSH27"},
  {"id":"banquet-NfVhFcu6ufKL5dwW8","group":"other","name":"龍叔伯庭園餐館","address":"苗栗縣三灣鄉內灣村1鄰二灣20號","phone":"037-833558","hours":["週一、週二、週四、週五 11:00–13:30、17:00–20:30","週六、週日 11:00–14:00、17:00–21:00"],"closed":"週三","map":"NfVhFcu6ufKL5dwW8"}
];
