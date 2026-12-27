// ============================================================
// 這個檔案做三件事：
//   1. 把 works.js 的資料變成作品卡片
//   2. 在首頁標題周圍放上可以點的塗鴉
//   3. 捲動時，讓大笨鳥身後留下腳印
// ============================================================


// ---------- 1. 作品卡片 ----------

// 把一件作品的資料變成一段 HTML 文字
function createCard(work) {
  // 「更多說明」裡的文字和素材連結，沒有資料就是空的
  const paragraphs = (work.more || []).map(text => `<p>${text}</p>`).join("");
  const assetLinks = (work.assets || [])
    .map(asset => `<a href="${asset.url}" target="_blank" rel="noopener">${asset.name}</a>`)
    .join("、");
  const assets = assetLinks ? `<p>素材：${assetLinks}</p>` : "";

  // <details> 是 HTML 內建的展開／收合功能，不用另外寫程式
  let more = "";
  if (paragraphs || assets) {
    more = `<details><summary>更多說明</summary>${paragraphs}${assets}</details>`;
  }

  return `
    <article class="card" id="week-${work.week}">
      <div class="card-picture">
        <img class="card-photo" src="${work.image}" alt="${work.title} 的畫面" loading="lazy">
        <img class="card-doodle" src="images/doodles/${work.doodle}.svg" alt="">
      </div>
      <div class="card-text">
        <p class="week">week ${work.week}</p>
        <h3>${work.title}</h3>
        <p>${work.intro}</p>
        ${more}
        <a class="play" href="${work.link}" target="_blank" rel="noopener" aria-label="開始玩 ${work.title}">開始玩</a>
      </div>
    </article>`;
}

const cards = document.getElementById("cards");
cards.innerHTML = works.map(createCard).join("");

// 每張卡片往下錯開一列，左右交錯排在馬路兩邊（位置在 CSS 的 .card 設定）
[...cards.children].forEach((card, index) => {
  card.style.setProperty("--row", index + 1);
});

// 作品數量 = 每週作品 + 期末的 WING IT
document.getElementById("work-count").textContent = works.length + 1;


// ---------- 2. 首頁塗鴉 ----------

// 每個塗鴉都是一個連結，位置在 CSS 的 .doodle 設定
const heroDoodles = document.getElementById("hero-doodles");
heroDoodles.innerHTML = works.map(work => `
  <a class="doodle doodle-${work.doodle}" href="#week-${work.week}" title="${work.title}">
    <img src="images/doodles/${work.doodle}.svg" alt="${work.title}">
  </a>`).join("");

// 大笨鳥不在每週作品裡，另外加上去，點了會跳到 WING IT
heroDoodles.innerHTML += `
  <a class="doodle doodle-bird" href="#wing-it" title="WING IT">
    <img src="images/doodles/bird.svg" alt="WING IT">
  </a>`;


// ---------- 3. 大笨鳥的腳印 ----------

const walker = document.getElementById("walker");
const tracks = document.getElementById("tracks");

// 大笨鳥用 CSS 的 position: sticky 停在畫面中間，
// 所以捲動時牠在馬路上的位置會改變，腳印的長度就等於牠走過的距離
function updateTracks() {
  tracks.style.height = walker.offsetTop + "px";
}

window.addEventListener("scroll", updateTracks);
window.addEventListener("resize", updateTracks);
updateTracks();
