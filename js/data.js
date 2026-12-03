/*
 * ツェルマット 多言語・視覚的 交通・周辺案内 — 掲載データ
 * 情報確認日：2026-12-04（運行状況・営業時間は変わるため、定期的に公式情報で再確認すること）
 * 内容を変えるときはこのファイルだけを編集すればよい（4言語 en / de / ja / zh をすべてそろえること）
 */
const CHECKED = "2026-12";
const LANGS = ["en", "de", "ja", "zh"];

// 地図に表示する場所（座標は OpenStreetMap で確認）
// group: 全体地図の凡例の並び  label: 地図の印の文字
const PLACES = {
  station:  { group: "transport", lat: 46.02457, lng: 7.74813, color: "#333333", label: "Z",
    name: { en: "Zermatt Station", de: "Bahnhof Zermatt", ja: "ツェルマット駅", zh: "采尔马特火车站" } },
  ggb:      { group: "transport", lat: 46.02398, lng: 7.74857, color: "#c62828", label: "1",
    name: { en: "Gornergrat Railway (valley station)", de: "Gornergrat Bahn (Talstation)", ja: "ゴルナーグラート鉄道 乗り場", zh: "戈尔内格拉特铁路 乘车站" } },
  sunnegga: { group: "transport", lat: 46.02249, lng: 7.75174, color: "#1565c0", label: "2",
    name: { en: "Sunnegga Express (funicular)", de: "Sunnegga Express (Standseilbahn)", ja: "スネガ行きケーブルカー 乗り場", zh: "苏内加 地下缆车 乘车站" } },
  mgp:      { group: "transport", lat: 46.01516, lng: 7.74272, color: "#2e7d32", label: "3",
    name: { en: "Matterhorn Express (gondola, village end)", de: "Matterhorn Express (Gondelbahn, Dorfende)", ja: "ゴンドラ乗り場（村の南端）", zh: "马特洪峰快线 缆车站（村子南端）" } },

  kirchbruecke: { group: "sights", lat: 46.01891, lng: 7.74806, color: "#6a1b9a", label: "A",
    name: { en: "Kirchbrücke (church bridge)", de: "Kirchbrücke", ja: "教会橋（キルヒブリュッケ）", zh: "教堂桥（Kirchbrücke）" } },
  hinterdorf:   { group: "sights", lat: 46.02085, lng: 7.74761, color: "#6a1b9a", label: "B",
    name: { en: "Hinterdorf (old village)", de: "Hinterdorf (alter Dorfteil)", ja: "ヒンタードルフ（古い町並み）", zh: "Hinterdorf（老村）" } },
  museum:       { group: "sights", lat: 46.01977, lng: 7.74646, color: "#6a1b9a", label: "C",
    name: { en: "Matterhorn Museum – Zermatlantis", de: "Matterhorn Museum – Zermatlantis", ja: "マッターホルン博物館", zh: "马特洪峰博物馆" } },
  gorge:        { group: "sights", lat: 46.00830, lng: 7.73865, color: "#6a1b9a", label: "D",
    name: { en: "Gorner Gorge", de: "Gornerschlucht", ja: "ゴルナー渓谷", zh: "戈尔内峡谷" } },

  whymper:     { group: "food", lat: 46.02033, lng: 7.74623, color: "#e65100", label: "1",
    name: { en: "Whymper-Stube", de: "Whymper-Stube", ja: "ウィンパー・シュトゥーベ（Whymper-Stube）", zh: "Whymper-Stube" } },
  grampis:     { group: "food", lat: 46.02064, lng: 7.74632, color: "#e65100", label: "2",
    name: { en: "Grampi's", de: "Grampi's", ja: "グランピーズ（Grampi's）", zh: "Grampi's" } },
  browncow:    { group: "food", lat: 46.02078, lng: 7.74660, color: "#e65100", label: "3",
    name: { en: "Brown Cow Pub", de: "Brown Cow Pub", ja: "ブラウン・カウ・パブ（Brown Cow Pub）", zh: "Brown Cow Pub" } },
  snowboat:    { group: "food", lat: 46.02149, lng: 7.75083, color: "#e65100", label: "4",
    name: { en: "Snowboat", de: "Snowboat", ja: "スノーボート（Snowboat）", zh: "Snowboat" } },
  chinagarden: { group: "food", lat: 46.02265, lng: 7.74696, color: "#e65100", label: "5",
    name: { en: "China Garden", de: "China Garden", ja: "チャイナ・ガーデン（China Garden）", zh: "China Garden（中餐）" } },
  shogun:      { group: "food", lat: 46.02236, lng: 7.74693, color: "#e65100", label: "6",
    name: { en: "Shogun (Japanese)", de: "Shogun (japanisch)", ja: "将軍（Shogun）", zh: "Shogun（日料）" } },
  myoko:       { group: "food", lat: 46.02148, lng: 7.74618, color: "#e65100", label: "7",
    name: { en: "Myoko (Japanese)", de: "Myoko (japanisch)", ja: "妙高（Myoko）", zh: "Myoko（日料）" } },

  coop:    { group: "shops", lat: 46.02354, lng: 7.74844, color: "#6d4c41", label: "S",
    name: { en: "Coop supermarket", de: "Coop (Supermarkt)", ja: "スーパー Coop", zh: "Coop 超市" } },
  migros:  { group: "shops", lat: 46.02176, lng: 7.74819, color: "#6d4c41", label: "S",
    name: { en: "Migros supermarket", de: "Migros (Supermarkt)", ja: "スーパー Migros", zh: "Migros 超市" } },
  amavita: { group: "shops", lat: 46.02209, lng: 7.74728, color: "#6d4c41", label: "+",
    name: { en: "Amavita Pharmacy", de: "Amavita Apotheke", ja: "薬局 Amavita", zh: "Amavita 药店" } },
};

