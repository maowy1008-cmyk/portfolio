const totalPages = 48;
const insertedPages = 32;
const portfolio = document.querySelector(".portfolio");
const backToTop = document.querySelector(".back-to-top");
const contentsItems = [
  {
    number: "1",
    title: "飞猪出海-eSIM",
    lines: ["/前期调研与分析/", "/全链路设计/", "/多端适配/"],
    symbol: "flower",
    targetPage: 5,
  },
  {
    number: "2",
    title: "AI探索",
    lines: ["/规范自动映射插件/", "/商品详情本地化工具/"],
    symbol: "burst",
    targetPage: 26,
  },
  {
    number: "3",
    title: "Temu-校园大使",
    lines: ["/前期调研与分析/", "/APP设计/", "/Web设计/"],
    symbol: "spark",
    targetPage: 36,
  },
  {
    number: "4",
    title: "一些日常总结",
    lines: ["/更多尝试/", "/3D练习/"],
    symbol: "sun",
    targetPage: 70,
  },
];

function createContentsPage() {
  const section = document.createElement("section");
  section.className = "contents-page page";
  section.setAttribute("aria-label", "目录");

  const title = document.createElement("h1");
  title.textContent = "Contents";
  section.append(title);

  const grid = document.createElement("div");
  grid.className = "contents-grid";

  contentsItems.forEach((item) => {
    const card = document.createElement("button");
    card.className = "contents-card";
    card.type = "button";
    card.setAttribute("aria-label", item.title);
    card.dataset.targetPage = item.targetPage;
    card.innerHTML = `
      <span class="contents-number">${item.number}</span>
      <span class="contents-main">
        <strong>${item.title}</strong>
        <span class="contents-lines">${item.lines.map((line) => `<em>${line}</em>`).join("")}</span>
      </span>
      <span class="contents-icon">
        <span class="contents-symbol contents-symbol-${item.symbol}" aria-hidden="true"></span>
      </span>
    `;
    grid.append(card);
  });

  section.append(grid);
  return section;
}

function createImagePage({ id, src, alt, width = 3840, height = 2160, eager = false }) {
  const section = document.createElement("section");
  section.className = "page";
  section.id = id;

  const image = document.createElement("img");
  image.src = src;
  image.alt = alt;
  image.width = width;
  image.height = height;
  image.decoding = "async";
  image.loading = eager ? "eager" : "lazy";
  image.fetchPriority = eager ? "high" : "auto";

  section.append(image);
  return section;
}

function createAnimatedP24Page() {
  const section = document.createElement("section");
  section.className = "page animated-p24";
  section.id = "portfolio-2-page-21";

  section.innerHTML = `
    <img
      src="./assets/pdf-inserts/p24-bg-2246.webp"
      alt="2.0 作品集第 21 页"
      width="1920"
      height="1080"
      decoding="async"
      loading="lazy"
    />
    <img
      class="p24-gif p24-gif-sale"
      src="./assets/gif-overlays/p24-sale.gif"
      alt=""
      aria-hidden="true"
    />
    <img
      class="p24-gif p24-gif-travel"
      src="./assets/gif-overlays/p24-travel.gif"
      alt=""
      aria-hidden="true"
    />
    <img
      class="p24-gif p24-gif-box"
      src="./assets/gif-overlays/p24-box.gif"
      alt=""
      aria-hidden="true"
    />
  `;

  return section;
}

function createPdfInsertPage() {
  return createImagePage({
    id: "page-44-45-insert",
    src: "./assets/pdf-inserts/p44-45-2247.webp",
    alt: "插入页面",
    width: 1920,
    height: 1080,
  });
}

function appendInsertedPages() {
  for (let page = 1; page <= insertedPages; page += 1) {
    if (page === 21) {
      portfolio.append(createAnimatedP24Page());
      continue;
    }

    portfolio.append(
      createImagePage({
        id: `portfolio-2-page-${String(page).padStart(2, "0")}`,
        src: `./assets/portfolio-2-pages-webp/page-${String(page).padStart(2, "0")}.webp`,
        alt: `2.0 作品集第 ${page} 页`,
        width: 1920,
        height: 1080,
      }),
    );

    if (page === 31) {
      portfolio.append(createPdfInsertPage());
    }
  }
}

for (let page = 1; page <= totalPages; page += 1) {
  portfolio.append(
    createImagePage({
      id: `page-${String(page).padStart(2, "0")}`,
      src: `./assets/portfolio-pages/page-${String(page).padStart(2, "0")}.webp`,
      alt: `作品集第 ${page} 页`,
      eager: page <= 2,
    }),
  );

  if (page === 2) {
    portfolio.append(createContentsPage());
    appendInsertedPages();
  }

}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
);

document.querySelectorAll(".page").forEach((page) => observer.observe(page));

document.querySelectorAll(".contents-card").forEach((card) => {
  card.addEventListener("click", () => {
    const targetIndex = Number(card.dataset.targetPage) - 1;
    const target = document.querySelectorAll(".page")[targetIndex];

    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

backToTop.addEventListener("click", () => {
  document.querySelector(".page").scrollIntoView({ behavior: "smooth", block: "start" });
});

window.addEventListener(
  "scroll",
  () => {
    backToTop.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.8);
  },
  { passive: true },
);
