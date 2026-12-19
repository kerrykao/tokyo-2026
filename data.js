/* 東京家族行 — 行程資料（取自 Google 文件，已移除住家地址與個人姓名） */
window.TRIP = {
  title: "東京家族行",
  subtitle: "三代同堂・無障礙・咖啡・幼童友善節奏",
  start: "2026-12-18",
  end: "2026-12-23",
  members: "4 大 1 小（爸媽、寶寶、長輩）",

  flights: [
    { dir: "去程", date: "12/18（五）", no: "JX800", from: "桃園 T1", dep: "08:25", to: "成田 T2", arr: "12:35" },
    { dir: "回程", date: "12/23（三）", no: "JX803", from: "成田 T2", dep: "15:40", to: "桃園 T1", arr: "18:45" }
  ],
  airline: "星宇航空 STARLUX・A350-1000",
  pickup: "12/18（五）清晨 04:50–05:00 住家上車（7 人座含 1 組幼童安全座椅），約 05:45–05:55 抵桃園一航廈。星宇起飛前 2.5 小時開櫃、1 小時關櫃。",

  hotel: {
    name: "MIMARU 東京 錦糸町",
    en: "MIMARU Tokyo Kinshicho",
    address: "東京都墨田区江東橋 4-11-5",
    map: "MIMARU Tokyo Kinshicho 東京都墨田区江東橋4-11-5",
    stay: "12/18 入住 – 12/23 退房（連續 5 晚）",
    notes: [
      "JR 錦糸町站南口步行約 3–4 分鐘（南口有電梯）",
      "公寓式客房：獨立客餐廳、餐桌、微波爐與廚房，方便準備副食品",
      "成田機場 ⇄ 錦糸町：可搭「スカイツリーシャトル」機場巴士直達錦糸町站（約 65 分鐘，行李與推車放車下免搬運），或搭 JR 總武線快速直達免轉乘（約 65–75 分鐘）",
      "樓下錦糸町 PARCO B1F 有西友超市（Seiyu），可買熟食、水果、副食品食材"
    ]
  },

  rules: [
    { icon: "sun", title: "作息規律", text: "07:00 起床・11:30–12:00 午餐・18:00 準時晚餐（避開人潮）" },
    { icon: "nap", title: "寶寶午睡 13:00–15:00", text: "嚴格保留。回房睡，或在平坦步道上推車深層睡眠" },
    { icon: "coffee", title: "每日咖啡", text: "每天 1–2 站精品咖啡（單品手沖與產區義式）" },
    { icon: "access", title: "無障礙・不搭計程車", text: "全程地鐵電梯動線＋平緩步道推車，推車與長輩膝蓋零負擔" },
    { icon: "food", title: "飲食與訂位", text: "寶寶 0g 添加糖／低鈉。所有餐廳訂位一律訂 5 位（幼兒也算 1 位）" }
  ],

  days: [
    {
      n: 1, code: "DAY 01", en: "Arrival & Kinshicho", photo: "photos/day1.jpg",
      date: "2026-12-18", md: "12/18", wd: "五", color: "vermilion",
      title: "抵達東京・錦糸町安頓",
      sub: "精品手沖・龜戶採買",
      blocks: [
        { time: "08:25", end: "12:35", kind: "flight", label: "飛往東京",
          title: "星宇 JX800 → 成田 T2",
          text: "抵達後可選搭機場巴士或電車直達錦糸町（皆免轉乘，長輩與推車零負擔）：\n• 機場巴士（スカイツリーシャトル）：成田 T2 1F 10 號站牌 13:40 發車 → 14:45 抵錦糸町站（約 65 分鐘，大人 ¥2,000／兒童 ¥1,000，行李與推車放車下行李廂；若班機延誤可改搭 14:30 利木津巴士至東武ホテルレバント東京，或 16:15 下一班）。\n  ▸ 現場怎麼買：出關後直接到成田 T2 抵達大廳的「LCB 巴士售票櫃檯（LCBバスチケットカウンター）」，買最近一班有空位的車票即可（可刷卡、現金、Suica/PASMO 等交通卡）。小技巧：官方線上預約最晚到發車前 10 分鐘，領完行李發現時間剛剛好，也可直接滑手機訂或現場櫃檯買。\n• 電車備選：JR 總武線快速直達錦糸町站（約 65–75 分鐘，¥1,340），南口搭電梯出站，步行 3–4 分鐘到飯店。",
          tags: ["elevator"],
          places: [{ name: "MIMARU 東京 錦糸町", map: "MIMARU Tokyo Kinshicho 東京都墨田区江東橋4-11-5", img: "https://mimaruhotels.com/app/uploads/2025/01/pc-1-1.jpg",
            links: [{ text: "巴士線上預約", url: "https://www.japanbusonline.com/en/CourseSearch/11200540001" }] }] },
        { time: "13:30", end: "17:30", kind: "coffee", label: "下午",
          title: "咖啡＋採買寶寶用品",
          text: "先喝杯經典手沖，再補齊寶寶常備用品；或搭 JR 1 站（約 2 分鐘）到龜戶買日系童裝與防寒衣物。",
          tags: ["coffee"],
          places: [
            { name: "すみだ珈琲 Sumida Coffee", note: "經典精品手沖", map: "すみだ珈琲 錦糸町", img: "https://ximg.retty.me/crop/s320x320/q80/das/-/retty/img_repo/2l/01/39006894.jpg" },
            { name: "Akachan Honpo 阿卡將本鋪", note: "錦糸町 Arcakit 5F・寶寶用品", map: "アカチャンホンポ アルカキット錦糸町店", img: "https://a.mktgcdn.com/p/c_M167VCxh_MatvgvwWn2aY_pHAbcAIUBWkdo8ug3-8/508x379.jpg" },
            { name: "BREEZE（KAMEIDO CLOCK 4F）", note: "龜戶・日系童裝與防寒衣物", map: "BREEZE カメイドクロック店 東京都江東区亀戸6-31-6", img: "https://www.kameidoclock.jp/uploads/images/resized/680x418/kameidoclock/000002/000002/a242d6b6.jpg" }
          ] },
        { time: "18:00", kind: "meal", label: "晚餐",
          title: "錦糸町 PARCO 輕鬆吃",
          text: "餐後到 PARCO B1F 西友超市買水果、牛奶與副食品。",
          places: [
            { choice: "首選", name: "Café&Meal MUJI 錦糸町PARCO店", note: "PARCO 4F・少油少鹽當季日式配菜，旁有免費木育兒童遊戲區。10:30–21:00，免預約", map: "Café&Meal MUJI 錦糸町パルコ", img: "https://cafemeal.muji.com/uploads/attachment/file/1889/476efafb-761d-4857-8a09-abee10c560e5.jpg",
              links: [{ text: "官方門市資訊", url: "https://www.muji.com/jp/ja/shop/detail/045691" }] },
            { choice: "備選", name: "窯MARU 亀戸 カメイドクロック店", note: "龜戶 CLOCK 內・現烤窯烤披薩與義式料理", map: "窯MARU 亀戸カメイドクロック店 東京都江東区亀戸6-31-6", img: "https://imgfp.hotp.jp/IMGH/71/40/P050957140/P050957140_480.jpg",
              links: [{ text: "HotPepper 線上預約", url: "https://www.hotpepper.jp/strJ003763500/" }] }
          ] }
      ]
    },
    {
      n: 2, code: "DAY 02", en: "Skytree & Kids Play", photo: "photos/day2.jpg",
      date: "2026-12-19", md: "12/19", wd: "六", color: "indigo",
      title: "晴空塔全日",
      sub: "兒童遊戲區・手打蕎麥麵・聖誕點燈",
      blocks: [
        { time: "08:00", end: "12:00", kind: "coffee", label: "早午餐＋遊戲區",
          title: "清澄白河／押上早午餐 → 晴空塔兒童遊戲區",
          text: "從錦糸町出發至晴空塔（東京晴空街道 Solamachi），改去 5F 室內兒童遊戲區讓寶寶放電（未前往墨田水族館），全館無障礙電梯推車順暢。",
          tags: ["coffee", "elevator"],
          places: [
            { choice: "首選", name: "iki ESPRESSO", note: "清澄白河・澳式早午餐", map: "iki ESPRESSO 清澄白河", img: "https://iki-espresso.com/cdn/shop/files/iki_Espresso_2.jpg?v=1750405368&width=3840" },
            { choice: "備選", name: "BERTH COFFEE ROASTERY \"Haru\"", note: "錦糸町⇄押上之間（墨田区横川2-7-2）・自家焙煎咖啡", map: "BERTH COFFEE ROASTERY \"Haru\" 東京都墨田区横川2-7-2", img: "https://d1ospfmxl6u5t3.cloudfront.net/shop_photo/226/F7oEjNNdTZjlSXXp.jpg" },
            { name: "ちきゅうのにわ／ソラフルパーク（兒童遊戲區）", note: "東京晴空街道 Solamachi 5F 室內親子遊戲空間", map: "ちきゅうのにわ 東京ソラマチ店", img: "https://prcdn.freetls.fastly.net/release_image/41446/290/41446-290-cdf2aca2e5b41cf2884d84cb843802f3-800x358.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260" }
          ] },
        { time: "12:00", kind: "meal", label: "午餐",
          title: "酒彩蕎麦 初代 東京ソラマチ店",
          text: "玩完兒童遊戲區後上 6F 享用「酒彩蕎麦 初代」手打蕎麥麵、烏龍麵與招牌白色咖哩烏龍，溫熱湯麵長輩與寶寶都好入口。",
          tags: ["elevator"],
          places: [
            { name: "酒彩蕎麦 初代 東京ソラマチ店", note: "晴空街道 6F・手打蕎麥麵、烏龍麵與白色咖哩烏龍", map: "酒彩蕎麦 初代 東京ソラマチ店 東京都墨田区押上1-1-2", img: "https://imgfp.hotp.jp/IMGH/88/81/P039688881/P039688881_238.jpg" }
          ] },
        { time: "13:00", end: "15:00", kind: "nap", label: "寶寶午睡",
          title: "推車午睡・晴空塔商場漫步",
          text: "寶寶在晴空街道 Solamachi 內推車午睡，大人分組逛晴空塔商場或喝手沖咖啡，或回飯店休息。",
          tags: ["nap", "coffee"],
          places: [
            { name: "東京スカイツリータウン・ソラマチ", note: "晴空塔商場漫步", map: "東京ソラマチ", img: "https://www.tokyo-skytree.jp/files/images/header/img_kv02-sp.webp" },
            { name: "UNLIMITED COFFEE BAR", note: "晴空塔旁・產區手沖", map: "UNLIMITED COFFEE BAR 押上", img: "https://san-tatsu.jp/assets/uploads/2021/09/09092810/UNLIMITED-COFFEE-BAR1-750x501.jpg" }
          ] },
        { time: "16:00", kind: "sight", label: "聖誕點燈",
          title: "晴空塔 Dream Christmas",
          text: "欣賞晴空塔聖誕限定燈飾與光影秀。",
          tags: ["xmas"],
          places: [{ name: "東京スカイツリー 東京晴空塔", map: "東京スカイツリー", img: "https://www.tokyo-skytree.jp/files/images/header/img_kv02-sp.webp" }] },
        { time: "18:00", kind: "meal", label: "晚餐",
          title: "晚餐二選一（親子友善｜晴空塔 or 近飯店）",
          text: "依下午體力二選一（皆有適合幼兒的餐點）：若全日待在晴空塔，吃 Solamachi 7F 經典洋食，餐後搭半藏門線 1 站（約 2 分鐘）回錦糸町；若先回 MIMARU 午睡，晚上步行約 7 分鐘至 Arcakit 10F 吃和牛燒肉。",
          places: [
            { name: "Ginza Grill Cardinal", note: "晴空塔方案・Solamachi 7F 洋食｜嫩蛋歐姆飯、漢堡排、薯條、兒童餐，有兒童餐椅", map: "洋食屋 銀座グリルカーディナル 東京ソラマチ", img: "https://miyoshi-grp.com/cardinal/wp-content/uploads/sites/2/2024/10/counter_4742_sp.jpg" },
            { name: "焼肉名菜 福寿 アルカキット錦糸町店", note: "近 MIMARU 方案・Arcakit 10F 和牛燒肉｜HotPepper 可即時預約（選「不指定座位・禁煙」，建議手機操作）", map: "焼肉名菜 福寿 アルカキット錦糸町店 東京都墨田区錦糸2-2-1", img: "https://fukuju-kinshicho.com/wp-content/uploads/2022/02/ogp_kinshicho.jpg",
              links: [{ text: "HotPepper 線上預約", url: "https://www.hotpepper.jp/strJ003942902/" }] },
            { name: "Somen（双麺 錦糸町本店）", note: "備案・錦糸町北口步行 4 分｜魚介煮干拉麵與沾麵，另有白飯與薯條、全席禁煙有桌席", map: "双麺 錦糸町本店 東京都墨田区錦糸1-4-10", img: "https://ximg.retty.me/crop/s320x320/q80/das/-/retty/img_repo/2l/01/38644270.jpg" }
          ] }
      ]
    },
    {
      n: 3, code: "DAY 03", en: "Azabudai Hills Rainy Day", photo: "photos/day3.jpg",
      date: "2026-12-20", md: "12/20", wd: "日", color: "matcha",
      title: "麻布台之丘全日（雨天室內方案）",
      sub: "地下直結零淋雨・森林家族・聖誕老人見面會",
      blocks: [
        { time: "09:30", end: "10:15", kind: "transit", label: "零淋雨交通",
          title: "直達麻布台之丘（神谷町 5 號／六本木一丁目 4 號直結）",
          text: "因雨雪降溫且手創市集中止，取消鬼子母神堂行程，直接進全室內「麻布台之丘」！\n• 推薦走法（最短走路）：JR 錦糸町站南口搭總武線 3 站到秋葉原（約 6 分）→ 轉日比谷線至「神谷町站」（搭最後節車廂，走飯倉方面改札）→ 跟著「5 番出口・麻布台ヒルズ」地下連通道直通 Garden Plaza A B1。\n• 備選走法：半藏門線錦糸町 → 永田町轉南北線 → 「六本木一丁目站」務必走「4 番出口（セントラルウォーク）」地下直結通道（勿走舊 2 號出口）。\n• 館內零淋雨口訣：1 樓是戶外會淋雨，跨棟一律搭電梯回 B1 走 Central Walk 地下連通道！",
          tags: ["elevator", "warm"],
          places: [
            { name: "麻布台ヒルズ（神谷町駅 5 番出口直結）", note: "地下直結 Garden Plaza A B1・免出地面零淋雨", map: "麻布台ヒルズ 東京都港区麻布台1-3-1", img: "https://www.azabudai-hills.com/sp/christmashills/assets/images/top/kv.jpg?0929" }
          ] },
        { time: "10:15", end: "11:30", kind: "coffee", label: "咖啡＋快閃",
          title: "森林家族冬季市集 ＋ % ARABICA B1 咖啡",
          text: "神谷町 5 號出口一進來就是 Garden Plaza A B1「森林家族冬季快閃市集（免費入場・11:00 開門）」與 Gallery Café 限定拿鐵；先往內走 1 分鐘到 Garden Plaza B B1 喝 % ARABICA 熱拿鐵暖身（推車友善）。若想看光影展，同層 D 電梯旁即為全室內 teamLab Borderless（0–3 歲免費）。",
          tags: ["coffee", "xmas"],
          places: [
            { name: "POP UP BOX 森林家族冬季市集", note: "Garden Plaza A B1・12/5–12/27 免費入場・11:00 開門", map: "麻布台ヒルズ ガーデンプラザA 東京都港区虎ノ門5-8-1", img: "https://www.azabudai-hills.com/assets/images/events/2026/20261205_0472_pic_01.jpg" },
            { name: "% ARABICA 東京 B1 店", note: "Garden Plaza B B1・08:00–20:00・推車友善・自家烘豆", map: "% ARABICA Tokyo Azabudai Hills B1", img: "https://www.azabudai-hills.com/assets/images/gourmet_shops/shop/0078_01.jpg" }
          ] },
        { time: "11:30", end: "12:45", kind: "meal", label: "室內午餐",
          title: "麻布台之丘午餐（順便先登記 B1 晚餐）",
          text: "沿 B1 地下通道至 Tower Plaza B1，先向「AZABUDAI HILLS CAFE」現場登記今晚 17:30／18:00 5 位（03-6277-6623）。午餐全在館內吹暖氣享用，不淋一滴雨。",
          tags: ["elevator"],
          places: [
            { choice: "首選", name: "蕎麦前 山都（Tower Plaza 3F）", note: "週日 11:30–14:00・溫熱手打蕎麥麵與日式小菜，雨天暖胃首選", map: "蕎麦前 山都 麻布台ヒルズ 東京都港区麻布台1-3-1", img: "https://www.azabudai-hills.com/assets/images/gourmet_shops/shop/0053_01.jpg" },
            { choice: "備選", name: "Sta. 麻布台（Garden Plaza B B1）", note: "11:00–23:00・手作日式家常定食（豆腐／蔬菜／主菜），好分食給寶寶", map: "Sta. 麻布台 東京都港区虎ノ門5-9-1", img: "https://www.azabudai-hills.com/assets/images/events/2026/20260417_01_event_01.jpg" },
            { choice: "備選", name: "RACINES（Tower Plaza 3F）", note: "11:00–22:00・新鮮蔬食與義式料理，親子友善", map: "RACINES 麻布台ヒルズ 東京都港区麻布台1-3-1", img: "https://www.azabudai-hills.com/assets/images/gourmet_shops/shop/ah0100_02.jpg" }
          ] },
        { time: "13:00", end: "15:00", kind: "nap", label: "午睡＋逛街",
          title: "推車午睡・大垣書店繪本區 ＆ 4F 咖啡",
          text: "寶寶在溫暖寬敞的 Tower Plaza 2F–4F 走廊推車午睡（館內設 3 處哺乳室／尿布台）。大人輪流逛 4F「大垣書店（含 p.4 Ehon GALLERY 繪本區）」、同層「% ARABICA 4F 店」與 1F–3F 選品店。",
          tags: ["nap", "coffee", "elevator"],
          places: [
            { name: "大垣書店 麻布台ヒルズ店", note: "Tower Plaza 4F・11:00–20:00・附繪本藝廊與禮品書展", map: "大垣書店 麻布台ヒルズ店 東京都港区麻布台1-3-1", img: "https://www.azabudai-hills.com/assets/images/gourmet_shops/shop/ah0025_01.jpg" },
            { name: "% ARABICA 東京 4F 店", note: "Tower Plaza 4F・11:00–20:00・就在大垣書店旁", map: "% ARABICA Tokyo Azabudai Hills 4F", img: "https://www.azabudai-hills.com/assets/images/gourmet_shops/shop/ah0077_02.jpg" }
          ] },
        { time: "15:00", end: "17:30", kind: "sight", label: "聖誕＋市集",
          title: "尋找聖誕老人見面會 ＋ 室內美食市集",
          text: "參加 12/20（日）限定的「聖誕老人館內見面會」，聖誕老人會不定點現身館內各處，邊逛室內邊找聖誕老人拍照！接著走 B1 連通道去 Garden Plaza C B1「Azabudai Hills Market」逛東京最美室內美食＆甜點市集；雨小時可從 1F 屋簷下遠拍 Cartier 聖誕樹。",
          tags: ["xmas"],
          places: [
            { name: "麻布台ヒルズ 館內聖誕老人見面會", note: "12/20 週日限定・館內各處不定點現身・免費拍照", map: "麻布台ヒルズ 東京都港区麻布台1-3-1", img: "https://www.azabudai-hills.com/sp/christmashills/assets/images/top/kv.jpg?0929" },
            { name: "Azabudai Hills Market", note: "Garden Plaza C B1・10:00–20:00・全室內高級熟食／甜點／水果市集", map: "Azabudai Hills Market 東京都港区麻布台1-2-4", img: "https://www.azabudai-hills.com/assets/images/floor_map/floor_b1f.jpg" }
          ] },
        { time: "17:30", kind: "meal", label: "提早晚餐",
          title: "麻布台之丘晚餐（避開入夜轉雪）",
          text: "今晚入夜後東京有雨轉濕雪機率，建議 17:30 提早晚餐、19:00 前走地下通道直進地鐵回飯店！若大家累了，也可直接於 Garden Plaza C B1「Azabudai Hills Market」外帶壽司／熟食／甜點回 MIMARU 房間餐桌享用。",
          tags: ["book", "warm"],
          places: [
            { choice: "首選", name: "AZABUDAI HILLS CAFE", note: "Tower Plaza B1・推車可直接入座、有兒童椅・5 位現場或電洽 03-6277-6623", map: "AZABUDAI HILLS CAFE 東京都港区麻布台1-3-1", img: "https://transithospitalitymanagement.com/en/_wp/wp-content/uploads/2024/10/01-%EF%BC%8ARe_DSC_7106-1.jpg",
              links: [{ text: "TableCheck 頁面（4位以下）", url: "https://www.tablecheck.com/ja/azabudai-hills-cafe/reserve/message" }] },
            { choice: "備選", name: "RACINES／蕎麦前 山都（Tower Plaza 3F）", note: "館內電梯直達・免出室外（山都晚餐 17:30 開始）", map: "RACINES 麻布台ヒルズ 東京都港区麻布台1-3-1", img: "https://www.azabudai-hills.com/assets/images/gourmet_shops/shop/ah0100_02.jpg" },
            { choice: "外帶方案", name: "Azabudai Hills Market 外帶回飯店", note: "Garden Plaza C B1・10:00–20:00・熟食／握壽司／甜點", map: "Azabudai Hills Market 東京都港区麻布台1-2-4", img: "https://www.azabudai-hills.com/assets/images/floor_map/floor_b1f.jpg" }
          ] }
      ]
    },
    {
      n: 4, code: "DAY 04", en: "Aoyama & Omotesando", photo: "photos/day4.jpg",
      date: "2026-12-21", md: "12/21", wd: "一", color: "persimmon",
      title: "東京玩具美術館",
      sub: "神保町咖啡・表參道南青山",
      blocks: [
        { time: "07:30", kind: "coffee", label: "咖啡",
          title: "神保町 GLITCH COFFEE",
          text: "從錦糸町站搭半藏門線約 10 分鐘直達神保町站，清晨品嚐極致淺焙產區手沖；之後搭都營新宿線至新宿三丁目轉丸之內線（或回大手町轉丸之內線）至四谷三丁目站（車程約 18–22 分鐘）。",
          tags: ["coffee"],
          places: [{ name: "GLITCH COFFEE & ROASTERS", note: "神保町", map: "GLITCH COFFEE & ROASTERS 神保町", img: "https://cdn.shopify.com/s/files/1/0268/2880/0195/files/glitch_coffee-scene17_1024x1024.jpg?v=1637571749" }] },
        { time: "10:00", end: "12:00", kind: "sight", label: "玩具美術館",
          title: "東京玩具美術館",
          text: "預約平日場次。舊校舍改建的溫潤木育遊戲空間，避開週末人潮。1 樓設有推車停放處與電梯。",
          tags: ["book", "elevator"],
          places: [{ name: "東京おもちゃ美術館", note: "四谷", map: "東京おもちゃ美術館", img: "https://art-play.or.jp/area/asset/images/tokyo/img-05.jpg",
            links: [{ text: "電子門票 PDF", url: "https://drive.google.com/file/d/1g1FikRQS022Oz5JCJAjVAk-edXKbn0-T/view?usp=sharing" }] }] },
        { time: "12:30", kind: "meal", label: "午餐",
          title: "しゃぶ禅 四谷店（步行即達・個室座敷）",
          text: "從東京玩具美術館步行約 4–5 分鐘（無 12:15 時段，可即時預約 12:00 或 12:30）。選「[個室] 座敷（禁煙）」（個室費另計 ¥330），免搭車讓寶寶在想睡前吃熱食（涮涮鍋／壽喜燒午間定食）。",
          tags: ["book", "elevator"],
          places: [
            { name: "しゃぶ禅 四谷店", note: "四谷三丁目 6F・12:00 / 12:30 可訂 [個室] 座敷（禁煙・個室費 ¥330）", map: "しゃぶ禅 四谷店 東京都新宿区四谷3-8", img: "https://imgfp.hotp.jp/IMGH/43/61/P046754361/P046754361_480.jpg",
              links: [{ text: "HotPepper 線上預約", url: "https://www.hotpepper.jp/strJ000030238/" }] }
          ] },
        { time: "13:00", end: "15:00", kind: "nap", label: "移動＋午睡",
          title: "地鐵往表參道・南青山推車午睡",
          text: "餐後從四谷三丁目站搭丸之內線 → 赤坂見附站轉銀座線至表參道站（車程約 15–18 分鐘）。寶寶在推車內沿南青山安靜巷弄午睡，大人分組喝咖啡、順逛 10mois AOYAMA 嬰童用品、GYRE、表參道 Hills 與 KIDDY LAND。",
          tags: ["nap", "coffee"],
          places: [
            { name: "iff coffee roastery aoyama", note: "1 樓・推車友善", map: "iff coffee roastery aoyama 東京都港区南青山4-5-8", img: "https://iffcoffee.com/cdn/shop/files/IMG_4438.jpg",
              links: [{ text: "官方 IG", url: "https://www.instagram.com/iff.coffee/" }] },
            { name: "10mois AOYAMA", note: "南青山・嬰童用品", map: "10mois AOYAMA Flagship 東京都港区南青山5-7-23", img: "https://www.onocom.co.jp/wp-content/uploads/2023/01/471-027-1600x1060.jpg" },
            { name: "GYRE", note: "表參道・設計選品店（MoMA / HAY）", map: "GYRE 東京都渋谷区神宮前5-10-1", img: "https://gyre-omotesando.com/Rqnsv5S3jk/wp-content/uploads/2019/11/top_food_sp.jpg" },
            { name: "表参道ヒルズ Omotesando Hills", note: "全館平緩坡道＋電梯與哺乳室，好推車", map: "表参道ヒルズ 東京都渋谷区神宮前4-12-10", img: "https://www.omotesandohills.com/events/images/OH_Winter_Hitosara2026_w1280h770.jpg" },
            { name: "キデイランド原宿店 KIDDY LAND", note: "電梯直達各樓層・吉伊卡哇／史努比／Tomica 玩具", map: "キデイランド原宿店 東京都渋谷区神宮前6-1-9", img: "https://d2goguvysdoarq.cloudfront.net/system/facility_photos/photos/78575/normal.jpg?1474014797" }
          ] },
        { time: "16:30", end: "17:05", kind: "sight", label: "聖誕點燈",
          title: "表參道燈飾漫步",
          text: "16:30 天黑點燈後，從 KIDDY LAND／表參道 Hills 沿櫸木大道往表參道站方向散步拍 Dior 聖誕點燈（約 30 分鐘），接著準時前往「THE BELCOMO」吃 17:15 晚餐（若改吃 18:00 備選，可先進表參道 Hills 吹暖氣休息）。",
          tags: ["xmas"],
          places: [{ name: "表参道 イルミネーション", map: "表参道ヒルズ 東京都渋谷区神宮前4-12-10", img: "https://omotesando.or.jp/wp/wp-content/gallery/illumi2026_type2/2026-024.jpg" }] },
        { time: "17:15", kind: "meal", label: "晚餐",
          title: "青山／表參道晚餐（THE BELCOMO 17:15）",
          text: "THE BELCOMO 17:30–19:45 全滿，改訂有空位的 17:15（或 17:00）場次，店內最多放 2 台推車，逾時 15 分自動取消。餐後步行約 5 分鐘至表參道站，搭半藏門線直達回錦糸町（約 26 分鐘）。",
          tags: ["book"],
          places: [
            { choice: "首選", name: "THE BELCOMO", note: "THE AOYAMA GRAND HOTEL 4F・17:00 / 17:15 有空位（逾時 15 分取消）", map: "THE BELCOMO 東京都港区北青山2-14-4", img: "https://ximg.retty.me/crop/s600x600/-/retty/img_repo/l/01/29140328.jpg",
              links: [{ text: "TableCheck 線上訂位", url: "https://www.tablecheck.com/ja/belcomo" }] },
            { choice: "備選", name: "とんかつ まい泉 青山本店", note: "表參道 Hills 後方步行 3 分・軟嫩腰內豬排、有兒童餐與兒童椅，推車可入", map: "とんかつ まい泉 青山本店 東京都渋谷区神宮前4-8-5", img: "https://mai-sen.com/wp-content/uploads/2026/06/20260903123441-66bb0ea83c57da6482851cbddb309d35.webp" },
            { choice: "備選", name: "やさい家めい Yasaiya Mei", note: "表參道 Hills 3F・時令蔬菜涮涮鍋，免走出室外", map: "やさい家めい 表参道ヒルズ", img: "https://restaurant.img-ikyu.com/rsDatas/rsData104000/r103792/orig/103792ga10000020.jpg?auto=compress%2Cformat&lossless=0&fit=crop&w=1400&h=700" }
          ] }
      ]
    },
    {
      n: 5, code: "DAY 05", en: "Futakotamagawa", photo: "photos/day5.jpg",
      date: "2026-12-22", md: "12/22", wd: "二", color: "golden",
      title: "好餓的毛毛蟲樂園",
      sub: "二子玉川親子慢活日",
      blocks: [
        { time: "08:15", end: "09:00", kind: "coffee", label: "出發＋咖啡",
          title: "直通電車到二子玉川",
          text: "錦糸町站搭半藏門線直通東急田園都市線，免轉車約 45 分鐘直達二子玉川站。出站後先喝咖啡（09:00–20:00）。",
          tags: ["coffee"],
          places: [{ name: "WOODBERRY COFFEE", note: "玉川高島屋 S.C. 南館 1F", map: "WOODBERRY COFFEE 玉川高島屋S.C.店", img: "https://asset.tecture.jp/uploads/upload_image/image/535107/5a9b1083-540c-4d22-9142-2d714884bbc3.jpg?width=1600" }] },
        { time: "10:00", end: "11:15", kind: "sight", label: "繪本樂園",
          title: "PLAY! PARK ERIC CARLE",
          text: "好餓的毛毛蟲主題室內樂園。平日 10:00–20:00。1 日券 2,600 日圓（飲料吧另加 300 日圓），當日可無限次進出。",
          tags: ["book"],
          places: [{ name: "PLAY! PARK ERIC CARLE", note: "二子玉川 Rise Town Front 8F", map: "PLAY! PARK ERIC CARLE 二子玉川", img: "https://image.asoview-media.com/image/production/base/162979/71d5e65c-0a95-4f23-aa63-b05c13bb7279.jpeg",
            links: [
              { text: "電子門票 PDF", url: "https://drive.google.com/file/d/1zy427Bh-HrV-jMOe0M3J1TG8eGs8-F0y/view?usp=sharing" },
              { text: "官方線上購票", url: "https://www.e-tix.jp/playec/" }
            ] }] },
        { time: "11:15", end: "12:45", kind: "meal", label: "午餐",
          title: "100本のスプーン（現場抽號候位）",
          text: "線上預約已滿，但保留大量當日現場席！建議 10:30–11:00 先派 1 位大人去抽號候位。超級親子友善：精緻成人排餐、木質幼兒餐椅、免費現做離乳食。",
          tags: ["book"],
          places: [{ name: "100本のスプーン FUTAKOTAMAGAWA", note: "二子玉川 Rise Terrace Market 2F・10:30–11:00 抽當日現場席", map: "100本のスプーン FUTAKOTAMAGAWA", img: "https://100spoons.com/wp-content/themes/100spoons/img/fk/fh-1.jpg",
            links: [{ text: "TableCheck 頁面", url: "https://www.tablecheck.com/ja/100spoons-futakotamagawa/reserve/message" }] }] },
        { time: "13:00", end: "15:00", kind: "nap", label: "寶寶午睡",
          title: "推車午睡・悠閒逛街",
          text: "寶寶在推車內熟睡，大人在二子玉川 Rise、玉川高島屋 S.C. 或蔦屋家電慢慢逛。",
          tags: ["nap"],
          places: [
            { name: "二子玉川 Rise", map: "二子玉川ライズ", img: "https://www.rise.sc/uploads/images/resized/0x750/rise/000008/000008/33869766.jpg" },
            { name: "蔦屋家電", map: "二子玉川 蔦屋家電", img: "https://store.tsite.jp/static_contents/site/portal-ec/img/key/futakotamagawa.jpg" }
          ] },
        { time: "15:00", end: "17:30", kind: "coffee", label: "玩具＋咖啡",
          title: "蔦屋家電 2F 繪本玩具 ＋ OGAWA COFFEE",
          text: "先逛二子玉川 蔦屋家電 2F（繪本＆BorneLund 知育玩具區），接著搭田園都市線 2 站（約 4 分鐘）到櫻新町站步行約 3 分鐘，至「OGAWA COFFEE LABORATORY 桜新町」喝現選單品手沖咖啡（Micro Roastery 旗艦店，空間寬敞好推車）。",
          tags: ["coffee"],
          places: [
            { name: "二子玉川 蔦屋家電 2F（繪本＆玩具區）", note: "10:00–20:00・BorneLund 知育玩具", map: "二子玉川 蔦屋家電", img: "https://store.tsite.jp/static_contents/site/portal-ec/img/key/futakotamagawa.jpg" },
            { name: "OGAWA COFFEE LABORATORY 桜新町", note: "櫻新町站徒歩 3 分・08:00–21:30", map: "OGAWA COFFEE LABORATORY 桜新町 東京都世田谷区新町3-23-8", img: "https://www.ozmall.co.jp/restaurant/images/11598/r_1.jpg" }
          ] },
        { time: "18:00", kind: "meal", label: "晚餐",
          title: "Yakitori Next Circle（首選）／喫茶ニット・しらつゆ（備選）",
          text: "從櫻新町搭田園都市線直通半藏門線（免轉車約 40 分鐘）回錦糸町吃晚餐！首選「Yakitori Next Circle」線上選 5 名滿席，但 4 名／6 名 18:00 皆有空位，建議電洽 03-3631-3880 確認 4 大 1 小（取消罰金為前日 ¥2,000／當日 ¥4,000 每人）；備選有免訂位的「喫茶ニット」與「しらつゆ」。",
          places: [
            { choice: "首選", name: "Yakitori Next Circle（ヤキトリネクストサークル）", note: "錦糸町南口・17:00–23:00・全席禁煙・4 大 1 小建議電洽 03-3631-3880 預約", map: "Yakitori Next Circle 東京都墨田区江東橋2-16-8", img: "https://imgfp.hotp.jp/IMGH/58/73/P046765873/P046765873_480.jpg",
              links: [{ text: "官網 WEB 予約", url: "https://yakitori-nextcircle.com/" }] },
            { choice: "備選", name: "喫茶ニット（Café Knit）", note: "江東橋 4-26-12・11:00–20:00・60 席全席禁煙・拿坡里麵／厚鬆餅", map: "ニット 東京都墨田区江東橋4-26-12", img: "https://tblg.k-img.com/restaurant/images/Rvw/70186/640x640_rect_70186717.jpg" },
            { choice: "備選", name: "洋食 しらつゆ（Shiratsuyu）", note: "錦糸 4-1-7・17:30–22:00（L.O. 21:15）・全席禁煙・漢堡排／蛋包飯", map: "レストラン シラツユ 東京都墨田区錦糸4-1-7", img: "https://ximg.retty.me/crop/s700x700/q80/das/-/retty/img_repo/2l/01/39890815.jpg" }
          ] }
      ]
    },
    {
      n: 6, code: "DAY 06", en: "Kinshi Park & Return", photo: "photos/day6.jpg",
      date: "2026-12-23", md: "12/23", wd: "三", color: "wisteria",
      title: "錦糸公園放電・返台",
      sub: "",
      blocks: [
        { time: "08:00", end: "09:15", kind: "meal", label: "晨間早餐",
          title: "晨間咖啡與周邊麵包店",
          text: "最後一天不趕行程。想喝精品咖啡可 08:00 去濱町「Single O Hamacho」（計程車約 10 分鐘／地鐵約 12 分鐘）；早餐可散步買飯店周邊 3 家週三有營業的麵包店回房享用（註：BLUE BREW COFFEE ROASTER 週三公休）。",
          tags: ["coffee"],
          places: [
            { name: "Single O Hamacho", note: "濱町・08:00 開門・晨間精品咖啡", map: "Single O Hamacho", img: "https://singleo.com.au/cdn/shop/files/Hamacho_Hero_686x.jpg?v=1694064325" },
            { name: "BOUL'ANGE 錦糸町店", note: "北口 Termina 2・08:00–21:00・可頌＆丹麥麵包", map: "BOUL'ANGE 錦糸町店 東京都墨田区錦糸1-2-47", img: "https://static.rtrp.jp/spot/aa18bf6c-0799-4756-b58c-8be91b5eec7d/images/ed92935a-dd3e-4787-aca6-724d180e1a26_m.jpg" },
            { name: "ベーカリー花火（Bakery Hanabi）", note: "亀沢 4-8-5・週三 09:00–17:00・金賞咖哩麵包", map: "ベーカリー花火 東京都墨田区亀沢4-8-5", img: "https://bakeryhanabi.com/img/pic_slide02.jpg" },
            { name: "ひよしや 街角のパン屋さん", note: "江東橋 5-5-15・07:00–19:00・在地老麵包店", map: "ひよしや 街角のパン屋さん 東京都墨田区江東橋5-5-15", img: "https://thecitybakery.jp/wp-content/themes/city-bakery/assets/img/top/top-img-02.jpg" }
          ] },
        { time: "09:15", end: "10:15", kind: "sight", label: "公園放電",
          title: "錦糸公園（或最後採購）",
          text: "飯店步行約 7 分鐘。讓寶寶在平坦草坪與兒童遊具區放電，長輩可在樹蔭長椅休息；若想補齊伴手禮，也可到車站旁 Arcakit 或錦糸町周邊採購。",
          places: [{ name: "錦糸公園", map: "錦糸公園", img: "https://visit-sumida.jp/cms/wp-content/uploads/2021/12/02_04_kinshi-750x501-2.jpg" }] },
        { time: "10:15", end: "11:00", kind: "hotel", label: "整理退房",
          title: "MIMARU 整理行李・辦理退房",
          text: "MIMARU 東京錦糸町標準退房時間為 11:00。預留 45 分鐘不慌不忙收好戰利品、檢查護照與隨身物品，11:00 退房後直接拉行李出發去機場，不必寄放再折返。",
          places: [{ name: "MIMARU 東京 錦糸町", map: "MIMARU 東京 錦糸町", img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80" }] },
        { time: "11:10", end: "12:35", kind: "transit", label: "前往機場",
          title: "直達成田 T2（11:24 JR 快速／10:50 巴士）",
          text: "• JR 總武線快速直達（最順不趕）：11:24 錦糸町發車 → 約 12:33 直抵成田 T2（南口有電梯直達月台，免轉車）。\n• スカイツリーシャトル巴士：若想更早到機場，可 10:30 退房搭 10:50 錦糸町南口發車 → 11:53 抵成田 T2（¥2,000）。\n• 利木津巴士備選：12:05 由北口「東武ホテルレバント東京」發車 → 13:55 抵成田 T2（¥3,100，免扛行李，選這班建議 11:00 先在飯店旁買輕食／便當上車吃）。",
          tags: ["elevator"],
          places: [{ name: "成田空港 第2ターミナル", map: "成田空港 第2ターミナル", img: "https://narita.imagewave.pictures/DNZHjeZjZYdJQ71Q5yDg7Q/qrfbHvbAYMuG2ZGjQkqR5U/width=3840",
            links: [{ text: "利木津巴士訂位", url: "https://www.limousinebus.co.jp/en/line/detail/Narita-KinshichoToyochoAsakusa/" }] }] },
        { time: "12:35", kind: "flight", label: "機場午餐・返台",
          title: "成田 T2 4F 悠閒午餐 → 星宇 JX803（15:40 起飛）",
          text: "12:33 抵達後先辦理登機托運行李，兩手空空上 4F 餐廳街（安檢前）輕鬆吃午餐！推薦全席禁煙、長輩與寶寶都好入口的餐廳：\n• 信州そば処 そじ坊（07:00–21:00・蕎麥麵＆親子丼，可看飛機）\n• ラ・トック La Toque（07:30–21:00・蛋包飯／咖哩／漢堡排，Google 4.4★）\n• むぎとオリーブ（08:00–20:00・清爽蛤蜊雞湯拉麵）\n• 謝朋殿（08:30–21:00・中華合菜，多人好點餐）\n吃飽後約 14:15 過安檢逛免稅店，15:40 起飛 → 18:45 抵桃園 T1。",
          tags: ["warm"],
          places: [
            { choice: "推薦", name: "信州そば処 そじ坊（成田 T2 4F）", note: "T2 本館 4F・07:00–21:00・蕎麥麵／親子丼・可看飛機", map: "信州そば処 そじ坊 成田空港第2ターミナル", img: "https://narita.imagewave.pictures/DNZHjeZjZYdJQ71Q5yDg7Q/dd2c68c6-f6ea-4124-c1ce-56793090c100/width=3840" },
            { choice: "推薦", name: "ラ・トック La Toque（成田 T2 4F）", note: "T2 本館 4F・07:30–21:00・洋食／蛋包飯／漢堡排・4.4★", map: "ラ・トック 成田空港第2ターミナル", img: "https://narita.imagewave.pictures/DNZHjeZjZYdJQ71Q5yDg7Q/4040b560-ccc9-4efd-ff45-71f99e678200/width=3840" }
          ] }
      ]
    }
  ],

  bookings: [
    { date: "12/18（五）＆ 12/23（三）", text: "成田 ⇄ 錦糸町機場巴士預約（Skytree Shuttle / 利木津巴士）", links: [
      { text: "Skytree Shuttle 預約", url: "https://www.japanbusonline.com/en/CourseSearch/11200540001" },
      { text: "利木津巴士時刻／訂位", url: "https://www.limousinebus.co.jp/en/line/detail/Narita-KinshichoToyochoAsakusa/" }] },
    { date: "12/18（五）18:00", text: "晚餐備選：窯MARU 亀戸（首選 MUJI 免預約）", links: [{ text: "HotPepper 預約", url: "https://www.hotpepper.jp/strJ003763500/" }] },
    { date: "12/20（日）17:30", text: "麻布台之丘晚餐：AZABUDAI HILLS CAFE（首選，5 位現場或電洽 03-6277-6623）", links: [
      { text: "TableCheck（4位以下）", url: "https://www.tablecheck.com/ja/azabudai-hills-cafe/reserve/message" }] },
    { date: "12/21（一）10:00", text: "四谷「東京玩具美術館」平日場次門票（已購票）", links: [
      { text: "電子門票 PDF", url: "https://drive.google.com/file/d/1g1FikRQS022Oz5JCJAjVAk-edXKbn0-T/view?usp=sharing" }
    ] },
    { date: "12/22（二）10:00", text: "PLAY! PARK ERIC CARLE 1 日券（已購票）", links: [
      { text: "電子門票 PDF", url: "https://drive.google.com/file/d/1zy427Bh-HrV-jMOe0M3J1TG8eGs8-F0y/view?usp=sharing" },
      { text: "官方線上購票", url: "https://www.e-tix.jp/playec/" }
    ] },
    { date: "12/22（二）11:00", text: "100本のスプーン 午餐", links: [{ text: "TableCheck 預約", url: "https://www.tablecheck.com/ja/100spoons-futakotamagawa/reserve/message" }] }
  ],
  confirm: [
    "MIMARU 12/18–12/23（5 晚）家庭房型；可備註需要嬰兒床／床圍與兒童餐具",
    "12/18 清晨 04:50–05:00 機場接送（7 人座含安全座椅）",
    "成田 ⇄ 錦糸町交通：預約「スカイツリーシャトル」／利木津機場巴士座位（或備妥 IC 卡搭 JR 總武線快速）"
  ],
  packing: [
    "12/23 晚上回到台灣適逢冷氣團與強風：大人和寶寶的防風羽絨外套、針織帽、圍巾不要託運，隨身帶上飛機",
    "可帶少量寶寶慣用餐具、洗碗精分裝瓶、推車防風雨罩與保暖腳套"
  ],

  medical: {
    clinics: [
      { tag: "小兒科首選", name: "CAPS Clinic 錦糸町", jp: "キャップスクリニック錦糸町", where: "錦糸町 PARCO 7F（飯店步行 3 分鐘）", hours: "全年無休 09:00–13:00、15:00–21:00", tel: "03-6659-3866", map: "キャップスクリニック錦糸町", note: "夜間與週末都有看診，小兒科專業" },
      { tag: "多科診所", name: "Doctor Land 錦糸町", jp: "ドクターランド錦糸町", where: "錦糸町 Olinas Mall 4F", hours: "每日 09:00–13:00、14:00–18:00", tel: "03-5809-7389", map: "ドクターランド錦糸町", note: "小兒科、內科、耳鼻喉科、皮膚科，大人長輩也適用" }
    ],
    hospitals: [
      { tag: "24 小時急診", name: "東京都立墨東病院", where: "墨田區江東橋 4-23-15（錦糸町南口步行約 7 分鐘）", tel: "03-3633-6151", map: "東京都立墨東病院", note: "區域核心急救醫院。沒有診所介紹信初診需另付「選定療養費」約 7,000–11,000 日圓以上，輕症請先去診所" },
      { tag: "英語友善", name: "聖路加國際醫院", jp: "St. Luke's International Hospital", where: "中央區明石町 9-1", tel: "03-3541-5151", map: "聖路加国際病院", note: "國際化大型醫療中心，英語應診完善" }
    ],
    hotlines: [
      { name: "救護車／火警", tel: "119", note: "緊急狀況直撥", big: true },
      { name: "小兒夜間急救諮詢", tel: "#8000", alt: "03-5285-8898", note: "兒科護理師與醫師提供夜間諮詢" },
      { name: "24 小時急救諮詢", tel: "#7119", alt: "03-3212-2323", note: "判斷是否需要叫救護車" },
      { name: "ひまわり 外語醫療諮詢", tel: "03-5285-8181", note: "每日 09:00–20:00，有中文、英文" }
    ],
    bring: [
      "護照正本、足夠日圓現金與信用卡",
      "寶寶目前體重（開藥劑量必備）",
      "看完診向櫃檯索取「診断書」與「領収書・診療明細書」，回台申請健保核退與旅平險理賠",
      "處方箋（処方箋）需在 4 天內到附近藥局領藥"
    ],
    phrases: [
      { zh: "我是初診，請問可以看診嗎？", jp: "初診ですが、診察をお願いできますか？" },
      { zh: "我不太會說日文，可以用英文或中文嗎？", jp: "日本語があまり話せません。英語や中国語の対応は可能ですか？" },
      { zh: "發燒", jp: "熱があります" },
      { zh: "咳嗽", jp: "咳が出ます" },
      { zh: "嘔吐", jp: "吐きました" },
      { zh: "過敏／起疹子", jp: "アレルギー反応・発疹が出ました" },
      { zh: "為了申請旅遊保險理賠，請開立診斷書與附明細的收據", jp: "海外旅行保険請求のため、診断書と明細付き領収書をいただけますか？" }
    ]
  }
};