// 画面の文言
const UI = {
  en: {
    langName: "English", short: "EN", hello: "Welcome to Zermatt",
    chooseTopic: "What would you like to know?",
    back: "Back", home: "Top", map: "Map",
    faqTitle: "Frequently asked questions", more: "More details",
    sources: "Sources", checked: "Information checked: Dec 2026. Timetables and opening hours change – please check the official information or ask the front desk.",
    staff: "For hotel staff", lobby: "Lobby display", qr: "Print QR code",
    askDesk: "If anything is unclear, please ask the front desk.",
  },
  de: {
    langName: "Deutsch", short: "DE", hello: "Willkommen in Zermatt",
    chooseTopic: "Was möchten Sie wissen?",
    back: "Zurück", home: "Start", map: "Karte",
    faqTitle: "Häufige Fragen", more: "Mehr dazu",
    sources: "Quellen", checked: "Stand der Informationen: Dezember 2026. Fahrpläne und Öffnungszeiten können sich ändern – bitte prüfen Sie die offiziellen Angaben oder fragen Sie an der Rezeption.",
    staff: "Für Hotelpersonal", lobby: "Lobby-Anzeige", qr: "QR-Code drucken",
    askDesk: "Bei Fragen hilft Ihnen die Rezeption gerne weiter.",
  },
  ja: {
    langName: "日本語", short: "日本語", hello: "ツェルマットへようこそ",
    chooseTopic: "知りたいことを選んでください",
    back: "戻る", home: "トップ", map: "地図",
    faqTitle: "よくある質問", more: "詳しく見る",
    sources: "出典", checked: "情報は2026年12月時点のものです。時刻表や営業時間は変わることがあるため、公式情報を確認するか、フロントにお尋ねください。",
    staff: "ホテルスタッフ向け", lobby: "ロビー表示", qr: "QRコードを印刷",
    askDesk: "分からないことがあれば、お気軽にフロントへお尋ねください。",
  },
  zh: {
    langName: "中文", short: "中文", hello: "欢迎来到采尔马特",
    chooseTopic: "您想了解什么？",
    back: "返回", home: "首页", map: "地图",
    faqTitle: "常见问题", more: "查看详情",
    sources: "信息来源", checked: "信息确认时间：2026年12月。时刻表和营业时间可能变动，请查看官方信息或咨询前台。",
    staff: "酒店员工使用", lobby: "大堂显示", qr: "打印二维码",
    askDesk: "如有不明白的地方，请咨询前台。",
  },
};

// 出典（2026-12-04 にブラウザで開けることを確認）
const SRC = {
  zermatt: { label: "zermatt.swiss", url: "https://zermatt.swiss/en/plan-book/arrival" },
  shuttle: { label: "Matterhorn Gotthard Bahn – Täsch", url: "https://www.matterhorngotthardbahn.ch/en/stories/parking-matterhorn-terminal-taesch" },
  ggb: { label: "zermatt.swiss – Gornergrat", url: "https://zermatt.swiss/en/p/valley-station-gornergrat-01tVj000005DoH9IAK" },
  sunnegga: { label: "zermatt.swiss – Sunnegga", url: "https://zermatt.swiss/en/p/valley-station-sunnegga-rothorn-01tVj000005Dp1rIAC" },
  mgp: { label: "matterhornparadise.ch – Alpine Crossing", url: "https://www.matterhornparadise.ch/en/book/tickets/matterhorn-alpine-crossing" },
  ebus: { label: "MySwitzerland – Matterhorn Glacier Ride", url: "https://www.myswitzerland.com/en/experiences/matterhorn-glacier-ride/" },
  museum: { label: "zermatt.swiss – Matterhorn Museum", url: "https://zermatt.swiss/en/p/product-01tVj000005DjZ9IAK" },
  gorge: { label: "zermatt.swiss – Gorner Gorge", url: "https://zermatt.swiss/en/p/gorner-gorge-01tVj000005DonMIAS" },
  whymper: { label: "zermatt.swiss – Whymper-Stube", url: "https://zermatt.swiss/en/p/whymper-stube-01tVj000005Dka7IAC" },
  shogun: { label: "zermatt.swiss – Shogun", url: "https://zermatt.swiss/en/p/shogun-japan-restaurant-01tVj000005DmYcIAK" },
  myoko: { label: "zermatt.swiss – Myoko", url: "https://zermatt.swiss/en/p/myoko-teppan-yaki-sushi-01tVj000005DjiwIAC" },
  amavita: { label: "Amavita Zermatt", url: "https://www.amavita.ch/fr/trouver-une-pharmacie/amavita-apotheke-zermatt" },
  osm: { label: "OpenStreetMap", url: "https://www.openstreetmap.org/#map=17/46.0215/7.7475" },
};

/*
 * カテゴリーと項目
 * type: なし（文章のみ） / "list"（地図の印つきの一覧。rows の place が地図の印になる）
 * rows: { place, name?（印の横の名前。なければ PLACES の名前）, where（📍の行）, what（2行目） }
 * whatIcon: 2行目の先頭の記号
 * places: 地図に出す場所（空なら地図なし）
 * photo: 写真を載せる場合は img/ に画像を置き、photo: "img/ファイル名.jpg" を追加する（自分で撮った写真のみ）
 */
