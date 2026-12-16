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
    map: "MIMARU東京 錦糸町",
    stay: "12/18 入住 – 12/23 退房（連續 5 晚）",
    notes: [
      "JR 錦糸町站南口步行約 3–4 分鐘（南口有電梯）",
      "公寓式客房：獨立客餐廳、餐桌、微波爐與廚房，方便準備副食品",
      "成田機場 ⇄ 錦糸町：JR 總武線快速直達免轉乘，約 65–75 分鐘",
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
      n: 1, date: "2026-12-18", md: "12/18", wd: "五", color: "vermilion",
      title: "抵達東京・錦糸町安頓",
      sub: "龜戶採買",
      blocks: [
        { time: "08:25", end: "12:35", kind: "flight", label: "飛往東京",
          title: "星宇 JX800 → 成田 T2",
          text: "抵達後在成田機場搭 JR 總武線快速，直達錦糸町站（免轉乘，寶寶可在車上補眠，長輩不用搬行李轉車）。南口搭電梯出站，步行 3–4 分鐘到飯店辦入住或寄放行李。",
          tags: ["elevator"],
          places: [{ name: "MIMARU 東京 錦糸町", map: "MIMARU東京 錦糸町" }] },
        { time: "13:30", end: "17:30", kind: "coffee", label: "下午",
          title: "咖啡＋採買寶寶用品",
          text: "先喝杯經典手沖，再補齊寶寶常備用品；或搭 JR 1 站（約 2 分鐘）到龜戶買日系童裝與防寒衣物。",
          tags: ["coffee"],
          places: [
            { name: "すみだ珈琲 Sumida Coffee", note: "經典精品手沖", map: "すみだ珈琲 錦糸町" },
            { name: "Akachan Honpo 阿卡將本鋪", note: "錦糸町 Arcakit 5F・寶寶用品", map: "アカチャンホンポ 錦糸町アルカキット店" },
            { name: "BREEZE（KAMEIDO CLOCK 4F）", note: "龜戶・日系童裝與防寒衣物", map: "BREEZE カメイドクロック" }
          ] },
        { time: "18:00", kind: "meal", label: "晚餐",
          title: "錦糸町 PARCO 輕鬆吃",
          text: "餐後到 PARCO B1F 西友超市買水果、牛奶與副食品。",
          places: [
            { choice: "首選", name: "Café&Meal MUJI 錦糸町PARCO店", note: "PARCO 4F・少油少鹽當季日式配菜，旁有免費木育兒童遊戲區。10:30–21:00，免預約", map: "Café&Meal MUJI 錦糸町PARCO",
              links: [{ text: "官方門市資訊", url: "https://www.muji.com/jp/ja/shop/detail/045691" }] },
            { choice: "備選", name: "窯MARU 亀戸 カメイドクロック店", note: "龜戶 CLOCK 內・現烤窯烤披薩與義式料理", map: "窯MARU 亀戸 カメイドクロック店",
              links: [{ text: "HotPepper 線上預約", url: "https://www.hotpepper.jp/strJ003763500/" }] }
          ] }
      ]
    },
    {
      n: 2, date: "2026-12-19", md: "12/19", wd: "六", color: "indigo",
      title: "晴空塔全日",
      sub: "免移動・推車午睡",
      blocks: [
        { time: "08:00", end: "12:00", kind: "coffee", label: "早午餐＋水族館",
          title: "清澄白河早午餐 → 墨田水族館",
          text: "從錦糸町搭半藏門線 2 站到清澄白河，享用澳式早午餐與手沖。接著到晴空塔城 5–6F 墨田水族館，全館平緩無障礙坡道，近距離看企鵝與水母，推車非常順暢。",
          tags: ["coffee", "elevator"],
          places: [
            { name: "iki ESPRESSO", note: "清澄白河・澳式早午餐", map: "iki ESPRESSO 清澄白河" },
            { name: "すみだ水族館 墨田水族館", note: "東京晴空塔城 5–6F", map: "すみだ水族館" }
          ] },
        { time: "12:00", kind: "meal", label: "午餐",
          title: "炭烤鰻魚三吃",
          text: "道地名古屋鰻魚飯，長輩與幼兒都適合。",
          places: [{ name: "ひつまぶし名古屋備長", note: "晴空街道 Solamachi 6F", map: "ひつまぶし名古屋備長 東京ソラマチ店" }] },
        { time: "13:00", end: "15:00", kind: "nap", label: "寶寶午睡",
          title: "推車午睡・商場漫步",
          text: "寶寶在 Solamachi 內推車午睡，大人分組逛街或喝咖啡。也可以步行約 15 分鐘回飯店休息，或順逛 5F 全新親子空間。",
          tags: ["nap", "coffee"],
          places: [
            { name: "UNLIMITED COFFEE BAR", note: "晴空塔旁・產區手沖", map: "UNLIMITED COFFEE BAR 押上" },
            { name: "ちきゅうのにわ／ソラフルパーク", note: "Solamachi 5F 親子空間", map: "ソラフルパーク 東京ソラマチ" }
          ] },
        { time: "16:00", kind: "sight", label: "聖誕點燈",
          title: "晴空塔 Dream Christmas",
          text: "欣賞晴空塔聖誕限定燈飾與光影秀。",
          tags: ["xmas"],
          places: [{ name: "東京スカイツリー 東京晴空塔", map: "東京スカイツリー" }] },
        { time: "18:00", kind: "meal", label: "晚餐",
          title: "晴空街道晚餐",
          text: "三選一。餐後搭半藏門線直達回錦糸町。",
          places: [
            { name: "Ginza Grill Cardinal", note: "Solamachi 7F・洋食", map: "銀座グリルカーディナル 東京ソラマチ" },
            { name: "6–7F 精緻和食", note: "Solamachi 美食樓層", map: "東京ソラマチ レストラン" },
            { name: "Series the Sky", note: "31F 高空景觀中餐廳", map: "Series the Sky 東京ソラマチ 31F" }
          ] }
      ]
    },
    {
      n: 3, date: "2026-12-20", md: "12/20", wd: "日", color: "matcha",
      title: "鬼子母神堂還願",
      sub: "手創市集・麻布台之丘聖誕老人",
      blocks: [
        { time: "09:00", kind: "coffee", label: "咖啡",
          title: "池袋 COFFEE VALLEY",
          text: "週日 09:00 開門。必點三味咖啡組合或單品手沖。",
          tags: ["coffee"],
          places: [{ name: "COFFEE VALLEY", note: "池袋南口", map: "COFFEE VALLEY 池袋" }] },
        { time: "10:00", end: "11:30", kind: "sight", label: "還願＋市集",
          title: "雜司谷鬼子母神堂・手創市集",
          text: "祈福還願：授與所 09:00–16:00 可歸還舊御守、祈求平安。同時逛手創市集（10:00–16:00，鬼子母神堂與大鳥神社境內，手作職人市集，雨天中止）。",
          places: [
            { name: "雑司ヶ谷 鬼子母神堂", map: "雑司ヶ谷鬼子母神堂" },
            { name: "雑司ヶ谷 手創り市", note: "雨天中止", map: "雑司ヶ谷 手創り市 鬼子母神" }
          ] },
        { time: "11:30", end: "12:45", kind: "meal", label: "午餐",
          title: "EAT GOOD PLACE",
          text: "11:00 起供應正餐。130 席寬敞挑高，推車友善，食材天然少負擔。",
          tags: ["elevator"],
          places: [{ name: "EAT GOOD PLACE", note: "豐島區 IKE・SUNPARK 內", map: "EAT GOOD PLACE IKE・SUNPARK" }] },
        { time: "13:00", end: "15:00", kind: "nap", label: "移動＋午睡",
          title: "地鐵移動・推車午睡",
          text: "東池袋站搭有樂町線 → 永田町站轉南北線 → 六本木一丁目站。無障礙地下連通道直通麻布台之丘，寶寶在推車內午睡。",
          tags: ["nap", "elevator"],
          places: [{ name: "六本木一丁目駅", map: "六本木一丁目駅" }] },
        { time: "15:00", end: "18:00", kind: "sight", label: "聖誕市集",
          title: "麻布台之丘聖誕市集",
          text: "中央廣場的 Cartier 聖誕樹與聖誕市集，並參加 12/20（日）限定的聖誕老人見面會。",
          tags: ["xmas"],
          places: [{ name: "麻布台ヒルズ Azabudai Hills", note: "中央廣場", map: "麻布台ヒルズ 中央広場" }] },
        { time: "18:00", kind: "meal", label: "晚餐",
          title: "麻布台之丘晚餐",
          text: "務必提前預約 5 位（幼兒也算 1 位）。餐後搭地鐵回錦糸町。",
          tags: ["book"],
          places: [
            { choice: "首選", name: "AZABUDAI HILLS CAFE", note: "森 JP Tower B1F・通道寬敞，推車可直接入座", map: "AZABUDAI HILLS CAFE",
              links: [{ text: "OZmall 線上訂位", url: "https://www.ozmall.co.jp/restaurant/10481/" }] },
            { name: "Balcony by 6th", note: "3F・招牌鬆餅與義式排餐", map: "Balcony by 6th 麻布台ヒルズ" },
            { choice: "包廂", name: "Hills House Dining 33", note: "33F・三國清三法式料理私人包廂", map: "Hills House Dining 33 麻布台ヒルズ",
              links: [{ text: "TableCheck 線上預約", url: "https://www.tablecheck.com/en/shops/dining33-azabudai-hills/reserve" }] }
          ] }
      ]
    },
    {
      n: 4, date: "2026-12-21", md: "12/21", wd: "一", color: "persimmon",
      title: "東京玩具美術館",
      sub: "神保町咖啡・表參道南青山",
      blocks: [
        { time: "07:30", kind: "coffee", label: "咖啡",
          title: "神保町 GLITCH COFFEE",
          text: "清晨品嚐極致淺焙產區手沖，之後搭地鐵前往四谷。",
          tags: ["coffee"],
          places: [{ name: "GLITCH COFFEE & ROASTERS", note: "神保町", map: "GLITCH COFFEE & ROASTERS 神保町" }] },
        { time: "10:00", end: "12:00", kind: "sight", label: "玩具美術館",
          title: "東京玩具美術館",
          text: "預約平日場次。舊校舍改建的溫潤木育遊戲空間，避開週末人潮。1 樓設有推車停放處與電梯。",
          tags: ["book", "elevator"],
          places: [{ name: "東京おもちゃ美術館", note: "四谷", map: "東京おもちゃ美術館" }] },
        { time: "12:15", kind: "meal", label: "午餐",
          title: "表參道健康午餐",
          text: "搭地鐵前往表參道。",
          places: [
            { choice: "首選", name: "Brown Rice Tokyo Omotesando", note: "有機和食", map: "Brown Rice Tokyo Omotesando" },
            { choice: "備選", name: "やさい家めい Yasaiya Mei", note: "表參道 Hills 3F・時令蔬菜涮涮鍋", map: "やさい家めい 表参道ヒルズ" }
          ] },
        { time: "13:00", end: "15:00", kind: "nap", label: "寶寶午睡",
          title: "南青山巷弄推車午睡",
          text: "寶寶在推車內沿南青山安靜巷弄午睡。大人分組喝咖啡，順逛 10mois AOYAMA 嬰童用品與 GYRE 選品店。",
          tags: ["nap", "coffee"],
          places: [
            { name: "Spiral Café", map: "スパイラルカフェ 青山" },
            { name: "iff coffee roastery aoyama", note: "1 樓・推車友善", map: "iff coffee roastery aoyama",
              links: [{ text: "官方 IG", url: "https://www.instagram.com/iff.coffee/" }] },
            { name: "CHOP COFFEE", map: "CHOP COFFEE 表参道",
              links: [{ text: "官方網站", url: "http://www.chopcoffee.com/" }] },
            { name: "10mois AOYAMA", note: "嬰童用品", map: "10mois AOYAMA" },
            { name: "GYRE", note: "選品店", map: "GYRE 表参道" }
          ] },
        { time: "16:30", kind: "sight", label: "聖誕點燈",
          title: "表參道燈飾漫步",
          text: "欣賞 Dior 聖誕限定點燈與櫸木林蔭大道夜景。",
          tags: ["xmas"],
          places: [{ name: "表参道 イルミネーション", map: "表参道 けやき並木" }] },
        { time: "18:00", kind: "meal", label: "晚餐",
          title: "北青山綠意晚餐",
          text: "餐後搭半藏門線直達回錦糸町。",
          places: [
            { choice: "首選", name: "Racines Aoyama", note: "北青山・地中海時蔬料理", map: "Racines Aoyama" },
            { choice: "備選", name: "やさい家めい Yasaiya Mei", note: "表參道 Hills", map: "やさい家めい 表参道ヒルズ" }
          ] }
      ]
    },
    {
      n: 5, date: "2026-12-22", md: "12/22", wd: "二", color: "golden",
      title: "好餓的毛毛蟲樂園",
      sub: "二子玉川親子慢活日",
      blocks: [
        { time: "08:15", end: "09:00", kind: "coffee", label: "出發＋咖啡",
          title: "直通電車到二子玉川",
          text: "錦糸町站搭半藏門線直通東急田園都市線，免轉車約 45 分鐘直達二子玉川站。出站後先喝咖啡（09:00–20:00）。",
          tags: ["coffee"],
          places: [{ name: "WOODBERRY COFFEE", note: "玉川高島屋 S.C. 南館 1F", map: "WOODBERRY COFFEE 玉川高島屋" }] },
        { time: "10:00", end: "11:15", kind: "sight", label: "繪本樂園",
          title: "PLAY! PARK ERIC CARLE",
          text: "好餓的毛毛蟲主題室內樂園。平日 10:00–20:00。1 日券 2,600 日圓（飲料吧另加 300 日圓），當日可無限次進出。",
          tags: ["book"],
          places: [{ name: "PLAY! PARK ERIC CARLE", note: "二子玉川 Rise Town Front 8F", map: "PLAY! PARK ERIC CARLE 二子玉川",
            links: [{ text: "官方線上購票", url: "https://www.e-tix.jp/playec/" }] }] },
        { time: "11:15", end: "12:45", kind: "meal", label: "午餐",
          title: "100本のスプーン",
          text: "超級親子友善：精緻成人排餐、木質幼兒餐椅、免費現做離乳食。建議預約 11:00 場次。",
          tags: ["book"],
          places: [{ name: "100本のスプーン FUTAKOTAMAGAWA", note: "二子玉川 Rise Terrace Market 2F", map: "100本のスプーン 二子玉川",
            links: [{ text: "TableCheck 線上預約", url: "https://www.tablecheck.com/ja/100spoons-futakotamagawa/reserve/message" }] }] },
        { time: "13:00", end: "15:00", kind: "nap", label: "寶寶午睡",
          title: "推車午睡・悠閒逛街",
          text: "寶寶在推車內熟睡，大人在二子玉川 Rise、玉川高島屋 S.C. 或蔦屋家電慢慢逛。",
          tags: ["nap"],
          places: [
            { name: "二子玉川 Rise", map: "二子玉川ライズ" },
            { name: "蔦屋家電", map: "二子玉川 蔦屋家電" }
          ] },
        { time: "15:00", end: "17:30", kind: "sight", label: "二度入場",
          title: "樂園再玩一次 或 河岸散步",
          text: "持 1 日券再次進入樂園，或漫步到多摩川平緩河岸綠地曬冬日陽光。",
          places: [{ name: "多摩川 河川敷", note: "二子玉川", map: "二子玉川 多摩川河川敷" }] },
        { time: "18:00", kind: "meal", label: "晚餐",
          title: "二子玉川 或 回錦糸町",
          text: "在二子玉川商場內吃晚餐，或搭半藏門線直通列車回錦糸町，在飯店周邊吃。" }
      ]
    },
    {
      n: 6, date: "2026-12-23", md: "12/23", wd: "三", color: "wisteria",
      title: "錦糸公園放電・返台",
      sub: "",
      blocks: [
        { time: "08:00", end: "09:15", kind: "hotel", label: "早餐＋退房",
          title: "MIMARU 早餐・退房",
          text: "辦理退房，行李寄放櫃檯。想喝咖啡的人可以 07:30 先去濱町 Single O。",
          tags: ["coffee"],
          places: [{ name: "Single O Hamacho", note: "濱町・晨間精品咖啡", map: "Single O Hamacho" }] },
        { time: "09:15", end: "11:00", kind: "sight", label: "公園放電",
          title: "錦糸公園",
          text: "寶寶在平坦大草坪與兒童遊具區盡情放電，長輩可在樹蔭長椅休息。順道到 Arcakit 5F 或龜戶 BREEZE 做最後採購。",
          places: [{ name: "錦糸公園", map: "錦糸公園" }] },
        { time: "11:15", end: "12:00", kind: "meal", label: "早午餐",
          title: "Café&Meal MUJI",
          text: "溫熱清爽的早午餐定食。",
          places: [{ name: "Café&Meal MUJI 錦糸町PARCO店", note: "PARCO 4F", map: "Café&Meal MUJI 錦糸町PARCO" }] },
        { time: "12:15", kind: "flight", label: "前往機場",
          title: "JR 直達成田 → 星宇 JX803",
          text: "回飯店拿行李，錦糸町南口搭電梯進站，搭 12:15 前後的 JR 總武線快速直達成田機場第 2 航廈（約 65–75 分鐘，約 13:25 抵達，寶寶在車上補午睡）。JX803 15:40 起飛 → 18:45 抵達桃園 T1。",
          tags: ["elevator", "warm"],
          places: [{ name: "成田空港 第2ターミナル", map: "成田空港 第2ターミナル" }] }
      ]
    }
  ],

  bookings: [
    { date: "12/18（五）18:00", text: "晚餐備選：窯MARU 亀戸（首選 MUJI 免預約）", links: [{ text: "HotPepper 預約", url: "https://www.hotpepper.jp/strJ003763500/" }] },
    { date: "12/20（日）18:00", text: "麻布台之丘晚餐", links: [
      { text: "AZABUDAI HILLS CAFE", url: "https://www.ozmall.co.jp/restaurant/10481/" },
      { text: "Hills House Dining 33（包廂）", url: "https://www.tablecheck.com/en/shops/dining33-azabudai-hills/reserve" }] },
    { date: "12/21（一）10:00", text: "四谷「東京玩具美術館」平日場次門票" },
    { date: "12/22（二）10:00", text: "PLAY! PARK ERIC CARLE 1 日券", links: [{ text: "官方線上購票", url: "https://www.e-tix.jp/playec/" }] },
    { date: "12/22（二）11:00", text: "100本のスプーン 午餐", links: [{ text: "TableCheck 預約", url: "https://www.tablecheck.com/ja/100spoons-futakotamagawa/reserve/message" }] }
  ],
  confirm: [
    "MIMARU 12/18–12/23（5 晚）家庭房型；可備註需要嬰兒床／床圍與兒童餐具",
    "12/18 清晨 04:50–05:00 機場接送（7 人座含安全座椅）",
    "成田 ⇄ 錦糸町 JR 總武線快速直達班次"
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
