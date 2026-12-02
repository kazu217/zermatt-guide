/*
 * ツェルマット 多言語・視覚的 交通・周辺案内 — 掲載データ
 * 情報確認日：2026-12-01（運行状況・営業時間は変わるため、公開前と定期的に公式情報で再確認すること）
 * 内容を変えるときはこのファイルだけを編集すればよい（3言語すべてをそろえること）
 */
const CHECKED = "2026-12";

// 地図に表示する場所（座標は OpenStreetMap で確認）
const PLACES = {
  station:  { lat: 46.02457, lng: 7.74813, color: "#333333", label: "Z",
    name: { en: "Zermatt Station", ja: "ツェルマット駅", zh: "采尔马特火车站" } },
  ggb:      { lat: 46.02398, lng: 7.74857, color: "#c62828", label: "1",
    name: { en: "Gornergrat Railway (valley station)", ja: "ゴルナーグラート鉄道 乗り場", zh: "戈尔内格拉特铁路 乘车站" } },
  sunnegga: { lat: 46.02249, lng: 7.75174, color: "#1565c0", label: "2",
    name: { en: "Sunnegga Express (funicular)", ja: "スネガ行きケーブルカー 乗り場", zh: "苏内加 地下缆车 乘车站" } },
  mgp:      { lat: 46.01516, lng: 7.74272, color: "#2e7d32", label: "3",
    name: { en: "Matterhorn Express (gondola, village end)", ja: "ゴンドラ乗り場（村の南端）", zh: "马特洪峰快线 缆车站（村子南端）" } },
  coop:     { lat: 46.02354, lng: 7.74844, color: "#6d4c41", label: "S",
    name: { en: "Coop supermarket", ja: "スーパー Coop", zh: "Coop 超市" } },
  migros:   { lat: 46.02176, lng: 7.74819, color: "#6d4c41", label: "S",
    name: { en: "Migros supermarket", ja: "スーパー Migros", zh: "Migros 超市" } },
  amavita:  { lat: 46.02209, lng: 7.74728, color: "#6d4c41", label: "+",
    name: { en: "Amavita Pharmacy", ja: "薬局 Amavita", zh: "Amavita 药店" } },
};

// 画面の文言
const UI = {
  en: {
    langName: "English", hello: "Welcome to Zermatt",
    chooseLang: "Choose your language",
    chooseTopic: "What would you like to know?",
    back: "Back", home: "Top", map: "Map", showMap: "Show on map",
    faqTitle: "Frequently asked questions", more: "More details",
    sources: "Sources", checked: "Information checked: Dec 2026. Timetables and opening hours change — please check the official information or ask the front desk.",
    staff: "For hotel staff", lobby: "Lobby display", qr: "Print QR code",
    walk: "from the station", askDesk: "If anything is unclear, please ask the front desk.",
  },
  ja: {
    langName: "日本語", hello: "ツェルマットへようこそ",
    chooseLang: "言語を選んでください",
    chooseTopic: "知りたいことを選んでください",
    back: "戻る", home: "トップ", map: "地図", showMap: "地図で見る",
    faqTitle: "よくある質問", more: "詳しく見る",
    sources: "出典", checked: "情報確認：2026年12月。時刻表・営業時間は変わることがあります。公式情報を確認するか、フロントでお尋ねください。",
    staff: "ホテルスタッフ向け", lobby: "ロビー表示", qr: "QRコードを印刷",
    walk: "駅から", askDesk: "分からないことがあれば、フロントでお尋ねください。",
  },
  zh: {
    langName: "中文", hello: "欢迎来到采尔马特",
    chooseLang: "请选择语言",
    chooseTopic: "您想了解什么？",
    back: "返回", home: "首页", map: "地图", showMap: "在地图上查看",
    faqTitle: "常见问题", more: "查看详情",
    sources: "信息来源", checked: "信息确认时间：2026年12月。时刻表和营业时间可能变动，请查看官方信息或咨询前台。",
    staff: "酒店员工使用", lobby: "大堂显示", qr: "打印二维码",
    walk: "距火车站", askDesk: "如有不明白的地方，请咨询前台。",
  },
};