const CATEGORIES = [
  {
    id: "transport", icon: "🚉",
    name: { en: "Station & transport", de: "Bahnhof & Verkehr", ja: "駅・交通", zh: "车站与交通" },
    items: [
      {
        id: "station", places: ["station"], sources: ["zermatt"],
        title: { en: "Zermatt Station", de: "Bahnhof Zermatt", ja: "ツェルマット駅", zh: "采尔马特火车站" },
        lines: {
          en: ["The station is at the north end of the village.", "The main street (Bahnhofstrasse) starts in front of the station.", "Trains go to Visp and Brig. For Zurich or Geneva, change trains in Visp.", "Check times in the SBB app."],
          de: ["Der Bahnhof liegt am nördlichen Dorfrand.", "Die Hauptstrasse (Bahnhofstrasse) beginnt direkt vor dem Bahnhof.", "Die Züge fahren nach Visp und Brig. Nach Zürich oder Genf steigen Sie in Visp um.", "Abfahrtszeiten finden Sie in der SBB-App."],
          ja: ["駅は村の北の端にあります。", "駅前から、メイン通りのバーンホフ通り（Bahnhofstrasse）が南へ続いています。", "電車はフィスプ（Visp）・ブリーク（Brig）方面へ出ています。チューリッヒやジュネーブへは、フィスプで乗り換えます。", "発車時刻はSBBのアプリで確認できます。"],
          zh: ["火车站位于村子北端。", "主街（Bahnhofstrasse）从车站前向南延伸。", "火车开往Visp和Brig方向。去苏黎世或日内瓦请在Visp换乘。", "时刻表可在SBB应用中查询。"],
        },
      },
      {
        id: "ebus", places: ["station", "mgp"], sources: ["ebus", "zermatt"],
        title: { en: "Free electric bus (e-bus)", de: "Gratis Elektrobus (E-Bus)", ja: "無料の電気バス（e-bus）", zh: "免费电动巴士（e-bus）" },
        lines: {
          en: ["The e-bus in the village is free of charge.", "Green line: Station ⇄ Matterhorn Express gondola (village end).", "Red line: Station ⇄ Winkelmatten area.", "Both lines stop at the station square.", "Live times: Matterhorn App."],
          de: ["Der E-Bus im Dorf ist kostenlos.", "Grüne Linie: Bahnhof ⇄ Matterhorn Express (Dorfende).", "Rote Linie: Bahnhof ⇄ Winkelmatten.", "Beide Linien halten am Bahnhofplatz.", "Aktuelle Zeiten: Matterhorn App."],
          ja: ["村の中を走る電気バスは、無料で乗れます。", "グリーンライン：駅 ⇄ 村の南端のゴンドラ乗り場", "レッドライン：駅 ⇄ ヴィンケルマッテン地区", "どちらの路線も駅前広場に停まります。", "最新の運行時刻はMatterhornアプリで確認できます。"],
          zh: ["村内的电动巴士可免费乘坐。", "绿线：火车站 ⇄ 村子南端的缆车站", "红线：火车站 ⇄ Winkelmatten地区", "两条线路都停靠火车站前广场。", "实时时刻：Matterhorn应用"],
        },
      },
      {
        id: "car", places: [], sources: ["shuttle"],
        title: { en: "Coming by car (car-free village)", de: "Anreise mit dem Auto (autofreies Dorf)", ja: "車で来た場合（村は車の乗り入れ禁止）", zh: "开车前来（村内禁止汽车通行）" },
        lines: {
          en: ["Private cars cannot enter Zermatt.", "Park at the Matterhorn Terminal in Täsch.", "Shuttle train Täsch ⇄ Zermatt: every 20 minutes, 12 minutes."],
          de: ["Zermatt ist autofrei – Privatautos dürfen nicht ins Dorf.", "Parkieren Sie im Matterhorn Terminal in Täsch.", "Shuttlezug Täsch ⇄ Zermatt: alle 20 Minuten, Fahrzeit 12 Minuten."],
          ja: ["ツェルマットには一般の車は入れません。", "隣の村テーシュ（Täsch）の「Matterhorn Terminal」に車を停めます。", "テーシュとツェルマットの間はシャトル列車で移動します（20分ごと、乗車12分）。"],
          zh: ["私家车不能进入采尔马特。", "请将车停在邻村泰施（Täsch）的Matterhorn Terminal。", "穿梭列车 泰施 ⇄ 采尔马特：每20分钟一班，车程12分钟。"],
        },
      },
      {
        id: "airport", places: [], sources: ["zermatt"],
        title: { en: "To the airport (Zurich / Geneva)", de: "Zum Flughafen (Zürich / Genf)", ja: "空港へ（チューリッヒ・ジュネーブ）", zh: "前往机场（苏黎世／日内瓦）" },
        lines: {
          en: ["By train from Zermatt Station.", "Change trains in Visp.", "About 3.5–4 hours to Zurich Airport or Geneva Airport.", "Check the exact connection in the SBB app."],
          de: ["Mit dem Zug ab Bahnhof Zermatt.", "Umsteigen in Visp.", "Bis Flughafen Zürich oder Genf ca. 3½–4 Stunden.", "Die genaue Verbindung finden Sie in der SBB-App."],
          ja: ["ツェルマット駅から電車で行けます。", "フィスプ（Visp）で乗り換えます。", "チューリッヒ空港・ジュネーブ空港までは、約3時間半〜4時間です。", "乗り継ぎの詳細は、SBBのアプリで確認してください。"],
          zh: ["从采尔马特火车站乘火车前往。", "在Visp换乘。", "到苏黎世机场或日内瓦机场约3.5至4小时。", "具体换乘请在SBB应用中查询。"],
        },
      },
    ],
  },
  {
    id: "mountain", icon: "🏔",
    name: { en: "Mountains & sightseeing", de: "Berge & Sehenswürdigkeiten", ja: "山・観光地", zh: "登山与观光" },
    items: [
      {
        id: "threeways", type: "list", places: ["station", "ggb", "sunnegga", "mgp"], sources: ["ggb", "sunnegga", "mgp"],
        title: { en: "3 ways up the mountain – 3 different stations", de: "3 Wege auf den Berg – 3 verschiedene Talstationen", ja: "山へ上がる3つの乗り場（場所が離れています）", zh: "上山的3种方式——3个不同的乘车站" },
        intro: {
          en: "The three stations are in different places in the village. Decide where you want to go first.",
          de: "Die drei Talstationen liegen an verschiedenen Orten im Dorf. Entscheiden Sie zuerst, wohin Sie möchten.",
          ja: "3つの乗り場は、村の中の離れた場所にあります。先に行き先を決めてから向かってください。",
          zh: "这三个乘车站位于村内不同的地方。请先决定目的地再出发。",
        },
        rows: [
          { place: "ggb",
            where: { en: "Across from the station (about 50 m)", de: "Gegenüber dem Bahnhof (ca. 50 m)", ja: "駅の向かい（約50m）", zh: "火车站对面（约50米）" },
            what: { en: "Gornergrat (3,089 m) – view of the Matterhorn and glaciers", de: "Gornergrat (3089 m) – Blick auf Matterhorn und Gletscher", ja: "ゴルナーグラート（3,089m）：マッターホルンと氷河を望む展望台", zh: "戈尔内格拉特（3089米）：观赏马特洪峰和冰川" } },
          { place: "sunnegga",
            where: { en: "About 7–10 min walk, by the river (underground)", de: "Ca. 7–10 Min. zu Fuss, am Fluss (unterirdisch)", ja: "駅から徒歩約7〜10分、川沿い（地下を走るケーブルカー）", zh: "步行约7至10分钟，河边（地下缆车）" },
            what: { en: "Sunnegga (2,288 m) – lakes and hiking, 4.5 min ride", de: "Sunnegga (2288 m) – Seen und Wandern, 4,5 Min. Fahrt", ja: "スネガ（2,288m）：湖とハイキング。乗車4分半", zh: "苏内加（2288米）：湖泊与徒步，乘车4.5分钟" } },
          { place: "mgp",
            where: { en: "South end of the village, about 15–20 min walk (or green e-bus)", de: "Südliches Dorfende, ca. 15–20 Min. zu Fuss (oder grüner E-Bus)", ja: "村の南端、駅から徒歩約15〜20分（無料バスのグリーンラインでも行けます）", zh: "村子南端，步行约15至20分钟（也可乘绿线免费巴士）" },
            what: { en: "Matterhorn Glacier Paradise (3,883 m), Schwarzsee, and Italy (Cervinia)", de: "Matterhorn Glacier Paradise (3883 m), Schwarzsee und Italien (Cervinia)", ja: "マッターホルン・グレッシャー・パラダイス（3,883m）、シュヴァルツゼー、イタリア（チェルヴィニア）", zh: "马特洪峰冰川天堂（3883米）、黑湖，以及意大利（切尔维尼亚）" } },
        ],
        lines: {
          en: ["Weather and closures: check the Matterhorn App before you go."],
          de: ["Wetter und Betriebsunterbrüche: vor der Abfahrt in der Matterhorn App prüfen."],
          ja: ["天候による運休などは、出発前にMatterhornアプリで確認してください。"],
          zh: ["天气和停运信息请在出发前通过Matterhorn应用确认。"],
        },
      },
      {
        id: "views", type: "list", places: [], sources: ["ggb", "sunnegga", "mgp"],
        title: { en: "Viewpoints and lakes in the mountains", de: "Aussichtspunkte und Seen in den Bergen", ja: "山の上の展望台と湖", zh: "山上的观景台与湖泊" },
        intro: {
          en: "The number shows which station to start from.",
          de: "Die Nummer zeigt, an welcher Talstation Sie starten.",
          ja: "番号は、どの乗り場から行くかを示しています。",
          zh: "编号表示从哪个乘车站出发。",
        },
        rows: [
          { place: "ggb", name: { en: "Gornergrat", de: "Gornergrat", ja: "ゴルナーグラート", zh: "戈尔内格拉特" },
            where: { en: "Gornergrat Railway, to the top station (3,089 m)", de: "Gornergrat Bahn bis zur Bergstation (3089 m)", ja: "ゴルナーグラート鉄道で終点（3,089m）まで", zh: "乘戈尔内格拉特铁路到终点（3089米）" },
            what: { en: "Matterhorn, Monte Rosa and the Gorner Glacier", de: "Matterhorn, Monte Rosa und Gornergletscher", ja: "マッターホルン、モンテローザ、ゴルナー氷河を一望できます", zh: "可眺望马特洪峰、罗莎峰和戈尔内冰川" } },
          { place: "ggb", name: { en: "Riffelsee lake", de: "Riffelsee", ja: "リッフェルゼー（湖）", zh: "利菲尔湖（Riffelsee）" },
            where: { en: "Gornergrat Railway, get off at Rotenboden", de: "Gornergrat Bahn, Haltestelle Rotenboden", ja: "ゴルナーグラート鉄道でローテンボーデン駅下車", zh: "乘戈尔内格拉特铁路在Rotenboden站下车" },
            what: { en: "The Matterhorn reflected in the lake (calm days, summer)", de: "Das Matterhorn spiegelt sich im See (bei Windstille, Sommer)", ja: "湖にマッターホルンが映ります（風のない日・夏）", zh: "马特洪峰倒映在湖中（无风的夏日）" } },
          { place: "sunnegga", name: { en: "Sunnegga and Leisee lake", de: "Sunnegga und Leisee", ja: "スネガとライゼー（湖）", zh: "苏内加与莱湖（Leisee）" },
            where: { en: "Sunnegga Express, then a short walk", de: "Sunnegga Express, dann kurzer Fussweg", ja: "スネガ行きケーブルカーで上がり、少し歩きます", zh: "乘苏内加缆车上山，再步行一小段" },
            what: { en: "Matterhorn view, lake and family-friendly hiking (summer)", de: "Matterhornblick, See und familienfreundliche Wanderwege (Sommer)", ja: "マッターホルンの眺め、湖、家族向けのハイキング（夏）", zh: "马特洪峰景色、湖泊和适合家庭的徒步路线（夏季）" } },
          { place: "mgp", name: { en: "Matterhorn Glacier Paradise", de: "Matterhorn Glacier Paradise", ja: "マッターホルン・グレッシャー・パラダイス", zh: "马特洪峰冰川天堂" },
            where: { en: "Gondolas and cable cars from the village end (3,883 m)", de: "Mit Gondeln und Seilbahnen ab Dorfende (3883 m)", ja: "村の南端からゴンドラとロープウェイを乗り継ぎます（3,883m）", zh: "从村子南端换乘缆车上山（3883米）" },
            what: { en: "Glacier and high-mountain views all year; it is cold at the top", de: "Gletscher und Hochgebirge das ganze Jahr; oben ist es kalt", ja: "一年中、氷河と高山の景色が見られます。山頂は寒いので上着を持って行きましょう", zh: "全年可欣赏冰川和高山景色；山顶寒冷，请带外套" } },
        ],
        lines: { en: [], de: [], ja: [], zh: [] },
      },
      {
        id: "village", type: "list", places: ["kirchbruecke", "hinterdorf", "museum"], sources: ["museum", "osm"],
        title: { en: "Sightseeing in the village", de: "Sehenswertes im Dorf", ja: "村の中の見どころ", zh: "村内景点" },
        intro: {
          en: "You can visit these places on foot.",
          de: "Diese Orte erreichen Sie zu Fuss.",
          ja: "どこも歩いて行けます。",
          zh: "以下地点均可步行前往。",
        },
        rows: [
          { place: "kirchbruecke",
            where: { en: "Bridge over the river near the church", de: "Brücke über die Vispa beim Kirchplatz", ja: "教会の近く、川にかかる橋", zh: "教堂附近的河上桥梁" },
            what: { en: "A classic view of the Matterhorn from the village", de: "Klassischer Blick aufs Matterhorn mitten im Dorf", ja: "村の中からマッターホルンがよく見える撮影スポット", zh: "在村里观赏马特洪峰的经典拍照点" } },
          { place: "hinterdorf",
            where: { en: "A few minutes from Bahnhofstrasse", de: "Wenige Minuten von der Bahnhofstrasse", ja: "バーンホフ通りから歩いて数分", zh: "距Bahnhofstrasse步行几分钟" },
            what: { en: "Old wooden houses and barns", de: "Alte Holzhäuser und Stadel", ja: "昔ながらの木造の家や小屋が残る一角", zh: "保留着传统木屋和谷仓的老街区" } },
          { place: "museum",
            where: { en: "Kirchplatz (church square)", de: "Kirchplatz", ja: "教会前の広場（キルヒプラッツ）", zh: "教堂广场（Kirchplatz）" },
            what: { en: "History of Zermatt and the first ascent of the Matterhorn (1865). Admission fee", de: "Geschichte von Zermatt und der Erstbesteigung des Matterhorns (1865). Eintritt kostenpflichtig", ja: "ツェルマットとマッターホルン初登頂（1865年）の歴史。入場は有料です", zh: "采尔马特及马特洪峰首次登顶（1865年）的历史。需购票入场" } },
        ],
        lines: {
          en: ["Opening hours change by season. Please check before you go."],
          de: ["Öffnungszeiten ändern sich je nach Saison. Bitte vorher prüfen."],
          ja: ["開館時間は季節によって変わります。出かける前に確認してください。"],
          zh: ["开放时间随季节变化，请出发前确认。"],
        },
      },
      {
        id: "gorge", places: ["gorge"], sources: ["gorge"],
        title: { en: "Gorner Gorge", de: "Gornerschlucht", ja: "ゴルナー渓谷", zh: "戈尔内峡谷" },
        lines: {
          en: ["15 min walk from the south end of the village.", "Walkways through a deep gorge.", "Open in the warmer months only. Admission fee."],
          de: ["15 Min. zu Fuss vom südlichen Dorfende.", "Stege durch eine tiefe Schlucht.", "Nur in der warmen Jahreszeit geöffnet. Kostenpflichtig."],
          ja: ["村の南端から徒歩約15分です。", "深い渓谷の中を、通路を歩いて見学できます。", "開いているのは暖かい季節のみで、入場は有料です。"],
          zh: ["从村子南端步行约15分钟。", "沿栈道穿行深谷。", "仅在温暖季节开放，需购票。"],
        },
      },
      {
        id: "italy", places: ["mgp"], sources: ["mgp"],
        title: { en: "Going to Italy by cable car", de: "Mit der Seilbahn nach Italien", ja: "ロープウェイでイタリアへ", zh: "乘缆车前往意大利" },
        lines: {
          en: ["From the gondola station at the village end, you can cross to Breuil-Cervinia (Italy).", "Matterhorn Alpine Crossing: several cable car changes.", "Bring a valid ID (passport).", "It may not run in bad weather or during maintenance."],
          de: ["Ab der Talstation am Dorfende gelangen Sie nach Breuil-Cervinia (Italien).", "Matterhorn Alpine Crossing: mehrmals umsteigen.", "Gültigen Ausweis (Pass) mitnehmen.", "Bei schlechtem Wetter oder Revisionen kein Betrieb."],
          ja: ["村の南端のゴンドラ乗り場から、イタリアのチェルヴィニアへ行けます。", "「マッターホルン・アルパイン・クロッシング」という路線で、途中で何度か乗り換えます。", "パスポートなどの身分証明書を持って行ってください。", "悪天候や点検の期間は運休することがあります。"],
          zh: ["从村子南端的缆车站可以前往意大利的切尔维尼亚。", "马特洪峰阿尔卑斯穿越线：途中需换乘几次缆车。", "请携带有效证件（护照）。", "恶劣天气或检修期间可能停运。"],
        },
      },
    ],
  },
  {
    id: "food", icon: "🍽",
    name: { en: "Restaurants", de: "Restaurants", ja: "レストラン", zh: "餐厅" },
    items: [
      {
        id: "restaurants", type: "list", whatIcon: "🍴",
        places: ["whymper", "grampis", "browncow", "snowboat", "chinagarden", "shogun", "myoko"],
        sources: ["whymper", "shogun", "myoko", "osm"],
        title: { en: "Restaurants in the village", de: "Restaurants im Dorf", ja: "村の中のレストラン", zh: "村内餐厅" },
        intro: {
          en: "A selection of restaurants in the centre (not a ranking). Opening days change by season; booking is recommended in high season.",
          de: "Eine Auswahl im Dorfzentrum (keine Rangliste). Öffnungstage ändern sich je nach Saison; in der Hochsaison reservieren.",
          ja: "村の中心にあるレストランの一部です（順位ではありません）。営業日は季節で変わります。混み合う時期は予約をおすすめします。",
          zh: "村中心的部分餐厅（并非排名）。营业日随季节变化，旺季建议预订。",
        },
        rows: [
          { place: "whymper",
            where: { en: "Bahnhofstrasse 80 (Hotel Monte Rosa)", de: "Bahnhofstrasse 80 (Hotel Monte Rosa)", ja: "バーンホフ通り80（ホテル・モンテローザ）", zh: "Bahnhofstrasse 80（Monte Rosa酒店）" },
            what: { en: "Swiss: cheese fondue, raclette", de: "Schweizer Küche: Käsefondue, Raclette", ja: "スイス料理：チーズフォンデュ、ラクレット", zh: "瑞士菜：奶酪火锅、拉克莱特烤奶酪" } },
          { place: "grampis",
            where: { en: "Bahnhofstrasse 70", de: "Bahnhofstrasse 70", ja: "バーンホフ通り70", zh: "Bahnhofstrasse 70" },
            what: { en: "Italian: pizza, pasta (open late)", de: "Italienisch: Pizza, Pasta (bis spät geöffnet)", ja: "イタリア料理：ピザ、パスタ（夜遅くまで営業）", zh: "意大利菜：披萨、意面（营业到深夜）" } },
          { place: "browncow",
            where: { en: "Bahnhofstrasse 41 (Hotel Post)", de: "Bahnhofstrasse 41 (Hotel Post)", ja: "バーンホフ通り41（ホテル・ポスト）", zh: "Bahnhofstrasse 41（Post酒店）" },
            what: { en: "Pub: casual meals", de: "Pub: einfache Gerichte", ja: "パブ：気軽な食事", zh: "酒吧：简餐" } },
          { place: "snowboat",
            where: { en: "Vispastrasse 20, by the river", de: "Vispastrasse 20, am Fluss", ja: "フィスパ通り20、川沿い", zh: "Vispastrasse 20，河边" },
            what: { en: "Burgers, rooftop terrace", de: "Burger, Dachterrasse", ja: "ハンバーガー、屋上テラス", zh: "汉堡、屋顶露台" } },
          { place: "chinagarden",
            where: { en: "Bahnhofstrasse 18", de: "Bahnhofstrasse 18", ja: "バーンホフ通り18", zh: "Bahnhofstrasse 18" },
            what: { en: "Chinese", de: "Chinesisch", ja: "中華料理", zh: "中餐" } },
          { place: "shogun",
            where: { en: "Hotel Continental (side street off Bahnhofstrasse)", de: "Hotel Continental (Seitengasse der Bahnhofstrasse)", ja: "ホテル・コンチネンタル（バーンホフ通りの脇道）", zh: "Continental酒店（Bahnhofstrasse旁的小巷）" },
            what: { en: "Japanese: sushi, ramen, tempura", de: "Japanisch: Sushi, Ramen, Tempura", ja: "日本料理：寿司、ラーメン、天ぷら", zh: "日本料理：寿司、拉面、天妇罗" } },
          { place: "myoko",
            where: { en: "Hotel Schweizerhof", de: "Hotel Schweizerhof", ja: "ホテル・シュヴァイツァーホーフ", zh: "Schweizerhof酒店" },
            what: { en: "Japanese: teppanyaki, sushi (seasonal)", de: "Japanisch: Teppanyaki, Sushi (saisonal)", ja: "日本料理：鉄板焼き、寿司（季節営業）", zh: "日本料理：铁板烧、寿司（季节性营业）" } },
        ],
        lines: {
          en: ["Mountain restaurants are also found at Sunnegga, Gornergrat and other stations.", "Ask the front desk for our own recommendations."],
          de: ["Bergrestaurants gibt es auch bei Sunnegga, Gornergrat und weiteren Stationen.", "Unsere persönlichen Empfehlungen erhalten Sie an der Rezeption."],
          ja: ["スネガやゴルナーグラートなど、山の上の駅にもレストランがあります。", "ホテルのおすすめはフロントでお伝えします。"],
          zh: ["苏内加、戈尔内格拉特等山上车站也有餐厅。", "酒店推荐的餐厅请咨询前台。"],
        },
      },
      {
        id: "menu", places: [], sources: [],
        title: { en: "Menus and tips", de: "Speisekarten und Trinkgeld", ja: "メニューとチップ", zh: "菜单与小费" },
        lines: {
          en: ["Menus are mostly in German and English.", "Service is included in Swiss prices. Tipping is optional."],
          de: ["Speisekarten sind meist auf Deutsch und Englisch.", "Die Bedienung ist im Preis inbegriffen. Trinkgeld ist freiwillig."],
          ja: ["メニューは主にドイツ語と英語です。", "スイスでは料金にサービス料が含まれているため、チップは必須ではありません。"],
          zh: ["菜单多为德语和英语。", "瑞士的价格已包含服务费，小费可随意。"],
        },
      },
    ],
  },
  {
    id: "shops", icon: "🛒",
    name: { en: "Supermarkets & pharmacy", de: "Supermärkte & Apotheke", ja: "スーパー・薬局", zh: "超市与药店" },
    items: [
      {
        id: "supermarket", places: ["coop", "migros"], sources: ["osm"],
        title: { en: "Supermarkets", de: "Supermärkte", ja: "スーパー", zh: "超市" },
        lines: {
          en: ["Coop: in front of the station (Bahnhofplatz 6).", "Migros: Hofmattstrasse 12, about 5 min walk from the station.", "Opening hours differ by day and season. Check before Sundays and holidays."],
          de: ["Coop: beim Bahnhof (Bahnhofplatz 6).", "Migros: Hofmattstrasse 12, ca. 5 Min. zu Fuss vom Bahnhof.", "Öffnungszeiten je nach Wochentag und Saison. Vor Sonn- und Feiertagen prüfen."],
          ja: ["Coop：駅前（Bahnhofplatz 6）", "Migros：ホフマット通り12（Hofmattstrasse 12）、駅から徒歩約5分", "営業時間は曜日や季節によって変わります。日曜・祝日は事前に確認してください。"],
          zh: ["Coop：火车站前（Bahnhofplatz 6）", "Migros：Hofmattstrasse 12，距火车站步行约5分钟", "营业时间因星期和季节而异，周日及节假日请提前确认。"],
        },
      },
      {
        id: "pharmacy", places: ["amavita"], sources: ["amavita"],
        title: { en: "Pharmacy", de: "Apotheke", ja: "薬局", zh: "药店" },
        lines: {
          en: ["Amavita Pharmacy: Bahnhofstrasse 17.", "Usually Mon–Sat 8:30–18:30 (check the latest hours).", "Emergency: 144 (ambulance), 112 (general emergency)."],
          de: ["Amavita Apotheke: Bahnhofstrasse 17.", "In der Regel Mo–Sa 8.30–18.30 Uhr (aktuelle Zeiten prüfen).", "Notfall: 144 (Ambulanz), 112 (allgemeiner Notruf)."],
          ja: ["薬局 Amavita：バーンホフ通り17", "通常は月〜土曜 8:30〜18:30 です（最新の営業時間を確認してください）。", "緊急時の電話番号：144（救急車）、112（緊急通報）"],
          zh: ["Amavita药店：Bahnhofstrasse 17", "通常周一至周六 8:30–18:30（请确认最新营业时间）", "紧急情况：144（救护车）、112（紧急求助）"],
        },
      },
    ],
  },
];

