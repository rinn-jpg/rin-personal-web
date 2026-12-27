// ============================================================
// 作品資料
// 要新增或修改作品，只要改這個檔案，不用動 HTML。
//
// 期末作品 WING IT（包含 week 8 的提案版）內容比較多，直接寫在 index.html。
//
// week   週次
// title  作品名稱
// intro  卡片上直接看得到的介紹
// more   按「更多說明」才會展開的文字（沒有就不用寫），每一項是一段
// assets 使用的素材（沒有就不用寫）
// link   作品連結
// doodle 塗鴉圖檔名（放在 images/doodles/）
// image  作品截圖路徑
// ============================================================
const works = [
  {
    week: 2,
    title: "chessboard",
    intro: "一個小人站在巨大的棋盤上，托著下巴，認真思考下一步。棋盤外的巨人沒有打算下棋，只是不斷擲出骰子，比小人還巨大的骰子從天而降，翻滾、碰撞，隨機落在棋盤上。",
    link: "https://play.unity.com/en/games/401fe386-96b5-4a63-aca7-c845246d0422/chessboard",
    doodle: "dice",
    image: "images/week02.jpg"
  },
  {
    week: 3,
    title: "in the Rain",
    intro: "政大日常：出門前看天氣，出門後看命。雨一直下，課還是要上。",
    link: "https://play-prod.struckd.com/api/v1/games/game/b7d250d2-029e-4ab7-94a1-2aee7e3e7c4e/build/latest/frame",
    doodle: "umbrella",
    image: "images/week03.jpg"
  },
  {
    week: 4,
    title: "再五分鐘就去寫",
    intro: "作業只需要專心 20 秒，卻怎麼也寫不完。",
    more: [
      "寫作業時連打掃都是一件有趣的事，每一次點擊左鍵，都是一次分心，打掃、躺上床……進度條只在書桌前才會前進。",
      "可以開聲音享受 lofi music。"
    ],
    link: "https://play-prod.struckd.com/api/v1/games/game/4a95535e-ae1b-4e00-84bf-e6f3cc79bad0/build/latest/frame",
    doodle: "homework",
    image: "images/week04.jpg"
  },
  {
    week: 5,
    title: "Fire",
    intro: "珍愛生命，遠離火源。想用不規則往上竄的線條表達火焰的感覺，滑鼠移到畫面上可以擾亂線條，但不能滅火。",
    link: "https://play.unity.com/en/games/64ceeb26-6412-4748-bb74-5947c3b9a80a/fire",
    doodle: "fire",
    image: "images/week05.jpg"
  },
  {
    week: 6,
    title: "企鵝滑行大賽",
    intro: "覺得企鵝走來走去太閒嗎，那就按下「空白鍵」開始滑行比賽吧！（有 bgm）",
    more: [
      "狀態區分成原地待機、走路、滑行。",
      "p.s. 直接用程式切換圖片達到 2D 動畫效果，所以沒用到 animator 功能。"
    ],
    assets: [
      { name: "Pixel Penguin 32x32 Asset Pack", url: "https://legends-games.itch.io/pixel-penguin-32x32-asset-pack" }
    ],
    link: "https://play.unity.com/en/games/9884eb75-4675-48c7-a60e-cfc545080d9f/penguinrace",
    doodle: "penguin",
    image: "images/week06.jpg"
  },
  {
    week: 7,
    title: "花",
    intro: "靈感來源自普普藝術開創者 Warhol 的作品。格線排列的花朵，從有序到無序的過程，點按左鍵可以生成新的圖案。",
    more: [
      "三層架構：WarholGrid 管格線，FlowerCell 排花瓣與配色，Petal 以 Sprite 填色、LineRenderer 描邊。"
    ],
    link: "https://play.unity.com/en/games/bdc55b12-f566-4d07-a5cc-d3fd535d67ca/flower",
    doodle: "flower",
    image: "images/week07.jpg"
  },
  {
    week: 9,
    title: "Cell",
    intro: "以幾何細胞層層遞迴、交疊與變化，形成對稱而繽紛的圖樣，按下空白鍵即可重置，生成新的細胞構成。",
    link: "https://play.unity.com/en/games/1bbb3506-4ff4-4274-9cf3-49367690cb22/cell",
    doodle: "cell",
    image: "images/week09.jpg"
  },
  {
    week: 10,
    title: "ColorAnalysis",
    intro: "點擊物件、拉動滑桿來解析物體顏色。",
    more: [
      "（縮圖是我的理想結果，顯然是有很大的差距）"
    ],
    assets: [
      { name: "Vehicle", url: "https://assetstore.unity.com/packages/3d/vehicles/land/low-poly-vehicle-starter-pack-407734" },
      { name: "Tree", url: "https://assetstore.unity.com/packages/3d/environments/free-small-low-poly-pack-126205" },
      { name: "Goblin", url: "https://assetstore.unity.com/packages/3d/characters/creatures/lowpo-low-poly-goblin-pack-free-sample-332200" }
    ],
    link: "https://play.unity.com/en/games/d7a70fa4-c941-4b5c-8d27-96c4ad58ad58/coloranalysis",
    doodle: "tree",
    image: "images/week10.jpg"
  },
  {
    week: 12,
    title: "cube",
    intro: "以 Unity Shader Graph 製作 Dissolve 溶解特效，讓黃色方塊像素般碎裂、逐漸消散。",
    more: [
      "以噪聲貼圖搭配 Alpha Clip。拖動畫面下方的 Scale、Edge、Dissolve 滑桿，即時調整噪點大小、邊緣寬度與溶解程度。"
    ],
    link: "https://play.unity.com/en/games/c54ac444-4a3f-401f-bf48-dbe4f5a2185b/cube",
    doodle: "cube",
    image: "images/week12.jpg"
  },
  {
    week: 13,
    title: "水寫布",
    intro: "本次作業主要是想透過 shader 模擬書法水寫布的感覺。",
    more: [
      "Brush Size（筆刷大小）：控制筆觸的粗細。值越大，畫出來的線越粗，模擬的是毛筆大小。另外因為有速度壓感模擬，畫慢的時候筆觸會自動變粗變深，畫快會變細變淡。",
      "Diffusion Rate（暈開強度）：控制水在布上往外擴散的程度。值越高，筆跡邊緣暈開越明顯、越快，就像水量太多時墨跡會糊開。設成 0 就完全不暈開，筆跡邊緣很銳利。",
      "Evaporation（消退速度）：控制水乾掉的速度。值越高，筆跡越快消失，模擬的是環境溫度高、水蒸發快的情況。值越低，筆跡停留越久才慢慢淡掉。"
    ],
    link: "https://play.unity.com/en/games/5aa13e68-5b17-47e9-8d95-76690748207d/5rc05ar5bid",
    doodle: "brush",
    image: "images/week13.jpg"
  }
];