const SRC = {
  zermatt: { label: "zermatt.swiss", url: "https://zermatt.swiss/en/plan-book/arrival" },
  shuttle: { label: "Matterhorn Gotthard Bahn – Shuttle Täsch", url: "https://www.matterhorngotthardbahn.ch/en/winter/access/matterhorn-terminal-taesch/" },
  ggb: { label: "zermatt.swiss – Gornergrat valley station", url: "https://zermatt.swiss/en/p/valley-station-gornergrat-01tVj000005DoH9IAK" },
  sunnegga: { label: "zermatt.swiss – Sunnegga valley station", url: "https://zermatt.swiss/en/p/valley-station-sunnegga-rothorn-01tVj000005Dp1rIAC" },
  mgp: { label: "matterhornparadise.ch", url: "https://matterhornparadise.ch/en/Media-Corner/Matterhorn-Alpine-Crossing" },
  ebus: { label: "MySwitzerland – Matterhorn Glacier Ride", url: "https://www.myswitzerland.com/en/experiences/matterhorn-glacier-ride/" },
  amavita: { label: "Amavita Zermatt", url: "https://www.amavita.ch/fr/amavita-apotheke-zermatt" },
  sbb: { label: "SBB timetable", url: "https://www.sbb.ch/en" },
  osm: { label: "OpenStreetMap", url: "https://www.openstreetmap.org/#map=17/46.0225/7.7480" },
};

/*
 * カテゴリーと項目
 * type: "text"（文章） / "compare"（3つの乗り場の比較）
 * photo: 写真を載せる場合は img/ に画像を置き、photo: "img/ファイル名.jpg" を追加する（自分で撮った写真のみ）
 * lines: 1行ずつ表示する短い文
 */