// よくある質問（現地インタビューで多かった質問をもとに作成）
const FAQ = [
  { goto: "station",
    q: { en: "How do I get to the station?", de: "Wie komme ich zum Bahnhof?", ja: "駅への行き方を教えてください。", zh: "怎么去火车站？" },
    a: { en: "Zermatt Station is at the north end of the village, at the start of Bahnhofstrasse. The front desk can show you the way from the hotel.",
         de: "Der Bahnhof liegt am nördlichen Dorfrand, am Anfang der Bahnhofstrasse. Die Rezeption zeigt Ihnen gerne den Weg.",
         ja: "ツェルマット駅は村の北側、メイン通り（バーンホフ通り）の北の端にあります。ホテルからの道順はフロントでご案内します。",
         zh: "采尔马特火车站位于村子北端、Bahnhofstrasse的起点。从酒店出发的路线可咨询前台。" } },
  { goto: "threeways",
    q: { en: "How can I go up the mountain?", de: "Wie komme ich auf den Berg?", ja: "山の上へはどうやって行けますか？", zh: "怎样上山？" },
    a: { en: "There are 3 ways: the Gornergrat Railway, the Sunnegga funicular, and the gondola at the village end. Each goes to a different place.",
         de: "Es gibt 3 Möglichkeiten: Gornergrat Bahn, Sunnegga-Standseilbahn und die Gondelbahn am Dorfende. Jede fährt an einen anderen Ort.",
         ja: "登山鉄道・ケーブルカー・ゴンドラの3つの方法があり、それぞれ行き先が違います。ゴルナーグラートへは登山鉄道、スネガへはケーブルカー、マッターホルン・グレッシャー・パラダイスへはゴンドラで行きます。",
         zh: "有3种方式：戈尔内格拉特铁路、苏内加地下缆车、村子南端的缆车。目的地各不相同。" } },
  { goto: "threeways",
    q: { en: "Where are the stations?", de: "Wo sind die Talstationen?", ja: "乗り場はどこにありますか？", zh: "乘车站在哪里？" },
    a: { en: "Gornergrat Railway: across from the station. Sunnegga: by the river, 7–10 min walk. Gondola: south end of the village, 15–20 min walk.",
         de: "Gornergrat Bahn: gegenüber dem Bahnhof. Sunnegga: am Fluss, 7–10 Min. zu Fuss. Gondelbahn: südliches Dorfende, 15–20 Min. zu Fuss.",
         ja: "ゴルナーグラート鉄道は駅の向かい、スネガ行きのケーブルカーは川沿い（駅から徒歩約7〜10分）、ゴンドラは村の南端（徒歩約15〜20分）にあります。",
         zh: "戈尔内格拉特铁路：火车站对面。苏内加：河边，步行7至10分钟。缆车：村子南端，步行15至20分钟。" } },
  { goto: "ebus",
    q: { en: "How do I use the free bus?", de: "Wie benutze ich den Gratisbus?", ja: "無料バスの乗り方を教えてください。", zh: "免费巴士怎么乘坐？" },
    a: { en: "Just get on at a bus stop – no ticket needed. The green line goes to the gondola at the village end, the red line to Winkelmatten.",
         de: "Einfach an der Haltestelle einsteigen – kein Ticket nötig. Die grüne Linie fährt zur Gondelbahn am Dorfende, die rote nach Winkelmatten.",
         ja: "バス停から乗るだけで、切符は必要ありません。グリーンラインは村の南端のゴンドラ乗り場まで、レッドラインはヴィンケルマッテン地区まで行きます。",
         zh: "在车站直接上车即可，无需车票。绿线开往村子南端的缆车站，红线开往Winkelmatten。" } },
  { goto: "restaurants",
    q: { en: "Are there restaurants nearby?", de: "Gibt es Restaurants in der Nähe?", ja: "近くにレストランはありますか？", zh: "附近有餐厅吗？" },
    a: { en: "Yes, many, mostly along Bahnhofstrasse – Swiss (fondue, raclette), Italian, Japanese and Chinese. See the restaurant page for the map.",
         de: "Ja, viele, vor allem an der Bahnhofstrasse – Schweizer Küche (Fondue, Raclette), italienisch, japanisch und chinesisch. Die Karte finden Sie auf der Restaurant-Seite.",
         ja: "メイン通り沿いを中心にたくさんあります。スイス料理（チーズフォンデュ、ラクレット）のほか、イタリア料理・日本料理・中華料理のお店もあります。場所は「レストラン」のページの地図で確認できます。",
         zh: "有很多，主要在Bahnhofstrasse沿线，有瑞士菜（奶酪火锅、拉克莱特）、意大利菜、日本料理和中餐。位置请看“餐厅”页面的地图。" } },
  { goto: "supermarket",
    q: { en: "Is there a supermarket or pharmacy nearby?", de: "Gibt es einen Supermarkt oder eine Apotheke in der Nähe?", ja: "近くにスーパーや薬局はありますか？", zh: "附近有超市或药店吗？" },
    a: { en: "Coop is in front of the station, Migros is on Hofmattstrasse, and Amavita Pharmacy is on Bahnhofstrasse.",
         de: "Coop beim Bahnhof, Migros an der Hofmattstrasse und die Amavita Apotheke an der Bahnhofstrasse.",
         ja: "駅前にスーパーのCoop、ホフマット通りにMigros、メイン通りに薬局のAmavitaがあります。",
         zh: "火车站前有Coop，Hofmattstrasse有Migros，Bahnhofstrasse有Amavita药店。" } },
  { goto: "village",
    q: { en: "What can I do around here?", de: "Was kann man hier unternehmen?", ja: "このあたりでは何ができますか？", zh: "附近可以做什么？" },
    a: { en: "Go up to a viewpoint (Gornergrat, Sunnegga, Glacier Paradise), or walk to the Kirchbrücke for the Matterhorn view, the old Hinterdorf area and the Matterhorn Museum.",
         de: "Auf einen Aussichtspunkt fahren (Gornergrat, Sunnegga, Glacier Paradise) oder zu Fuss zur Kirchbrücke mit Matterhornblick, ins Hinterdorf und ins Matterhorn Museum.",
         ja: "展望台（ゴルナーグラート、スネガ、マッターホルン・グレッシャー・パラダイス）に上がるほか、マッターホルンがよく見える教会橋、古い町並みが残るヒンタードルフ、マッターホルン博物館などを歩いて回れます。",
         zh: "可以登上观景台（戈尔内格拉特、苏内加、冰川天堂），或步行前往能看到马特洪峰的教堂桥、Hinterdorf老村和马特洪峰博物馆。" } },
  { goto: "airport",
    q: { en: "How do I get to the airport?", de: "Wie komme ich zum Flughafen?", ja: "空港へはどうやって行けますか？", zh: "怎么去机场？" },
    a: { en: "By train, changing in Visp. About 3.5–4 hours to Zurich or Geneva Airport.",
         de: "Mit dem Zug, umsteigen in Visp. Bis Flughafen Zürich oder Genf ca. 3½–4 Stunden.",
         ja: "電車で行けます。フィスプ（Visp）で乗り換えて、チューリッヒ空港・ジュネーブ空港まで約3時間半〜4時間です。",
         zh: "乘火车在Visp换乘，到苏黎世或日内瓦机场约3.5至4小时。" } },
];
