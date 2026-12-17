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
          text: "抵達後可選搭機場巴士或電車直達錦糸町（皆免轉乘，長輩與推車零負擔）：\n• 機場巴士（スカイツリーシャトル）：成田 T2 1F 10 號站牌 13:40 發車 → 14:45 抵錦糸町站（約 65 分鐘，大人 ¥2,000／兒童 ¥1,000，行李與推車放車下行李廂；若班機延誤可改搭 14:30 利木津巴士至東武ホテルレバント東京，或 16:15 下一班）。\n• 電車備選：JR 總武線快速直達錦糸町站（約 65–75 分鐘，¥1,340），南口搭電梯出站，步行 3–4 分鐘到飯店。",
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
      n: 2, code: "DAY 02", en: "Skytree & Aquarium", photo: "photos/day2.jpg",
      date: "2026-12-19", md: "12/19", wd: "六", color: "indigo",
      title: "晴空塔全日",
      sub: "免移動・推車午睡・聖誕點燈",
      blocks: [
        { time: "08:00", end: "12:00", kind: "coffee", label: "早午餐＋水族館",
          title: "清澄白河／押上早午餐 → 墨田水族館",
          text: "從錦糸町搭半藏門線 2 站（約 5 分鐘）到清澄白河享用澳式早午餐與手沖，餐後再搭半藏門線 3 站（約 7 分鐘）至押上站；若想就近或避開人潮，可從飯店步行約 13 分鐘前往 BERTH COFFEE ROASTERY \"Haru\"，再步行約 12 分鐘到晴空塔。接著逛 5–6F 墨田水族館，全館平緩無障礙坡道，推車順暢。",
          tags: ["coffee", "elevator"],
          places: [
            { choice: "首選", name: "iki ESPRESSO", note: "清澄白河・澳式早午餐（週六 08:00 開門）", map: "iki ESPRESSO 清澄白河", img: "https://iki-espresso.com/cdn/shop/files/iki_Espresso_2.jpg?v=1750405368&width=3840" },
            { choice: "備選", name: "BERTH COFFEE ROASTERY \"Haru\"", note: "錦糸町⇄押上之間（墨田区横川2-7-2）・週六 08:00 開門，自家焙煎咖啡與烘焙點心，僅收無現金", map: "BERTH COFFEE ROASTERY \"Haru\" 東京都墨田区横川2-7-2", img: "https://d1ospfmxl6u5t3.cloudfront.net/shop_photo/226/F7oEjNNdTZjlSXXp.jpg" },
            { name: "すみだ水族館 墨田水族館", note: "東京晴空塔城 5–6F", map: "すみだ水族館", img: "https://upload.wikimedia.org/wikipedia/commons/e/e7/Sumida-Aquarium-1.jpg" }
          ] },
        { time: "12:00", kind: "meal", label: "午餐",
          title: "晴空街道手打蕎麥麵／日式定食／高空涮涮鍋",
          text: "看完水族館直接上樓用餐，少負擔、長輩與寶寶都好入口。",
          tags: ["elevator"],
          places: [
            { choice: "首選", name: "酒彩蕎麦 初代 東京ソラマチ店", note: "晴空街道 6F・手打蕎麥麵、烏龍麵與招牌白色咖哩烏龍，溫熱湯麵長輩與寶寶都好入口", map: "酒彩蕎麦 初代 東京ソラマチ店 東京都墨田区押上1-1-2", img: "https://imgfp.hotp.jp/IMGH/88/81/P039688881/P039688881_238.jpg" },
            { choice: "備選", name: "おぼんdeごはん 東京ソラマチ店", note: "晴空街道 6F・手作日式均衡定食（烤魚、肉類、豆腐時蔬與五穀飯），推車友善、方便分食給寶寶", map: "おぼんdeごはん 東京ソラマチ店", img: "https://byo.co.jp/Portals/0/10obondegohan/sliderimg3.jpg" },
            { choice: "景觀備選", name: "熊本あか牛しゃぶしゃぶ甲梅", note: "晴空街道 31F・高樓景觀熊本赤牛涮涮鍋，清湯川燙蔬菜與嫩牛肉，長輩與幼兒皆宜", map: "熊本あか牛しゃぶしゃぶ甲梅 東京ソラマチ店", img: "https://restaurant.img-ikyu.com/rsDatas/rsData145500/r145179/orig/145179ga10000015.jpg?auto=compress%2Cformat&lossless=0&fit=crop&w=1400&h=700" }
          ] },
        { time: "13:00", end: "15:00", kind: "nap", label: "寶寶午睡",
          title: "推車午睡・商場漫步",
          text: "寶寶在 Solamachi 內推車午睡，大人分組逛街或喝咖啡。也可以搭半藏門線 1 站（約 2 分鐘）或步行約 15 分鐘回飯店休息，或順逛 5F 全新親子空間。",
          tags: ["nap", "coffee"],
          places: [
            { name: "UNLIMITED COFFEE BAR", note: "晴空塔旁・產區手沖", map: "UNLIMITED COFFEE BAR 押上", img: "https://san-tatsu.jp/assets/uploads/2021/09/09092810/UNLIMITED-COFFEE-BAR1-750x501.jpg" },
            { name: "ちきゅうのにわ／ソラフルパーク", note: "Solamachi 5F 親子空間", map: "ちきゅうのにわ 東京ソラマチ店", img: "https://prcdn.freetls.fastly.net/release_image/41446/290/41446-290-cdf2aca2e5b41cf2884d84cb843802f3-800x358.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260" }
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
            { name: "焼肉名菜 福寿 アルカキット錦糸町店", note: "近 MIMARU 方案・Arcakit 10F 和牛燒肉｜有包廂、看晴空塔夜景、拌飯與湯麵，商場有電梯與哺乳室", map: "焼肉名菜 福寿 アルカキット錦糸町店 東京都墨田区錦糸2-2-1", img: "https://fukuju-kinshicho.com/wp-content/uploads/2022/02/ogp_kinshicho.jpg" },
            { name: "Somen（双麺 錦糸町本店）", note: "備案・錦糸町北口步行 4 分｜魚介煮干拉麵與沾麵，另有白飯與薯條、全席禁煙有桌席", map: "双麺 錦糸町本店 東京都墨田区錦糸1-4-10", img: "https://ximg.retty.me/crop/s320x320/q80/das/-/retty/img_repo/2l/01/38644270.jpg" }
          ] }
      ]
    },
    {
      n: 3, code: "DAY 03", en: "Zoshigaya & Azabudai", photo: "photos/day3.jpg",
      date: "2026-12-20", md: "12/20", wd: "日", color: "matcha",
      title: "鬼子母神堂還願",
      sub: "手創市集・麻布台之丘聖誕老人",
      blocks: [
        { time: "08:30", kind: "coffee", label: "咖啡",
          title: "私立珈琲小学校 錦糸公園校舎",
          text: "週日 08:00 開門，離飯店步行約 7 分鐘。喝精品咖啡配無添加布丁（店內座位較少，也可外帶至錦糸公園旁長椅享用）。餐後從錦糸町站搭 JR 總武線 → 秋葉原轉山手線至池袋，再轉都電荒川線或副都心線前往鬼子母神堂（車程約 35–40 分鐘）。",
          tags: ["coffee"],
          places: [{ name: "Coffee Elementary School（私立珈琲小学校）", note: "錦糸公園旁・全席禁煙", map: "私立珈琲小学校 錦糸公園校舎 東京都墨田区錦糸4-9-9", img: "https://tblg.k-img.com/restaurant/images/Rvw/312105/640x640_rect_133b4b5e4a97f3000a24f0a01a9db864.jpg" }] },
        { time: "10:00", end: "11:30", kind: "sight", label: "還願＋市集",
          title: "雜司谷鬼子母神堂・手創市集",
          text: "祈福還願：授與所 09:00–16:00 可歸還舊御守、祈求平安。同時逛手創市集（10:00–16:00，鬼子母神堂與大鳥神社境內，手作職人市集，雨天中止）。",
          places: [
            { name: "雑司ヶ谷 鬼子母神堂", map: "雑司ヶ谷鬼子母神堂 東京都豊島区雑司が谷3-15-20", img: "https://online.bunka.go.jp/heritage/43967/_209344/43967_209344962182708427078_900.jpg" },
            { name: "雑司ヶ谷 手創り市", note: "雨天中止", map: "雑司ヶ谷鬼子母神堂 東京都豊島区雑司が谷3-15-20", img: "https://toden-arakawasen.tokyo-np.co.jp/toden-wp/wp-content/uploads/2020/09/vol7_02.jpg" }
          ] },
        { time: "11:30", end: "12:45", kind: "meal", label: "午餐",
          title: "隠れ房 池袋店（備案：杵屋 烏龍麵）",
          text: "從鬼子母神堂步行約 12–15 分鐘（或搭都電荒川線 1 站至東池袋四丁目再步行約 8 分鐘）。11:30 開門，有完全個室包廂與座敷，提供烤魚、豆腐、溫和日式午間套餐；備案可至東池袋站直通的 Sunshine City Alpa 3F 吃手打烏龍麵與兒童餐。",
          tags: ["elevator"],
          places: [
            { name: "隠れ房 池袋店", note: "東池袋 6F・有完全個室包廂（可預約）", map: "隠れ房 池袋店 東京都豊島区東池袋1-41-4", img: "https://imgfp.hotp.jp/IMGH/30/23/P022523023/P022523023_480.jpg" },
            { name: "杵屋 サンシャインシティ アルパ店", note: "備案・Alpa 3F 手打烏龍麵（有兒童餐、商場電梯與哺乳室齊全）", map: "杵屋 サンシャインシティ アルパ 東京都豊島区東池袋3-1-1", img: "https://gourmet-kineya.co.jp/showByFilepath/uploads/brand/images/Frame-85.webp" }
          ] },
        { time: "13:00", end: "15:00", kind: "nap", label: "移動＋午睡",
          title: "地鐵移動・推車午睡",
          text: "東池袋站搭有樂町線 → 永田町站轉南北線 → 六本木一丁目站（車程約 25 分鐘）。無障礙地下連通道直通麻布台之丘，寶寶在推車內午睡。",
          tags: ["nap", "elevator"],
          places: [{ name: "六本木一丁目駅", map: "六本木一丁目駅", img: "https://upload.wikimedia.org/wikipedia/commons/e/ee/Roppongi_1chome-Station-2005-10-24_2.jpg" }] },
        { time: "15:00", end: "18:00", kind: "sight", label: "聖誕市集",
          title: "麻布台之丘聖誕市集",
          text: "中央廣場的 Cartier 聖誕樹與聖誕市集，並參加 12/20（日）限定的聖誕老人見面會。",
          tags: ["xmas"],
          places: [{ name: "麻布台ヒルズ Azabudai Hills", note: "中央廣場", map: "麻布台ヒルズ 東京都港区麻布台1-3-1", img: "https://www.azabudai-hills.com/sp/christmashills/assets/images/top/kv.jpg?0929" }] },
        { time: "18:00", kind: "meal", label: "晚餐",
          title: "麻布台之丘晚餐",
          text: "務必提前預約 5 位（幼兒也算 1 位）。餐後從六本木一丁目站搭南北線 → 永田町站轉半藏門線回錦糸町（車程約 28–32 分鐘）。",
          tags: ["book"],
          places: [
            { choice: "首選", name: "Balcony by 6th", note: "3F・招牌鬆餅與義式排餐（建議事先訂位）", map: "Balcony by 6th 東京都港区麻布台1-3-1", img: "https://balconyby6th.com/wp-content/themes/balconyby6th2023/img/02_balcony/01_balcony_top_sp.jpg" },
            { choice: "備選", name: "AZABUDAI HILLS CAFE", note: "森 JP Tower B1F・通道寬敞，推車可直接入座", map: "AZABUDAI HILLS CAFE 東京都港区麻布台1-3-1", img: "https://transithospitalitymanagement.com/en/_wp/wp-content/uploads/2024/10/01-%EF%BC%8ARe_DSC_7106-1.jpg",
              links: [{ text: "OZmall 線上訂位", url: "https://www.ozmall.co.jp/restaurant/10481/" }] }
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
          places: [{ name: "東京おもちゃ美術館", note: "四谷", map: "東京おもちゃ美術館", img: "https://art-play.or.jp/area/asset/images/tokyo/img-05.jpg" }] },
        { time: "12:15", kind: "meal", label: "午餐",
          title: "表參道健康午餐",
          text: "從四谷三丁目站搭丸之內線 → 赤坂見附站轉銀座線至表參道站（車程約 15–18 分鐘）。",
          places: [
            { choice: "首選", name: "Brown Rice Tokyo Omotesando", note: "有機和食", map: "Brown Rice Tokyo Omotesando", img: "https://brownrice.jp/wp-content/uploads/2025/08/SP_Top02.jpeg" },
            { choice: "備選", name: "やさい家めい Yasaiya Mei", note: "表參道 Hills 3F・時令蔬菜涮涮鍋", map: "やさい家めい 表参道ヒルズ", img: "https://restaurant.img-ikyu.com/rsDatas/rsData104000/r103792/orig/103792ga10000020.jpg?auto=compress%2Cformat&lossless=0&fit=crop&w=1400&h=700" }
          ] },
        { time: "13:00", end: "15:00", kind: "nap", label: "寶寶午睡",
          title: "南青山巷弄推車午睡",
          text: "寶寶在推車內沿南青山安靜巷弄午睡。大人分組喝咖啡，順逛 10mois AOYAMA 嬰童用品與 GYRE 選品店。",
          tags: ["nap", "coffee"],
          places: [
            { name: "Spiral Café", map: "スパイラルカフェ 青山", img: "https://www.ozmall.co.jp/restaurant/images/3438/r_1.jpg" },
            { name: "iff coffee roastery aoyama", note: "1 樓・推車友善", map: "iff coffee roastery aoyama 東京都港区南青山4-5-8", img: "https://iffcoffee.com/cdn/shop/files/IMG_4438.jpg",
              links: [{ text: "官方 IG", url: "https://www.instagram.com/iff.coffee/" }] },
            { name: "CHOP COFFEE", map: "CHOP COFFEE OMOTESANDO 東京都渋谷区神宮前5-44-12", img: "https://static.wixstatic.com/media/0cae40_6187fcb46a364a8585b5542cedaa89ee~mv2.jpg/v1/fill/w_320,h_480,q_90,enc_avif,quality_auto/0cae40_6187fcb46a364a8585b5542cedaa89ee~mv2.jpg",
              links: [{ text: "官方網站", url: "http://www.chopcoffee.com/" }] },
            { name: "10mois AOYAMA", note: "嬰童用品", map: "10mois AOYAMA Flagship 東京都港区南青山5-7-23", img: "https://www.onocom.co.jp/wp-content/uploads/2023/01/471-027-1600x1060.jpg" },
            { name: "GYRE", note: "選品店", map: "GYRE 東京都渋谷区神宮前5-10-1", img: "https://gyre-omotesando.com/Rqnsv5S3jk/wp-content/uploads/2019/11/top_food_sp.jpg" }
          ] },
        { time: "16:30", kind: "sight", label: "聖誕點燈",
          title: "表參道燈飾漫步",
          text: "欣賞 Dior 聖誕限定點燈與櫸木林蔭大道夜景。",
          tags: ["xmas"],
          places: [{ name: "表参道 イルミネーション", map: "表参道ヒルズ 東京都渋谷区神宮前4-12-10", img: "https://omotesando.or.jp/wp/wp-content/gallery/illumi2026_type2/2026-024.jpg" }] },
        { time: "18:00", kind: "meal", label: "晚餐",
          title: "北青山綠意晚餐",
          text: "餐後從表參道站搭半藏門線免轉車直達回錦糸町（車程約 26 分鐘）。",
          places: [
            { choice: "首選", name: "Racines Aoyama", note: "北青山・地中海時蔬料理", map: "Racines Aoyama", img: "https://cdn2.tablecheck.com/menu_items/69ef1f0f15246199c9c9cba4/images/xl/36c807c9.jpg?1792736334" },
            { choice: "備選", name: "やさい家めい Yasaiya Mei", note: "表參道 Hills", map: "やさい家めい 表参道ヒルズ", img: "https://restaurant.img-ikyu.com/rsDatas/rsData104000/r103792/orig/103792ga10000020.jpg?auto=compress%2Cformat&lossless=0&fit=crop&w=1400&h=700" }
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
            links: [{ text: "官方線上購票", url: "https://www.e-tix.jp/playec/" }] }] },
        { time: "11:15", end: "12:45", kind: "meal", label: "午餐",
          title: "100本のスプーン",
          text: "超級親子友善：精緻成人排餐、木質幼兒餐椅、免費現做離乳食。建議預約 11:00 場次。",
          tags: ["book"],
          places: [{ name: "100本のスプーン FUTAKOTAMAGAWA", note: "二子玉川 Rise Terrace Market 2F", map: "100本のスプーン FUTAKOTAMAGAWA", img: "https://100spoons.com/wp-content/themes/100spoons/img/fk/fh-1.jpg",
            links: [{ text: "TableCheck 線上預約", url: "https://www.tablecheck.com/ja/100spoons-futakotamagawa/reserve/message" }] }] },
        { time: "13:00", end: "15:00", kind: "nap", label: "寶寶午睡",
          title: "推車午睡・悠閒逛街",
          text: "寶寶在推車內熟睡，大人在二子玉川 Rise、玉川高島屋 S.C. 或蔦屋家電慢慢逛。",
          tags: ["nap"],
          places: [
            { name: "二子玉川 Rise", map: "二子玉川ライズ", img: "https://www.rise.sc/uploads/images/resized/0x750/rise/000008/000008/33869766.jpg" },
            { name: "蔦屋家電", map: "二子玉川 蔦屋家電", img: "https://store.tsite.jp/static_contents/site/portal-ec/img/key/futakotamagawa.jpg" }
          ] },
        { time: "15:00", end: "17:30", kind: "sight", label: "二度入場",
          title: "樂園再玩一次 或 河岸散步",
          text: "持 1 日券再次進入樂園，或漫步到多摩川平緩河岸綠地曬冬日陽光。",
          places: [{ name: "多摩川 河川敷", note: "二子玉川", map: "二子玉川公園 東京都世田谷区玉川1-16-1", img: "https://tokyo.coolspot.jp/wp-content/uploads/2020/09/%E5%A4%9A%E6%91%A9%E5%B7%9D%E6%B2%B3%E5%B7%9D%E6%95%B7%E6%9C%A8%E9%99%B0.jpg" }] },
        { time: "18:00", kind: "meal", label: "晚餐",
          title: "二子玉川 或 回錦糸町",
          text: "在二子玉川商場內吃晚餐，或搭半藏門線直通列車免轉車回錦糸町（車程約 45 分鐘），在飯店周邊吃。" }
      ]
    },
    {
      n: 6, code: "DAY 06", en: "Kinshi Park & Return", photo: "photos/day6.jpg",
      date: "2026-12-23", md: "12/23", wd: "三", color: "wisteria",
      title: "錦糸公園放電・返台",
      sub: "",
      blocks: [
        { time: "08:00", end: "09:15", kind: "hotel", label: "早餐＋退房",
          title: "MIMARU 早餐・退房",
          text: "辦理退房，行李寄放櫃檯。想喝咖啡的人可以 07:30 先去濱町 Single O（計程車約 10 分鐘，或搭半藏門線轉新宿線約 12 分鐘至濱町站）。",
          tags: ["coffee"],
          places: [{ name: "Single O Hamacho", note: "濱町・晨間精品咖啡", map: "Single O Hamacho", img: "https://singleo.com.au/cdn/shop/files/Hamacho_Hero_686x.jpg?v=1694064325" }] },
        { time: "09:15", end: "11:00", kind: "sight", label: "公園放電",
          title: "錦糸公園",
          text: "飯店步行約 7 分鐘。寶寶在平坦大草坪與兒童遊具區盡情放電，長輩可在樹蔭長椅休息。順道到 Arcakit 5F 或龜戶（JR 1 站約 2 分鐘）BREEZE 做最後採購。",
          places: [{ name: "錦糸公園", map: "錦糸公園", img: "https://visit-sumida.jp/cms/wp-content/uploads/2021/12/02_04_kinshi-750x501-2.jpg" }] },
        { time: "11:15", end: "12:00", kind: "meal", label: "早午餐",
          title: "Café&Meal MUJI",
          text: "飯店步行約 4 分鐘，溫熱清爽的早午餐定食。",
          places: [{ name: "Café&Meal MUJI 錦糸町PARCO店", note: "PARCO 4F", map: "Café&Meal MUJI 錦糸町パルコ", img: "https://cafemeal.muji.com/uploads/attachment/file/1889/476efafb-761d-4857-8a09-abee10c560e5.jpg" }] },
        { time: "12:05", kind: "flight", label: "前往機場",
          title: "前往成田 T2 → 星宇 JX803",
          text: "JX803 15:40 起飛 → 18:45 抵達桃園 T1。可依當天步調選擇：\n• 利木津巴士（最順時段）：12:05 由錦糸町北口「東武ホテルレバント東京」發車 → 13:55 抵成田 T2（¥3,100，免扛行李，建議先線上訂位）。\n• スカイツリーシャトル巴士：10:50 錦糸町站發車 → 11:53 抵成田 T2（¥2,000，時間最充裕；13:00 班次 14:03 到較趕不建議）。\n• 電車備選：12:15 前後從錦糸町南口搭電梯進站，搭 JR 總武線快速直達成田 T2（約 65–75 分鐘，約 13:25 抵達）。",
          tags: ["elevator", "warm"],
          places: [{ name: "成田空港 第2ターミナル", map: "成田空港 第2ターミナル", img: "https://narita.imagewave.pictures/DNZHjeZjZYdJQ71Q5yDg7Q/qrfbHvbAYMuG2ZGjQkqR5U/width=3840",
            links: [{ text: "利木津巴士訂位", url: "https://www.limousinebus.co.jp/en/line/detail/Narita-KinshichoToyochoAsakusa/" }] }] }
      ]
    }
  ],

  bookings: [
    { date: "12/18（五）＆ 12/23（三）", text: "成田 ⇄ 錦糸町機場巴士預約（Skytree Shuttle / 利木津巴士）", links: [
      { text: "Skytree Shuttle 預約", url: "https://www.japanbusonline.com/en/CourseSearch/11200540001" },
      { text: "利木津巴士時刻／訂位", url: "https://www.limousinebus.co.jp/en/line/detail/Narita-KinshichoToyochoAsakusa/" }] },
    { date: "12/18（五）18:00", text: "晚餐備選：窯MARU 亀戸（首選 MUJI 免預約）", links: [{ text: "HotPepper 預約", url: "https://www.hotpepper.jp/strJ003763500/" }] },
    { date: "12/20（日）18:00", text: "麻布台之丘晚餐：Balcony by 6th（首選）／ AZABUDAI HILLS CAFE（備選）", links: [
      { text: "AZABUDAI HILLS CAFE", url: "https://www.ozmall.co.jp/restaurant/10481/" }] },
    { date: "12/21（一）10:00", text: "四谷「東京玩具美術館」平日場次門票" },
    { date: "12/22（二）10:00", text: "PLAY! PARK ERIC CARLE 1 日券", links: [{ text: "官方線上購票", url: "https://www.e-tix.jp/playec/" }] },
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