const CATEGORIES = [
  {
    id: "transport", icon: "🚉",
    name: { en: "Station & transport", ja: "駅・交通", zh: "车站与交通" },
    items: [
      {
        id: "station", places: ["station"], sources: ["zermatt", "sbb"],
        title: { en: "Zermatt Station", ja: "ツェルマット駅", zh: "采尔马特火车站" },
        lines: {
          en: ["The station is at the north end of the village.", "The main street (Bahnhofstrasse) starts in front of the station.", "Trains go to Visp and Brig. For Zurich or Geneva, change trains in Visp.", "Check times in the SBB app."],
          ja: ["駅は村の北の端にあります。", "駅前からメイン通り（Bahnhofstrasse）が南へ続いています。", "電車はVisp・Brig方面へ。チューリッヒ・ジュネーブへはVispで乗り換えます。", "時刻はSBBアプリで確認できます。"],
          zh: ["火车站位于村子北端。", "主街（Bahnhofstrasse）从车站前向南延伸。", "火车开往Visp和Brig方向。去苏黎世或日内瓦请在Visp换乘。", "时刻表可在SBB应用中查询。"],
        },
      },
      {
        id: "ebus", places: ["station", "mgp"], sources: ["ebus", "zermatt"],
        title: { en: "Free electric bus (e-bus)", ja: "無料の電気バス（e-bus）", zh: "免费电动巴士（e-bus）" },
        lines: {
          en: ["The e-bus in the village is free of charge.", "Green line: Station ⇄ Matterhorn Express gondola (village end).", "Red line: Station ⇄ Winkelmatten area.", "Both lines stop at the station square.", "Live times: Matterhorn App."],
          ja: ["村の中を走る電気バスは無料で乗れます。", "グリーンライン：駅 ⇄ 村の南端のゴンドラ乗り場", "レッドライン：駅 ⇄ ヴィンケルマッテン地区", "どちらも駅前広場に停まります。", "リアルタイムの時刻：Matterhornアプリ"],
          zh: ["村内的电动巴士可免费乘坐。", "绿线：火车站 ⇄ 村子南端的缆车站", "红线：火车站 ⇄ Winkelmatten地区", "两条线路都停靠火车站前广场。", "实时时刻：Matterhorn应用"],
        },
      },
      {
        id: "car", places: [], sources: ["shuttle"],
        title: { en: "Coming by car (car-free village)", ja: "車で来た場合（村は車の乗り入れ禁止）", zh: "开车前来（村内禁止汽车通行）" },
        lines: {
          en: ["Private cars cannot enter Zermatt.", "Park at the Matterhorn Terminal in Täsch.", "Shuttle train Täsch ⇄ Zermatt: every 20 minutes, 12 minutes."],
          ja: ["ツェルマットには一般の車は入れません。", "隣の村テーシュ（Täsch）のMatterhorn Terminalに駐車します。", "シャトル列車 テーシュ ⇄ ツェルマット：20分ごと、乗車12分"],
          zh: ["私家车不能进入采尔马特。", "请将车停在邻村泰施（Täsch）的Matterhorn Terminal。", "穿梭列车 泰施 ⇄ 采尔马特：每20分钟一班，车程12分钟。"],
        },
      },
      {
        id: "airport", places: [], sources: ["sbb"],
        title: { en: "To the airport (Zurich / Geneva)", ja: "空港へ（チューリッヒ・ジュネーブ）", zh: "前往机场（苏黎世／日内瓦）" },
        lines: {
          en: ["By train from Zermatt Station.", "Change trains in Visp.", "About 3.5–4 hours to Zurich Airport or Geneva Airport.", "Check the exact connection in the SBB app."],
          ja: ["ツェルマット駅から電車で行きます。", "Vispで乗り換えます。", "チューリッヒ空港・ジュネーブ空港まで約3時間半〜4時間", "正確な乗り継ぎはSBBアプリで確認してください。"],
          zh: ["从采尔马特火车站乘火车前往。", "在Visp换乘。", "到苏黎世机场或日内瓦机场约3.5至4小时。", "具体换乘请在SBB应用中查询。"],
        },
      },
    ],
  },
  {
    id: "mountain", icon: "🚡",
    name: { en: "Mountains & sightseeing", ja: "山・観光地", zh: "登山与观光" },
    items: [
      {
        id: "threeways", type: "compare", places: ["station", "ggb", "sunnegga", "mgp"], sources: ["ggb", "sunnegga", "mgp"],
        title: { en: "3 ways up the mountain — 3 different stations", ja: "山へ上がる3つの乗り場（場所が離れています）", zh: "上山的3种方式——3个不同的乘车站" },
        intro: {
          en: "The three stations are in different places in the village. Decide where you want to go first.",
          ja: "3つの乗り場は村の中で離れた場所にあります。先に行き先を決めてから向かってください。",
          zh: "这三个乘车站位于村内不同的地方。请先决定目的地再出发。",
        },
        rows: [
          { place: "ggb",
            where: { en: "Across from the station (about 50 m)", ja: "駅の向かい（約50m）", zh: "火车站对面（约50米）" },
            to: { en: "Gornergrat (3,089 m) – view of the Matterhorn and glaciers", ja: "ゴルナーグラート（3,089m）：マッターホルンと氷河の展望台", zh: "戈尔内格拉特（3089米）：观赏马特洪峰和冰川" } },
          { place: "sunnegga",
            where: { en: "About 7–10 min walk, by the river (underground)", ja: "徒歩約7〜10分、川沿い（地下を走るケーブルカー）", zh: "步行约7至10分钟，河边（地下缆车）" },
            to: { en: "Sunnegga (2,288 m) – lakes and hiking, 4.5 min ride", ja: "スネガ（2,288m）：湖・ハイキング。乗車4.5分", zh: "苏内加（2288米）：湖泊与徒步，乘车4.5分钟" } },
          { place: "mgp",
            where: { en: "South end of the village, about 15–20 min walk (or green e-bus)", ja: "村の南端、徒歩約15〜20分（グリーンラインの無料バスも可）", zh: "村子南端，步行约15至20分钟（也可乘绿线免费巴士）" },
            to: { en: "Matterhorn Glacier Paradise (3,883 m), Schwarzsee, and Italy (Cervinia)", ja: "マッターホルン・グレッシャー・パラダイス（3,883m）、シュヴァルツゼー、イタリア（チェルヴィニア）", zh: "马特洪峰冰川天堂（3883米）、黑湖，以及意大利（切尔维尼亚）" } },
        ],
        lines: {
          en: ["Weather and closures: check the Matterhorn App before you go."],
          ja: ["天候や運休は出発前にMatterhornアプリで確認してください。"],
          zh: ["天气和停运信息请在出发前通过Matterhorn应用确认。"],
        },
      },
      {
        id: "italy", places: ["mgp"], sources: ["mgp"],
        title: { en: "Going to Italy by cable car", ja: "ロープウェイでイタリアへ", zh: "乘缆车前往意大利" },
        lines: {
          en: ["From the gondola station at the village end, you can cross to Breuil-Cervinia (Italy).", "Matterhorn Alpine Crossing: several cable car changes.", "Bring a valid ID (passport).", "It may not run in bad weather or during maintenance."],
          ja: ["村の南端のゴンドラ乗り場から、イタリアのチェルヴィニアへ行けます。", "マッターホルン・アルパイン・クロッシング：途中で数回乗り換えます。", "身分証明書（パスポート）を持って行ってください。", "悪天候や点検期間は運休することがあります。"],
          zh: ["从村子南端的缆车站可以前往意大利的切尔维尼亚。", "马特洪峰阿尔卑斯穿越线：途中需换乘几次缆车。", "请携带有效证件（护照）。", "恶劣天气或检修期间可能停运。"],
        },
      },
      {
        id: "village", places: [], sources: ["zermatt"],
        title: { en: "In the village", ja: "村の中でできること", zh: "村内活动" },
        lines: {
          en: ["Walk along Bahnhofstrasse – shops, cafés and restaurants.", "Old wooden houses in the Hinterdorf area.", "Matterhorn Museum near the church square."],
          ja: ["Bahnhofstrasse を散策：お店・カフェ・レストランが並んでいます。", "ヒンタードルフ地区：昔ながらの木造の家が残っています。", "教会前の広場の近くにマッターホルン博物館があります。"],
          zh: ["沿Bahnhofstrasse散步：商店、咖啡馆和餐厅林立。", "Hinterdorf地区：保留着传统的木屋。", "教堂广场附近有马特洪峰博物馆。"],
        },
      },
    ],
  },
  {
    id: "food", icon: "🍽",
    name: { en: "Restaurants", ja: "レストラン", zh: "餐厅" },
    items: [
      {
        id: "restaurants", places: [], sources: [],
        title: { en: "Where to eat", ja: "食事をする場所", zh: "用餐地点" },
        lines: {
          en: ["Many restaurants are along Bahnhofstrasse, the main street.", "There are also mountain restaurants at Sunnegga, Gornergrat and other stations.", "In high season, booking is recommended.", "Ask the front desk for our recommendation list."],
          ja: ["メイン通りの Bahnhofstrasse 沿いに多くのレストランがあります。", "スネガやゴルナーグラートなど、山の上にもレストランがあります。", "混み合う時期は予約をおすすめします。", "ホテルのおすすめリストはフロントでお渡しできます。"],
          zh: ["主街Bahnhofstrasse沿途有许多餐厅。", "苏内加、戈尔内格拉特等山上也有餐厅。", "旺季建议提前预订。", "可在前台领取酒店推荐餐厅清单。"],
        },
      },
      {
        id: "menu", places: [], sources: [],
        title: { en: "Menus and tips", ja: "メニューとチップ", zh: "菜单与小费" },
        lines: {
          en: ["Menus are mostly in German and English.", "Service is included in Swiss prices. Tipping is optional."],
          ja: ["メニューは主にドイツ語と英語です。", "スイスでは料金にサービス料が含まれています。チップは任意です。"],
          zh: ["菜单多为德语和英语。", "瑞士的价格已包含服务费，小费可随意。"],
        },
      },
    ],
  },
  {
    id: "shops", icon: "🛒",
    name: { en: "Supermarkets & pharmacy", ja: "スーパー・薬局", zh: "超市与药店" },
    items: [
      {
        id: "supermarket", places: ["coop", "migros"], sources: ["osm"],
        title: { en: "Supermarkets", ja: "スーパー", zh: "超市" },
        lines: {
          en: ["Coop: in front of the station (Bahnhofplatz 6).", "Migros: Hofmattstrasse 12, about 5 min walk from the station.", "Opening hours differ by day and season. Check before Sundays and holidays."],
          ja: ["Coop：駅前（Bahnhofplatz 6）", "Migros：Hofmattstrasse 12、駅から徒歩約5分", "営業時間は曜日・季節で変わります。日曜・祝日は事前に確認してください。"],
          zh: ["Coop：火车站前（Bahnhofplatz 6）", "Migros：Hofmattstrasse 12，距火车站步行约5分钟", "营业时间因星期和季节而异，周日及节假日请提前确认。"],
        },
      },
      {
        id: "pharmacy", places: ["amavita"], sources: ["amavita"],
        title: { en: "Pharmacy", ja: "薬局", zh: "药店" },
        lines: {
          en: ["Amavita Pharmacy: Bahnhofstrasse 17.", "Usually Mon–Sat 8:30–18:30 (check the latest hours).", "Emergency: 144 (ambulance), 112 (general emergency)."],
          ja: ["薬局 Amavita：Bahnhofstrasse 17", "通常 月〜土 8:30〜18:30（最新の営業時間を確認してください）", "緊急時：144（救急車）、112（緊急通報）"],
          zh: ["Amavita药店：Bahnhofstrasse 17", "通常周一至周六 8:30–18:30（请确认最新营业时间）", "紧急情况：144（救护车）、112（紧急求助）"],
        },
      },
    ],
  },
];

