const grid = document.getElementById("grid");
const filters = document.getElementById("filters");
const search = document.getElementById("search");
const count = document.getElementById("count");
const empty = document.getElementById("empty");

let activeCategory = "All";
const categories = ["All", ...new Set(BOOKS.map(b => b.category))];

// Each category gets its own colour for automatic covers
const palette = ["#1f4e46", "#6b4a2b", "#2e3f5c", "#5b2f3d", "#3f5b2f", "#4a3a63"];
const colorFor = cat => palette[categories.indexOf(cat) % palette.length];

function makeButtons() {
  filters.innerHTML = "";
  categories.forEach(cat => {
    const btn = document.createElement("button");
    btn.textContent = cat;
    btn.className = cat === activeCategory ? "chip active" : "chip";
    btn.onclick = () => { activeCategory = cat; makeButtons(); render(); };
    filters.appendChild(btn);
  });
}

function cardFor(book) {
  const a = document.createElement("a");
  a.className = "book";
  a.href = book.link;
  a.target = "_blank";
  a.rel = "noopener";
  a.setAttribute("aria-label", "Open " + book.title);

  const cover = document.createElement("div");
  cover.className = "cover";
  if (book.cover) {
    const img = document.createElement("img");
    img.src = book.cover;
    img.alt = "Cover of " + book.title;
    img.loading = "lazy";
    cover.appendChild(img);
  } else {
    cover.classList.add("auto");
    cover.style.background = colorFor(book.category);
    cover.innerHTML = "<span></span><strong></strong>";
    cover.querySelector("strong").textContent = book.title;
    cover.querySelector("span").textContent = book.category;
  }

  const info = document.createElement("div");
  info.className = "info";
  const h = document.createElement("h2");
  h.textContent = book.title;
  const p = document.createElement("p");
  p.textContent = book.author || book.category;
  info.append(h, p);

  a.append(cover, info);
  return a;
}

function render() {
  const q = search.value.trim().toLowerCase();
  const list = BOOKS.filter(b =>
    (activeCategory === "All" || b.category === activeCategory) &&
    (b.title + " " + b.author).toLowerCase().includes(q)
  );
  grid.innerHTML = "";
  list.forEach(b => grid.appendChild(cardFor(b)));
  count.textContent = list.length + (list.length === 1 ? " book" : " books");
  empty.hidden = list.length > 0;
}

search.addEventListener("input", render);
makeButtons();
render();
  
