/* =========================================================
   座位查詢資料 ─ 只要改這個檔案
   ---------------------------------------------------------
   guests：每位賓客一行
     name      姓名（查詢比對用）
     table     桌號（要跟下面 tables 的 no 對得上；主桌寫 "主桌"）
     seats     幫他保留幾個位子（含攜伴、小孩），預設 1
     kidChairs 嬰兒椅幾張（不佔位，另外標）
     veg       素食幾份
     note      同名、部分比對時列在選單上幫忙分辨（稱謂）
     aliases   其他叫法（小名、英文名），輸入這些也查得到
   ---------------------------------------------------------
   名單來源：○○飯店\婚宴座位表.xlsx「座位明細」（2026/12/11b 版）
   「XX老婆／XX-小孩」這類代稱併進 XX 的 seats，不另列
   ========================================================= */
window.SEAT_DATA = {

  openAt: "2026-12-05T12:00:00+08:00",   // 這個時間以前只顯示倒數；網址加 ?preview=1 可提前看
  showTablemates: true,   // 桌面上要不要顯示同桌的人名
  freeSeating: true,      // true = 同桌自由入座（畫面會註明桌卡只是示意）

  guests: [
    // ── 主桌 ──
    { name: "謝志麗", table: "主桌", seats: 1, note: "新郎" },
    { name: "饒承", table: "主桌", seats: 1, note: "新娘" },
    { name: "施美宥", table: "主桌", seats: 1, note: "爸爸" },
    { name: "柳宇宏", table: "主桌", seats: 1, note: "媽媽" },
    { name: "劉子芬", table: "主桌", seats: 1, note: "阿伯" },
    { name: "官如玲", table: "主桌", seats: 1, note: "伯母" },
    { name: "藍金昱", table: "主桌", seats: 1, note: "大舅舅" },
    { name: "藍芷冠", table: "主桌", seats: 1, note: "二舅舅" },
    { name: "譚麗雄", table: "主桌", seats: 1, note: "岳父" },
    { name: "林沛若", table: "主桌", seats: 1, note: "岳母" },
    // ── 1 桌 ──
    { name: "何任俊", table: 1, seats: 1, note: "二姨丈" },
    { name: "程柏娥", table: 1, seats: 1, note: "二阿姨" },
    { name: "朱宇翰", table: 1, seats: 1, note: "表哥" },
    { name: "丁芷金", table: 1, seats: 1, note: "大阿姨" },
    { name: "姚品書", table: 1, seats: 1, note: "表姊" },
    { name: "俞華怡", table: 1, seats: 1, note: "表姊" },
    { name: "唐謝娥志", table: 1, seats: 1, note: "外婆" },
    { name: "田美梅", table: 1, seats: 1, note: "爸媽朋友" },
    { name: "蔡明華", table: 1, seats: 1, note: "爸媽朋友" },
    // ── 2 桌 ──
    { name: "温明", table: 2, seats: 1, note: "新娘姊姊" },
    { name: "伍宇志", table: 2, seats: 1, note: "新娘姊夫" },
    { name: "乾媽", table: 2, seats: 1, note: "新娘乾媽" },
    { name: "樂樂", table: 2, seats: 1, note: "新娘乾媽姪子" },
    { name: "樂樂媽媽", table: 2, seats: 1, note: "新娘乾媽家人" },
    { name: "蕭華芬", table: 2, seats: 3, note: "阿姨" },
    { name: "古辰娥", table: 2, seats: 1, note: "嬸婆" },
    { name: "彭明淑", table: 2, seats: 1, note: "叔公" },
    // ── 3 桌 ──
    { name: "唐妤月", table: 3, seats: 1, note: "堂哥" },
    { name: "蔡任志", table: 3, seats: 1, note: "堂哥" },
    { name: "胡子柏", table: 3, seats: 1, kidChairs: 1, note: "堂姊" },
    { name: "顧月文", table: 3, seats: 1, note: "叔叔" },
    { name: "蕭子婷", table: 3, seats: 1, note: "阿伯" },
    { name: "黃宥", table: 3, seats: 1, note: "伯母" },
    { name: "李軒娥", table: 3, seats: 1, note: "表哥" },
    { name: "鄧美安", table: 3, seats: 1, note: "表嫂" },
    { name: "巫麗任", table: 3, seats: 1, note: "嬸婆" },
    { name: "紀宥建", table: 3, seats: 1, note: "弟弟" },
    // ── 4 桌 ──
    { name: "詹書廷", table: 4, seats: 1, note: "大舅媽" },
    { name: "温德明", table: 4, seats: 1, note: "二舅媽" },
    { name: "譚華恩", table: 4, seats: 2, kidChairs: 2, note: "表弟" },
    { name: "盧睿宥", table: 4, seats: 2, note: "表妹" },
    { name: "卓若書", table: 4, seats: 2, note: "表妹" },
    // ── 5 桌 ──
    { name: "洪晴梅", table: 5, seats: 1, note: "大姑姑" },
    { name: "沈任廷", table: 5, seats: 1, note: "表哥" },
    { name: "鄒睿晴", table: 5, seats: 1, note: "表姪" },
    { name: "韓冠品", table: 5, seats: 1, note: "表姪" },
    { name: "傅辰月", table: 5, seats: 1, note: "表嫂" },
    { name: "柳巫妍鳳", table: 5, seats: 1, note: "奶奶" },
    { name: "卓辰傑", table: 5, seats: 1, note: "叔叔" },
    { name: "龔詩恩", table: 5, seats: 1, note: "嬸嬸" },
    { name: "梁麗妍", table: 5, seats: 1, note: "堂妹" },
    // ── 6 桌 ──
    { name: "蘆洲舅公", table: 6, seats: 10, note: "舅公", aliases: ["舅公"] },
    // ── 7 桌 ──
    { name: "曹華明", table: 7, seats: 1, note: "姑姑" },
    { name: "徐美志", table: 7, seats: 1, note: "姑丈" },
    { name: "趙宏宥", table: 7, seats: 1, note: "姑姑" },
    { name: "杜瑜宇", table: 7, seats: 1, note: "姑姑女兒" },
    { name: "蔣承娥", table: 7, seats: 1, note: "爸媽朋友" },
    { name: "莊若婷", table: 7, seats: 1, note: "爸媽朋友" },
    { name: "曹廷春", table: 7, seats: 1, note: "爸媽朋友" },
    { name: "田睿妤", table: 7, seats: 1, note: "爸媽朋友" },
    { name: "袁小弟", table: 7, seats: 1, note: "爸媽朋友" },
    { name: "阮花語", table: 7, seats: 1, veg: 1, note: "雷佳涵女兒" },
    // ── 8 桌 ──
    { name: "何雅雄", table: 8, seats: 1, note: "爸媽朋友" },
    { name: "俞如花", table: 8, seats: 1, note: "爸媽朋友" },
    { name: "廖承金", table: 8, seats: 1, note: "爸媽朋友" },
    { name: "廖語建", table: 8, seats: 1, note: "爸媽朋友" },
    { name: "孫娥若", table: 8, seats: 1, note: "爸媽朋友" },
    { name: "宋穎華", table: 8, seats: 1, note: "爸媽朋友" },
    { name: "余志詩", table: 8, seats: 1, note: "爸媽朋友" },
    { name: "鐘英任", table: 8, seats: 1, note: "爸媽朋友" },
    { name: "伍如安", table: 8, seats: 1, note: "爸媽朋友" },
    { name: "傅怡明", table: 8, seats: 1, note: "爸媽朋友" },
    // ── 9 桌 ──
    { name: "馬豪美", table: 9, seats: 1, note: "新郎同學" },
    { name: "彭任語", table: 9, seats: 1, note: "同學家屬" },
    { name: "龔書翰", table: 9, seats: 1, note: "新郎同學" },
    { name: "蕭恩昱", table: 9, seats: 1, note: "新郎同學" },
    { name: "陸芬建", table: 9, seats: 2, note: "新郎同學" },
    { name: "錢翰如", table: 9, seats: 1, note: "新郎同學" },
    { name: "宋欣睿", table: 9, seats: 1, note: "同學家屬" },
    { name: "藍金淑", table: 9, seats: 1, note: "新郎同學" },
    { name: "劉芷廷", table: 9, seats: 1, note: "同學家屬" },
    // ── 10 桌 ──
    { name: "盧梅鳳", table: 10, seats: 2, note: "新娘同事" },
    { name: "錢玲怡", table: 10, seats: 2, note: "新娘同事" },
    { name: "施芷淑", table: 10, seats: 2, note: "新娘同事" },
    { name: "白鳳麗", table: 10, seats: 2, note: "新娘同事" },
    // ── 11 桌 ──
    { name: "賴如彤", table: 11, seats: 1, note: "新郎同學" },
    { name: "游美任", table: 11, seats: 1, note: "同學家屬" },
    { name: "李彤恩", table: 11, seats: 2, note: "新郎同學" },
    { name: "李若詩", table: 11, seats: 1, note: "新郎同學" },
    { name: "任月如", table: 11, seats: 2, note: "新郎同學" },
    { name: "姜華雅", table: 11, seats: 3, note: "新郎同學" },
    // ── 12 桌 ──
    { name: "彭芷月", table: 12, seats: 1, note: "新郎同事" },
    { name: "戴若玉", table: 12, seats: 3, note: "新郎同事" },
    { name: "方英彤", table: 12, seats: 2, note: "新郎同事" },
    { name: "莊麗語", table: 12, seats: 2, note: "新郎同事" },
    { name: "石任俊", table: 12, seats: 1, note: "新郎同事" },
    // ── 13 桌 ──
    { name: "章花麗", table: 13, seats: 1, note: "新郎同事" },
    { name: "嚴志廷", table: 13, seats: 1, note: "新郎同事" },
    { name: "孫明語", table: 13, seats: 1, note: "新郎同事" },
    { name: "官花語", table: 13, seats: 1, note: "新郎同事" },
    { name: "官文翰", table: 13, seats: 2, note: "新郎同事" },
    { name: "秦建淑", table: 13, seats: 1, note: "新郎同事" },
    { name: "韓穎承", table: 13, seats: 2, kidChairs: 1, note: "新郎同事" },
    { name: "顏文麗", table: 13, seats: 1, note: "新郎同事" },
    // ── 14 桌 ──
    { name: "謝彥妤", table: 14, seats: 1, note: "新郎同事" },
    { name: "邱鳳雅", table: 14, seats: 1, note: "同事家屬" },
    { name: "范睿明", table: 14, seats: 2, note: "新郎同事" },
    { name: "史芬花", table: 14, seats: 1, note: "新郎同事" },
    { name: "詹玲承", table: 14, seats: 3, note: "新郎同事" },
    { name: "馮秀婷", table: 14, seats: 2, note: "新郎同事" },
    // ── 15 桌 ──
    { name: "譚秀豪", table: 15, seats: 1, note: "新郎同事" },
    { name: "陸子", table: 15, seats: 1, note: "同事家屬" },
    { name: "黎志軒", table: 15, seats: 1, note: "同事家屬" },
    { name: "張傑雅", table: 15, seats: 1, note: "新郎同事" },
    { name: "吳秀妍", table: 15, seats: 1, note: "新郎同事" },
    { name: "葉雅雄", table: 15, seats: 1, note: "新郎同事" },
    { name: "簡書安", table: 15, seats: 3, note: "新郎同事" },
    // ── 16 桌 ──
    { name: "蘇華如", table: 16, seats: 1, note: "新郎同事" },
    { name: "董金恩", table: 16, seats: 2, note: "新郎同事" },
    { name: "邱德玉", table: 16, seats: 1, note: "新郎同事" },
    { name: "林妍宥", table: 16, seats: 1, note: "新郎同事" },
    { name: "譚豪麗", table: 16, seats: 1, note: "同事家屬" },
    { name: "鄒妤花", table: 16, seats: 1, note: "新郎同事" },
    { name: "翁淑明", table: 16, seats: 1, note: "新郎同事" },
    { name: "夏安梅", table: 16, seats: 2, note: "新郎同事" },
    // ── 17 桌 ──
    { name: "毛辰彤", table: 17, seats: 2, note: "新郎同事" },
    { name: "邵冠雄", table: 17, seats: 1, note: "新郎同事" },
    { name: "鄧如麗", table: 17, seats: 2, kidChairs: 1, veg: 2, note: "新郎同事" },
    { name: "袁語秀", table: 17, seats: 1, note: "新郎同事" },
    { name: "袁晴花", table: 17, seats: 2, note: "新郎同事" },
    { name: "李志傑", table: 17, seats: 1, note: "新郎同事" },
    { name: "馬軒秀", table: 17, seats: 1, note: "新郎同事" }
  ],

  /* ---------------------------------------------------------
     會場平面圖：○○ 6F ○○廳（照飯店桌次圖等比例換算）
     畫布 351 × 520。x 往右、y 往下；舞台在左牆，入口在下方
     room    牆的範圍
     runway  7 字型走道（從入口直上，到主桌前往左轉）
     spine   阿狗走的主線：從門口往上，依序經過的點
     tables  label 是桌名（查到時跟桌號一起顯示）；r 不填就用 tableR
     --------------------------------------------------------- */
  plan: {
    w: 351, h: 520,
    room:   { x: 12, y: 12, w: 327, h: 474 },
    stage:  { x: 12, y: 178, w: 39, h: 127, label: "舞台" },
    runway: [[140, 235], [211, 235], [211, 475], [188, 475], [188, 258], [140, 258]],
    doors:  [{ x: 126, w: 52 }, { x: 180, w: 52 }],
    door:   { label: "入口" },
    spine:  [[199, 498], [199, 228], [210, 216], [210, 20]],
    aisleX: 199,          // 走道中心線：桌子在這條線左邊的，阿狗停在桌子右側
    tableR: 22,
    seatsPerTable: 10,
    tables: [
      { no: "主桌", x: 95,  y: 237, r: 34 },
      { no: 1,  x: 129, y: 50,  label: "親友桌" },
      { no: 2,  x: 86,  y: 102, label: "親友桌" },
      { no: 3,  x: 175, y: 102, label: "親友桌" },
      { no: 4,  x: 155, y: 319, label: "親友桌" },
      { no: 5,  x: 89,  y: 367, label: "親友桌" },
      { no: 6,  x: 155, y: 401, label: "親友桌" },
      { no: 7,  x: 246, y: 50,  label: "爸媽好友" },
      { no: 8,  x: 308, y: 79,  label: "爸媽好友" },
      { no: 9,  x: 246, y: 121, label: "大學" },
      { no: 10, x: 308, y: 155, label: "盟立" },
      { no: 11, x: 246, y: 196, label: "大學／碩士" },
      { no: 12, x: 308, y: 235, label: "迅得" },
      { no: 13, x: 246, y: 268, label: "迅得" },
      { no: 14, x: 308, y: 310, label: "迅得" },
      { no: 15, x: 246, y: 343, label: "台達" },
      { no: 16, x: 308, y: 387, label: "迅得" },
      { no: 17, x: 246, y: 419, label: "台達" },
      { no: 18, x: 315, y: 446, r: 16, label: "預備桌", spare: true }   // 預備桌：虛線、不畫椅子，目前沒人
    ]
  }
};