// よくある質問（現地インタビューで多かった質問をもとに作成）
const FAQ = [
  { goto: "station",
    q: { en: "How do I get to the station?", ja: "駅にはどうやって行きますか？", zh: "怎么去火车站？" },
    a: { en: "Zermatt Station is at the north end of the village, at the start of Bahnhofstrasse. The front desk can tell you the walking time from the hotel.", ja: "ツェルマット駅は村の北の端、Bahnhofstrasse の始まりにあります。ホテルからの所要時間はフロントでお伝えします。", zh: "采尔马特火车站位于村子北端、Bahnhofstrasse的起点。从酒店步行所需时间可咨询前台。" } },
  { goto: "threeways",
    q: { en: "How can I go up the mountain?", ja: "山へ行くにはどうすればいいですか？", zh: "怎样上山？" },
    a: { en: "There are 3 ways: Gornergrat Railway, Sunnegga funicular, and the gondola at the village end. Each goes to a different place.", ja: "ゴルナーグラート鉄道、スネガ行きケーブルカー、村の南端のゴンドラの3つがあります。行き先がそれぞれ違います。", zh: "有3种方式：戈尔内格拉特铁路、苏内加地下缆车、村子南端的缆车。目的地各不相同。" } },
  { goto: "threeways",
    q: { en: "Which station should I go to?", ja: "どの乗り場から行けばいいですか？", zh: "应该去哪个乘车站？" },
    a: { en: "Gornergrat → across from the station. Sunnegga → by the river. Glacier Paradise / Italy → village end.", ja: "ゴルナーグラート → 駅の向かい。スネガ → 川沿い。グレッシャー・パラダイス／イタリア → 村の南端。", zh: "戈尔内格拉特 → 火车站对面。苏内加 → 河边。冰川天堂／意大利 → 村子南端。" } },
  { goto: "ebus",
    q: { en: "How do I use the free bus?", ja: "無料バスはどう使いますか？", zh: "免费巴士怎么乘坐？" },
    a: { en: "Just get on at a bus stop – no ticket needed. Green line goes to the gondola at the village end, red line to Winkelmatten.", ja: "バス停から乗るだけで、切符はいりません。グリーンラインは村の南端のゴンドラ乗り場へ、レッドラインはヴィンケルマッテンへ行きます。", zh: "在车站直接上车即可，无需车票。绿线开往村子南端的缆车站，红线开往Winkelmatten。" } },
  { goto: "restaurants",
    q: { en: "Are there restaurants nearby?", ja: "近くにレストランはありますか？", zh: "附近有餐厅吗？" },
    a: { en: "Yes, many along Bahnhofstrasse. Ask the front desk for our recommendation list.", ja: "Bahnhofstrasse 沿いにたくさんあります。おすすめリストはフロントでお渡しします。", zh: "Bahnhofstrasse沿途有很多。推荐清单可在前台领取。" } },
  { goto: "supermarket",
    q: { en: "Is there a supermarket or pharmacy nearby?", ja: "近くにスーパーや薬局はありますか？", zh: "附近有超市或药店吗？" },
    a: { en: "Coop is in front of the station, Migros is on Hofmattstrasse, and Amavita Pharmacy is on Bahnhofstrasse.", ja: "駅前にCoop、Hofmattstrasse にMigros、Bahnhofstrasse に薬局Amavitaがあります。", zh: "火车站前有Coop，Hofmattstrasse有Migros，Bahnhofstrasse有Amavita药店。" } },
  { goto: "village",
    q: { en: "What can I do around here?", ja: "周辺で何ができますか？", zh: "附近可以做什么？" },
    a: { en: "Go up to a viewpoint (Gornergrat, Sunnegga, Glacier Paradise), or walk around the village and the old Hinterdorf area.", ja: "展望台（ゴルナーグラート・スネガ・グレッシャー・パラダイス）へ上がるか、村や昔の家が残るヒンタードルフ地区を散策できます。", zh: "可以登上观景台（戈尔内格拉特、苏内加、冰川天堂），或在村内及保留老房子的Hinterdorf地区散步。" } },
  { goto: "airport",
    q: { en: "How do I get to the airport?", ja: "空港へはどう行きますか？", zh: "怎么去机场？" },
    a: { en: "By train, changing in Visp. About 3.5–4 hours to Zurich or Geneva Airport.", ja: "電車でVisp乗り換え。チューリッヒ・ジュネーブ空港まで約3時間半〜4時間です。", zh: "乘火车在Visp换乘，到苏黎世或日内瓦机场约3.5至4小时。" } },
];
