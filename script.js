// ─── OPEN LIBRARY API ───
const OL_API = 'https://openlibrary.org';
const OL_COVERS = 'https://covers.openlibrary.org/b';

function olCoverUrl(olid, size = 'M') {
  return `${OL_COVERS}/olid/${olid}-${size}.jpg`;
}
function olCoverByIsbn(isbn, size = 'M') {
  return `${OL_COVERS}/isbn/${isbn}-${size}.jpg`;
}
function olCoverById(coverId, size = 'M') {
  return `${OL_COVERS}/id/${coverId}-${size}.jpg`;
}

async function searchOpenLibrary(query, limit = 12) {
  try {
    const r = await fetch(`${OL_API}/search.json?q=${encodeURIComponent(query)}&limit=${limit}&fields=key,title,author_name,cover_i,first_publish_year,subject,isbn,ia`);
    const d = await r.json();
    return d.docs || [];
  } catch (e) { return []; }
}

async function getOLBookDetails(olKey) {
  try {
    const r = await fetch(`${OL_API}${olKey}.json`);
    return await r.json();
  } catch (e) { return null; }
}

// Convert OL result to our book format
function olDocToBook(doc, id) {
  const coverId = doc.cover_i;
  const cover = coverId ? olCoverById(coverId, 'M') : null;
  const isbn = doc.isbn?.[0] || null;
  return {
    id: id || ('ol_' + doc.key),
    olKey: doc.key,
    title: doc.title || 'Unknown Title',
    author: (doc.author_name || ['Unknown'])[0],
    cover: doc.cover || '📚',
    coverImg: cover,
    isbn: isbn,
    category: (doc.subject || ['General'])[0].split('—')[0].trim().split(',')[0].trim() || 'General',
    rating: 4.0 + Math.random() * 1,
    pages: doc.number_of_pages_median || 300,
    lang: 'English',
    year: doc.first_publish_year || 2000,
    desc: '',
    genre: (doc.subject || []).slice(0, 3),
    preview: !!(doc.ia && doc.ia.length),
    iaId: doc.ia?.[0] || null,
    content: '',
    isOL: true,
  };
}

// ─── STATIC DATA ───
const BOOKS = [
  {
    id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", cover: "📗", coverImg: null, isbn: "9780743273565", category: "Fiction", rating: 4.5, pages: 180, lang: "English", year: 1925, desc: "A portrait of the Jazz Age in all of its decadence and excess. Gatsby captures the spirit of the American dream and the cost of obsession.", genre: ["Fiction", "Classic"], preview: true, iaId: "thegreatgatsbybyf00fitz",
    content: `Chapter 1\n\nIn my younger and more vulnerable years my father gave me some advice that I've been turning over in my mind ever since.\n\n"Whenever you feel like criticizing anyone," he told me, "just remember that all the people in this world haven't had the advantages that you've had."\n\nHe didn't say any more, but we've always been unusually communicative in a reserved way, and I understood that he meant a great deal more than that. In consequence, I'm inclined to reserve all judgments, a habit that has opened up many curious natures to me and also made me the victim of not a few veteran bores.\n\nMy family have been prominent, well-to-do people in this Middle Western city for three generations. The Carraways are something of a clan, and we have a tradition that we're descended from the Dukes of Buccleuch, but the actual founder of my line was my grandfather's brother, who came here in fifty-one, sent a substitute to the Civil War, and started the wholesale hardware business that my father carries on today.\n\nI graduated from New Haven in 1915, just a quarter of a century after my father, and a little later I participated in that delayed Teutonic migration known as the Great War. I enjoyed the counter-raid so thoroughly that I came back restless. Instead of being the warm center of the world, the Middle West now seemed like the ragged edge of the universe — so I decided to go East and learn the bond business.`
  },
  {
    id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", cover: "📘", coverImg: null, isbn: "9780061120084", category: "Fiction", rating: 4.8, pages: 281, lang: "English", year: 1960, desc: "A gripping tale of racial injustice and the loss of innocence in the American South during the 1930s, seen through the eyes of young Scout Finch.", genre: ["Fiction", "Classic", "Drama"], preview: true, iaId: null,
    content: `Part One\n\nWhen he was nearly thirteen, my brother Jem got his arm badly broken at the elbow. When it healed, and Jem's fears of never being able to play football were assuaged, he was seldom self-conscious about his injury. His left arm was somewhat shorter than his right; when he stood or walked, the back of his hand was at right angles to his body, his thumb parallel to his thigh.\n\nWhen enough years had gone by to enable us to look back on them, we sometimes discussed the events leading to his accident. I maintain that the Ewells started it all, but Jem, who was four years my senior, said it started long before that. He said it began the summer Dill came to us, when Dill first gave us the idea of making Boo Radley come out.\n\nI said if he wanted to take a broad view of the thing, it really began with Andrew Jackson. If General Jackson hadn't run the Creeks up the creek, Simon Finch would never have paddled up the Alabama, and where would we be if he hadn't? We were far too old to settle an argument with a fist-fight, so we consulted Atticus. Our father said we were both right.`
  },
  {
    id: 3, title: "1984", author: "George Orwell", cover: "📕", coverImg: null, isbn: "9780451524935", category: "Science Fiction", rating: 4.7, pages: 328, lang: "English", year: 1949, desc: "A chilling dystopia where Big Brother watches every move and the Party controls all thought and memory. Winston Smith dares to rebel.", genre: ["Science Fiction", "Dystopia", "Classic"], preview: true, iaId: "1984bygeorgeorwell",
    content: `Part One\n\nIt was a bright cold day in April, and the clocks were striking thirteen. Winston Smith, his chin nuzzled into his breast in an effort to escape the vile wind, slipped quickly through the glass doors of Victory Mansions, though not quickly enough to prevent a swirl of gritty dust from entering along with him.\n\nThe hallway smelt of boiled cabbage and old rag mats. At one end of it a coloured poster, too large for the hallway, had been tacked to the wall. It depicted simply an enormous face, more than a metre wide: the face of a man of about forty-five, with a heavy black moustache and ruggedly handsome features. Winston made for the stairs. It was no use trying the lift. Even at the best of times it was seldom working, and at present the electric current was cut off during daylight hours. It was part of the economy drive in preparation for Hate Week.\n\nThe flat was seven flights up, and Winston, who was thirty-nine and had a varicose ulcer above his right ankle, went slowly, resting several times on the way. On each landing, opposite the lift-shaft, the poster with the enormous face gazed from the wall. It was one of those pictures which are so contrived that the eyes follow you about when you move. BIG BROTHER IS WATCHING YOU, the caption beneath it ran.`
  },
  {
    id: 4, title: "Pride and Prejudice", author: "Jane Austen", cover: "📙", coverImg: null, isbn: "9780141439518", category: "Romance", rating: 4.6, pages: 432, lang: "English", year: 1813, desc: "A witty and romantic tale of love and social standing in Regency-era England, following the spirited Elizabeth Bennet.", genre: ["Romance", "Classic", "Fiction"], preview: true, iaId: "prideandprejudice00aust_1",
    content: `Chapter 1\n\nIt is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.\n\nHowever little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered as the rightful property of some one or other of their daughters.\n\n"My dear Mr. Bennet," said his lady to him one day, "have you heard that Netherfield Park is let at last?"\n\nMr. Bennet replied that he had not.\n\n"But it is," returned she; "for Mrs. Long has just been here, and she told me all about it."\n\nMr. Bennet made no answer.\n\n"Do you not want to know who has taken it?" cried his wife impatiently.\n\n"You want to tell me, and I have no objection to hearing it."\n\nThis was invitation enough.`
  },
  {
    id: 5, title: "The Hobbit", author: "J.R.R. Tolkien", cover: "🏔️", coverImg: null, isbn: "9780618002214", category: "Fantasy", rating: 4.9, pages: 310, lang: "English", year: 1937, desc: "A fantastical adventure of Bilbo Baggins, a hobbit who embarks on a quest to reclaim a dwarf kingdom from the dragon Smaug.", genre: ["Fantasy", "Adventure"], preview: true, iaId: null,
    content: `Chapter 1: An Unexpected Party\n\nIn a hole in the ground there lived a hobbit. Not a nasty, dirty, wet hole, filled with the ends of worms and an oozy smell, nor yet a dry, bare, sandy hole with nothing in it to sit down on or to eat: it was a hobbit-hole, and that means comfort.\n\nIt had a perfectly round door like a porthole, painted green, with a shiny yellow brass knob in the exact middle. The door opened on to a tube-shaped hall like a tunnel: a very comfortable tunnel without smoke, with panelled walls, and floors tiled and carpeted, provided with polished chairs, and lots and lots of pegs for hats and coats — the hobbit was fond of visitors. The tunnel wound on and on, going fairly but not quite straight into the side of the hill — The Hill, as all the people for many miles round called it — and many little round doors opened out of it, first on one side and then on another.`
  },
  { id: 6, title: "Sapiens", author: "Yuval Noah Harari", cover: "🦴", coverImg: null, isbn: "9780062316097", category: "History", rating: 4.6, pages: 443, lang: "English", year: 2011, desc: "A brief history of humankind from the Stone Age through the twenty-first century, exploring how Homo sapiens came to dominate Earth.", genre: ["History", "Science", "Non-fiction"], preview: false, iaId: null, content: "" },
  { id: 7, title: "Atomic Habits", author: "James Clear", cover: "⚛️", coverImg: null, isbn: "9780735211292", category: "Self Help", rating: 4.7, pages: 320, lang: "English", year: 2018, desc: "An easy and proven way to build good habits and break bad ones using the science of tiny changes.", genre: ["Self Help", "Psychology"], preview: false, iaId: null, content: "" },
  { id: 8, title: "The Alchemist", author: "Paulo Coelho", cover: "🌅", coverImg: null, isbn: "9780062316097", category: "Fiction", rating: 4.5, pages: 197, lang: "English", year: 1988, desc: "A mystical story about Santiago, a shepherd boy who dreams of traveling the world in search of a worldly treasure.", genre: ["Fiction", "Spirituality"], preview: false, iaId: null, content: "" },
  { id: 9, title: "Dune", author: "Frank Herbert", cover: "🏜️", coverImg: null, isbn: "9780441172719", category: "Science Fiction", rating: 4.8, pages: 688, lang: "English", year: 1965, desc: "A saga of politics, religion, and ecology set in a far future interstellar empire on the desert planet Arrakis.", genre: ["Science Fiction", "Adventure"], preview: false, iaId: null, content: "" },
  { id: 10, title: "The Catcher in the Rye", author: "J.D. Salinger", cover: "📗", coverImg: null, isbn: "9780316769488", category: "Fiction", rating: 4.2, pages: 277, lang: "English", year: 1951, desc: "A story of teenage alienation and loss of innocence told through the memorable voice of Holden Caulfield.", genre: ["Fiction", "Classic"], preview: false, iaId: null, content: "" },
  { id: 11, title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling", cover: "⚡", coverImg: null, isbn: "9780590353403", category: "Fantasy", rating: 4.9, pages: 309, lang: "English", year: 1997, desc: "A young boy discovers he is a wizard and begins his education at Hogwarts School of Witchcraft and Wizardry.", genre: ["Fantasy", "Adventure"], preview: false, iaId: null, content: "" },
  { id: 12, title: "The Da Vinci Code", author: "Dan Brown", cover: "🔐", coverImg: null, isbn: "9780385504201", category: "Thriller", rating: 4.3, pages: 454, lang: "English", year: 2003, desc: "Symbologist Robert Langdon investigates a murder in the Louvre and uncovers a centuries-old religious mystery.", genre: ["Thriller", "Mystery"], preview: false, iaId: null, content: "" },
  { id: 13, title: "Gone Girl", author: "Gillian Flynn", cover: "👁️", coverImg: null, isbn: "9780307588364", category: "Mystery", rating: 4.4, pages: 422, lang: "English", year: 2012, desc: "A tale of a marriage gone terribly wrong, with stunning psychological twists.", genre: ["Mystery", "Thriller"], preview: false, iaId: null, content: "" },
  { id: 14, title: "The Silent Patient", author: "Alex Michaelides", cover: "🎭", coverImg: null, isbn: "9781250301697", category: "Thriller", rating: 4.5, pages: 325, lang: "English", year: 2019, desc: "A famous painter shoots her husband and then falls silent. A criminal psychotherapist becomes obsessed with uncovering her motive.", genre: ["Thriller", "Mystery"], preview: false, iaId: null, content: "" },
  { id: 15, title: "It", author: "Stephen King", cover: "🎈", coverImg: null, isbn: "9780670813024", category: "Horror", rating: 4.6, pages: 1138, lang: "English", year: 1986, desc: "Seven children encounter an ancient shape-shifting evil lurking beneath their small town — and must face it again as adults.", genre: ["Horror", "Fiction"], preview: false, iaId: null, content: "" },
  { id: 16, title: "Clean Code", author: "Robert C. Martin", cover: "💻", coverImg: null, isbn: "9780132350884", category: "Technology", rating: 4.5, pages: 431, lang: "English", year: 2008, desc: "A handbook of agile software craftsmanship. Learn how to write readable, maintainable, and elegant code.", genre: ["Technology", "Programming"], preview: false, iaId: null, content: "" },
];

const CATS = [
  { name: "Fiction", icon: "📖", count: 324 }, { name: "Mystery", icon: "🔍", count: 156 }, { name: "Romance", icon: "💕", count: 198 },
  { name: "Fantasy", icon: "🧙", count: 267 }, { name: "Horror", icon: "👻", count: 89 }, { name: "Thriller", icon: "⚡", count: 143 },
  { name: "Science Fiction", icon: "🚀", count: 231 }, { name: "Biography", icon: "👤", count: 112 }, { name: "History", icon: "🏛️", count: 145 },
  { name: "Self Help", icon: "🌱", count: 198 }, { name: "Business", icon: "💼", count: 87 }, { name: "Technology", icon: "💻", count: 134 },
];
const AUTHORS = [
  { name: "George Orwell", books: 5, icon: "✍️" }, { name: "J.R.R. Tolkien", books: 8, icon: "🧙" },
  { name: "Jane Austen", books: 6, icon: "📜" }, { name: "Stephen King", books: 63, icon: "👁️" },
  { name: "J.K. Rowling", books: 7, icon: "⚡" }, { name: "Agatha Christie", books: 70, icon: "🔍" },
];

// Cover cache: isbn → url
const coverCache = {};

async function fetchCoverForBook(book) {
  if (book.coverImg) return book.coverImg;
  const key = book.isbn || book.title + book.author;
  if (coverCache[key]) return coverCache[key];
  if (book.isbn) {
    const url = olCoverByIsbn(book.isbn.replace(/-/g, ''), 'M');
    coverCache[key] = url;
    return url;
  }
  // Search OL for cover
  try {
    const docs = await searchOpenLibrary(`${book.title} ${book.author}`, 1);
    if (docs.length && docs[0].cover_i) {
      const url = olCoverById(docs[0].cover_i, 'M');
      book.coverImg = url;
      coverCache[key] = url;
      return url;
    }
  } catch (e) { }
  return null;
}

// Lazy load covers for all books in background
async function preloadCovers() {
  for (const b of BOOKS) {
    if (!b.coverImg) {
      const url = await fetchCoverForBook(b);
      if (url) {
        b.coverImg = url;
        // Update any visible cards
        document.querySelectorAll(`[data-book-id="${b.id}"] .bcard-cover img,[data-book-id="${b.id}"] .lcard-cover img`).forEach(img => {
          img.src = url; img.style.display = 'block';
        });
        document.querySelectorAll(`[data-book-id="${b.id}"] .cover-fallback`).forEach(el => { el.style.display = 'none'; });
      }
    }
  }
}

// ─── COVER HTML HELPERS ───
function coverImgHtml(b, cls = '') {
  if (b.coverImg) {
    return `<img src="${b.coverImg}" alt="${b.title}" class="${cls}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" loading="lazy"><span class="cover-fallback" style="display:none">${b.cover}</span>`;
  }
  if (b.isbn) {
    const url = olCoverByIsbn(b.isbn.replace(/-/g, ''), 'M');
    return `<img src="${url}" alt="${b.title}" class="${cls}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" loading="lazy"><span class="cover-fallback" style="display:none">${b.cover}</span>`;
  }
  return `<span class="cover-fallback">${b.cover}</span>`;
}

// ─── STATE ───
let state = {
  wishlist: JSON.parse(localStorage.getItem('bs_wish') || '[]'),
  tracker: JSON.parse(localStorage.getItem('bs_tracker') || JSON.stringify({ wantToRead: [], currentlyReading: [{ id: 3, progress: 45 }, { id: 1, progress: 72 }], completed: [2], favorites: [5], dropped: [] })),
  goal: parseInt(localStorage.getItem('bs_goal') || '12'),
  dark: JSON.parse(localStorage.getItem('bs_dark') || 'false'),
  libView: 'grid', libCat: '', libSearch: '',
  libFilters: { cats: [], ratings: [] }, libSort: 'rating', libVisible: 12,
  currentBook: null, rmFontSize: 16, rmDark: false,
};

function saveState() {
  localStorage.setItem('bs_wish', JSON.stringify(state.wishlist));
  localStorage.setItem('bs_tracker', JSON.stringify(state.tracker));
  localStorage.setItem('bs_goal', state.goal);
  localStorage.setItem('bs_dark', JSON.stringify(state.dark));
}

// ─── DARK MODE ───
function toggleDark() {
  state.dark = !state.dark;
  document.body.classList.toggle('dark', state.dark);
  const btn = document.getElementById('theme-btn');
  btn.innerHTML = state.dark
    ? `<svg viewBox="0 0 20 20" fill="none" width="16" height="16"><circle cx="10" cy="10" r="4" stroke="currentColor" stroke-width="1.7"/><path d="M10 2v2M10 16v2M4.22 4.22l1.42 1.42M14.36 14.36l1.42 1.42M2 10h2M16 10h2M4.22 15.78l1.42-1.42M14.36 5.64l1.42-1.42" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`
    : `<svg viewBox="0 0 20 20" fill="none" width="16" height="16"><path d="M17 10.5a7 7 0 1 1-7.5-7C13.36 4 17 7 17 10.5z" stroke="currentColor" stroke-width="1.7"/></svg>`;
  saveState();
}
if (state.dark) { document.body.classList.add('dark'); }

// Nav scroll effect
window.addEventListener('scroll', () => {
  document.getElementById('main-nav').classList.toggle('scrolled', window.scrollY > 10);
});

// ─── TOAST ───
function toast(msg, type = 'success') {
  const box = document.getElementById('toast-box');
  const el = document.createElement('div');
  el.className = 'toast';
  const icon = type === 'success' ? '<svg viewBox="0 0 16 16" fill="none" width="14" style="stroke:var(--accent);flex-shrink:0"><polyline points="2,8 6,12 14,4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' : '⚠️';
  el.innerHTML = `${icon}<span>${msg}</span><button class="toast-close" onclick="this.parentElement.remove()">×</button>`;
  box.appendChild(el);
  setTimeout(() => el && el.remove(), 3500);
}

// ─── NAVIGATION ───
function showPage(id, btn) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  else {
    document.querySelectorAll('.nav-btn').forEach(b => {
      if (b.getAttribute('onclick') && b.getAttribute('onclick').includes("'" + id + "'")) b.classList.add('active');
    });
  }
  window.scrollTo(0, 0);
  if (id === 'home') renderHome();
  if (id === 'library') renderLibrary();
  if (id === 'tracker') renderTracker();
  if (id === 'wishlist') renderWishlist();
  if (id === 'profile') renderProfile();
}

// ─── STARS ───
function starsHtml(r) { return '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r)); }

// ─── BOOK CARD HTML ───
function bookCardHtml(b) {
  const saved = state.wishlist.includes(b.id);
  return `<div class="bcard" data-book-id="${b.id}">
    <div class="bcard-cover" onclick="openDetail(${JSON.stringify(b.id)})">${coverImgHtml(b)}</div>
    <div class="bcard-body" onclick="openDetail(${JSON.stringify(b.id)})">
      <div class="bcard-title">${b.title}</div>
      <div class="bcard-author">by ${b.author}</div>
      <div class="bcard-foot">
        <span class="stars">${starsHtml(b.rating)}</span>
        <span class="badge">${(b.category || '').split(' ')[0]}</span>
      </div>
    </div>
    <div class="bcard-actions">
      <button class="btn-read" onclick="openDetail(${JSON.stringify(b.id)})">
        <svg viewBox="0 0 16 16" fill="none" width="12"><path d="M2 3h5l1 1h6v10H2z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>
        Read
      </button>
      <button class="btn-wish ${saved ? 'saved' : ''}" onclick="event.stopPropagation();toggleWish(${JSON.stringify(b.id)},this)">
        <svg viewBox="0 0 16 16" fill="${saved ? 'currentColor' : 'none'}" width="14"><path d="M8 13s-6-3.6-6-7.2a3.2 3.2 0 0 1 6-1.6 3.2 3.2 0 0 1 6 1.6C14 9.4 8 13 8 13z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
      </button>
    </div>
  </div>`;
}

function listCardHtml(b) {
  const saved = state.wishlist.includes(b.id);
  return `<div class="lcard" onclick="openDetail(${JSON.stringify(b.id)})" data-book-id="${b.id}">
    <div class="lcard-cover">${coverImgHtml(b)}</div>
    <div class="lcard-info">
      <div class="lcard-title">${b.title}</div>
      <div class="lcard-author">by ${b.author}</div>
      <div class="lcard-desc">${b.desc || ''}</div>
      <div class="lcard-foot">
        <span class="stars">${starsHtml(b.rating)}</span>
        <span style="font-size:11px;color:var(--text3)">${b.rating.toFixed(1)}</span>
        <span class="badge">${b.category}</span>
        <span style="font-size:11px;color:var(--text3)">${b.pages}p</span>
        <button class="btn-wish ${saved ? 'saved' : ''}" onclick="event.stopPropagation();toggleWish(${JSON.stringify(b.id)},this)" style="margin-left:auto">
          <svg viewBox="0 0 16 16" fill="${saved ? 'currentColor' : 'none'}" width="14"><path d="M8 13s-6-3.6-6-7.2a3.2 3.2 0 0 1 6-1.6 3.2 3.2 0 0 1 6 1.6C14 9.4 8 13 8 13z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
        </button>
      </div>
    </div>
  </div>`;
}

// ─── OPEN LIBRARY SEARCH (Home Section) ───
let olSearchTimer = null;
async function olSearch() {
  const q = document.getElementById('ol-search-input').value.trim();
  if (!q) return;
  const res = document.getElementById('ol-results');
  res.innerHTML = `<div class="ol-loading"><div class="ol-spinner"></div>Searching Open Library for "${q}"…</div>`;
  const docs = await searchOpenLibrary(q, 12);
  if (!docs.length) {
    res.innerHTML = `<div class="empty"><div class="ei">📭</div><h3>No results found</h3><p>Try a different search term.</p></div>`;
    return;
  }
  const books = docs.map((d, i) => olDocToBook(d, 'olsearch_' + i));
  res.innerHTML = `<div class="ol-grid">${books.map(b => olBookCardHtml(b)).join('')}</div>`;
}

function olBookCardHtml(b) {
  const savedId = b.olKey || b.id;
  return `<div class="ol-card">
    <div class="ol-cover">
      ${b.coverImg
      ? `<img src="${b.coverImg}" alt="${b.title}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><span style="display:none;font-size:44px">📚</span>`
      : `<span style="font-size:44px">📚</span>`}
    </div>
    <div class="ol-body">
      <div class="ol-title">${b.title}</div>
      <div class="ol-author">by ${b.author}</div>
      <div class="ol-acts">
        <button class="ol-btn-read" onclick="openOLBook(${JSON.stringify(b)})">
          <svg viewBox="0 0 14 14" fill="none" width="11"><path d="M2 2h4l1 1h5v9H2z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>
          Read
        </button>
        <button class="ol-btn-save" onclick='saveOLBook(${JSON.stringify(b).replace(/'/g, "\\'")})'  title="Save to library">
          <svg viewBox="0 0 14 14" fill="none" width="13"><path d="M7 11s-5-3-5-6a3 3 0 0 1 5-1.5A3 3 0 0 1 12 5c0 3-5 6-5 6z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>
        </button>
      </div>
    </div>
  </div>`;
}

function openOLBook(b) {
  if (b.iaId) {
    window.open(`https://archive.org/details/${b.iaId}`, '_blank');
  } else if (b.olKey) {
    window.open(`https://openlibrary.org${b.olKey}`, '_blank');
  } else {
    window.open(`https://openlibrary.org/search?q=${encodeURIComponent(b.title)}`, '_blank');
  }
}

function saveOLBook(b) {
  // Check if already in library
  const exists = BOOKS.find(x => x.title === b.title && x.author === b.author);
  if (exists) { toast('Already in your library!'); return; }
  const newId = BOOKS.length + 1;
  const newBook = { ...b, id: newId, preview: !!(b.iaId), content: '' };
  BOOKS.push(newBook);
  state.wishlist.push(newId);
  saveState();
  toast('Book saved to your library! ❤');
}

// ─── NAV SEARCH DROPDOWN ───
let navSearchTimer = null;
function handleNavSearch(v) {
  state.libSearch = v;
  const dd = document.getElementById('search-dropdown');
  clearTimeout(navSearchTimer);
  if (!v.trim()) { dd.classList.remove('open'); return; }
  navSearchTimer = setTimeout(async () => {
    // Local results
    const local = BOOKS.filter(b =>
      b.title.toLowerCase().includes(v.toLowerCase()) ||
      b.author.toLowerCase().includes(v.toLowerCase())
    ).slice(0, 4);
    // OL results
    const olDocs = await searchOpenLibrary(v, 4);
    const olBooks = olDocs.map((d, i) => olDocToBook(d, 'nav_ol_' + i));
    const items = [...local, ...olBooks].slice(0, 6);
    if (!items.length) { dd.classList.remove('open'); return; }
    dd.innerHTML = items.map(b => {
      const coverHtml = b.coverImg
        ? `<img src="${b.coverImg}" style="width:100%;height:100%;object-fit:cover" onerror="this.style.display='none'">`
        : (b.isbn ? `<img src="${olCoverByIsbn(b.isbn.replace(/-/g, ''), 'S')}" style="width:100%;height:100%;object-fit:cover" onerror="this.style.display='none';this.parentElement.innerHTML='<span style=font-size:18px>${b.cover || '📚'}</span>'>` : b.cover || '📚');
      return `<div class="sd-item" onclick="${b.isOL ? `openOLBook(${JSON.stringify(b)})` : `openDetail(${JSON.stringify(b.id)})`}">
        <div class="sd-cover">${coverHtml}</div>
        <div><div class="sd-title">${b.title}</div><div class="sd-author">${b.author}${b.year ? ' · ' + b.year : ''}</div></div>
      </div>`;
    }).join('');
    dd.classList.add('open');
  }, 300);
}

document.addEventListener('click', e => {
  if (!e.target.closest('.nav-search-wrap')) document.getElementById('search-dropdown').classList.remove('open');
});

function goSearch() {
  const v = document.getElementById('nav-search').value.trim();
  if (v) { state.libSearch = v; state.libFilters = { cats: [], ratings: [] }; showPage('library'); }
  document.getElementById('search-dropdown').classList.remove('open');
}
function heroSearch() {
  state.libSearch = document.getElementById('hero-search').value;
  if (state.libSearch.trim()) { state.libFilters = { cats: [], ratings: [] }; showPage('library'); }
}

// ─── WISHLIST TOGGLE ───
function toggleWish(id, btn) {
  if (state.wishlist.includes(id)) {
    state.wishlist = state.wishlist.filter(x => x !== id);
    toast('Removed from wishlist');
  } else {
    state.wishlist.push(id);
    toast('Added to wishlist ❤');
  }
  // Update all wish buttons for this book
  document.querySelectorAll(`[data-book-id="${id}"] .btn-wish`).forEach(b => {
    const saved = state.wishlist.includes(id);
    b.classList.toggle('saved', saved);
    b.innerHTML = `<svg viewBox="0 0 16 16" fill="${saved ? 'currentColor' : 'none'}" width="14"><path d="M8 13s-6-3.6-6-7.2a3.2 3.2 0 0 1 6-1.6 3.2 3.2 0 0 1 6 1.6C14 9.4 8 13 8 13z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
  });
  if (btn) {
    const saved = state.wishlist.includes(id);
    btn.classList.toggle('saved', saved);
    btn.innerHTML = `<svg viewBox="0 0 16 16" fill="${saved ? 'currentColor' : 'none'}" width="14"><path d="M8 13s-6-3.6-6-7.2a3.2 3.2 0 0 1 6-1.6 3.2 3.2 0 0 1 6 1.6C14 9.4 8 13 8 13z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
  }
  saveState();
  const wlc = document.getElementById('wl-count');
  if (wlc) wlc.textContent = state.wishlist.length + ' books saved';
}

// ─── TRACKER ───
function addToTracker(bookId, list) {
  const t = state.tracker;
  Object.keys(t).forEach(k => { t[k] = t[k].filter(x => (typeof x === 'object' ? x.id : x) !== bookId); });
  if (list === 'currentlyReading') t[list].push({ id: bookId, progress: 0 });
  else t[list].push(bookId);
  saveState();
  toast('Added to ' + list.replace(/([A-Z])/g, ' $1').toLowerCase());
}

// ─── HOME ───
function renderHome() {
  // Continue reading
  const cr = BOOKS.filter(b => state.tracker.currentlyReading.some(r => r.id === b.id)).map(b => ({ ...b, progress: state.tracker.currentlyReading.find(r => r.id === b.id)?.progress || 0 }));
  const crSec = document.getElementById('home-cr-sec');
  crSec.style.display = cr.length ? 'block' : 'none';
  document.getElementById('home-cr-cards').innerHTML = cr.map(b => `
    <div class="cr-card" onclick="openDetail(${b.id})">
      <div class="cr-emoji">${coverImgHtml(b)}</div>
      <div class="cr-info">
        <div class="cr-title">${b.title}</div>
        <div class="cr-author">by ${b.author}</div>
        <div class="pbar"><div class="pfill" style="width:${b.progress}%"></div></div>
        <div class="cr-pct"><span>${b.progress}% done</span><span>${b.pages - Math.floor(b.pages * b.progress / 100)} pages left</span></div>
        <button class="btn-sm-green" onclick="event.stopPropagation();${b.content ? `openReader(${b.id})` : `openDetail(${b.id})`}">Continue Reading</button>
      </div>
    </div>`).join('');

  document.getElementById('home-featured').innerHTML = BOOKS.slice(0, 6).map(bookCardHtml).join('');
  document.getElementById('home-trending').innerHTML = BOOKS.slice(3, 9).map(bookCardHtml).join('');
  document.getElementById('home-recent').innerHTML = BOOKS.slice(6, 12).map(bookCardHtml).join('');

  document.getElementById('home-cats').innerHTML = CATS.slice(0, 12).map(c => `
    <div class="cat-card" onclick="filterCat('${c.name}');showPage('library')">
      <div class="cat-icon">${c.icon}</div>
      <div class="cat-name">${c.name}</div>
      <div class="cat-count">${c.count} books</div>
    </div>`).join('');

  document.getElementById('home-authors').innerHTML = AUTHORS.map(a => `
    <div class="author-card">
      <div class="icon">${a.icon}</div>
      <div class="name">${a.name}</div>
      <div class="cnt">${a.books} books</div>
    </div>`).join('');

  const t = state.tracker;
  document.getElementById('home-stats').innerHTML = [
    { n: t.completed.length, l: 'Books Completed' }, { n: t.currentlyReading.length, l: 'Reading Now' },
    { n: t.wantToRead.length, l: 'Want to Read' }, { n: state.wishlist.length, l: 'In Wishlist' },
  ].map(s => `<div class="stat-card"><div class="stat-n">${s.n}</div><div class="stat-l">${s.l}</div></div>`).join('');
}

function filterCat(cat) { state.libCat = cat; state.libSearch = ''; state.libFilters = { cats: [cat], ratings: [] }; }

// ─── LIBRARY ───
function renderLibrary() {
  const chips = ['All', 'Fiction', 'Mystery', 'Fantasy', 'Sci-Fi', 'Horror', 'Romance', 'Self Help', 'Technology'];
  document.getElementById('lib-chips').innerHTML = chips.map(c => {
    const active = c === 'All' ? !state.libFilters.cats.length : state.libFilters.cats.includes(c);
    return `<button class="chip ${active ? 'on' : ''}" onclick="chipClick('${c}')">${c}</button>`;
  }).join('');

  const cats = [...new Set(BOOKS.map(b => b.category))];
  document.getElementById('lib-filters').innerHTML = `
    <div class="fp-title">Filters ${state.libFilters.cats.length || state.libFilters.ratings.length ? `<button onclick="clearFilters()" style="float:right;background:none;border:none;font-size:11px;color:var(--text3);cursor:pointer">Clear all</button>` : ''}
    </div>
    <div class="fg">
      <div class="fg-label">Category</div>
      ${cats.map(c => `<label class="fopt"><input type="checkbox" ${state.libFilters.cats.includes(c) ? 'checked' : ''} onchange="toggleFilter('cats','${c}')"> ${c} <span style="margin-left:auto;font-size:11px;color:var(--text3)">(${BOOKS.filter(b => b.category === c).length})</span></label>`).join('')}
    </div>
    <div class="fg">
      <div class="fg-label">Min Rating</div>
      ${['4', '3'].map(r => `<label class="fopt"><input type="checkbox" ${state.libFilters.ratings.includes(r) ? 'checked' : ''} onchange="toggleFilter('ratings','${r}')"> ${'★'.repeat(parseInt(r))} & up</label>`).join('')}
    </div>`;

  document.getElementById('lib-sort').value = state.libSort;

  const q = state.libSearch.toLowerCase();
  let books = BOOKS.filter(b => {
    if (q && !b.title.toLowerCase().includes(q) && !b.author.toLowerCase().includes(q) && !b.category.toLowerCase().includes(q)) return false;
    if (state.libFilters.cats.length && !state.libFilters.cats.includes(b.category)) return false;
    if (state.libFilters.ratings.length && !state.libFilters.ratings.some(r => b.rating >= parseInt(r))) return false;
    return true;
  }).sort((a, b) => {
    if (state.libSort === 'rating') return b.rating - a.rating;
    if (state.libSort === 'year') return b.year - a.year;
    if (state.libSort === 'pages') return b.pages - a.pages;
    return a.title.localeCompare(b.title);
  });

  document.getElementById('lib-count').textContent = `${books.length} book${books.length !== 1 ? 's' : ''}${q ? ' for "' + state.libSearch + '"' : ''}`;
  const visible = books.slice(0, state.libVisible);
  const res = document.getElementById('lib-results');
  if (books.length === 0) {
    res.innerHTML = `<div class="empty"><div class="ei">🔍</div><h3>No books found</h3><p>Try different search terms or filters.</p><button class="btn-green" style="margin-top:14px" onclick="clearFilters()">Clear filters</button></div>`;
  } else {
    res.innerHTML = `<div class="${state.libView === 'grid' ? 'book-grid' : 'book-list'}">${visible.map(b => state.libView === 'grid' ? bookCardHtml(b) : listCardHtml(b)).join('')}</div>`;
  }
  const lm = document.getElementById('lib-load-more');
  lm.style.display = state.libVisible < books.length ? 'block' : 'none';
  if (state.libVisible < books.length) lm.querySelector('button').textContent = `Load more (${books.length - state.libVisible} remaining)`;

  // Update lib search input
  const li = document.getElementById('lib-search-input');
  if (li && li.value !== state.libSearch) li.value = state.libSearch || '';
}

function chipClick(c) {
  if (c === 'All') { state.libFilters.cats = []; }
  else { state.libFilters.cats = state.libFilters.cats.includes(c) ? state.libFilters.cats.filter(x => x !== c) : [...state.libFilters.cats, c]; }
  state.libVisible = 12; renderLibrary();
}
function toggleFilter(key, val) {
  const arr = state.libFilters[key];
  state.libFilters[key] = arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val];
  state.libVisible = 12; renderLibrary();
}
function clearFilters() { state.libFilters = { cats: [], ratings: [] }; state.libSearch = ''; state.libVisible = 12; const n = document.getElementById('nav-search'); if (n) n.value = ''; renderLibrary(); }
function setView(v) { state.libView = v; document.getElementById('vt-grid').classList.toggle('on', v === 'grid'); document.getElementById('vt-list').classList.toggle('on', v === 'list'); renderLibrary(); }
document.getElementById('lib-sort').addEventListener('change', function () { state.libSort = this.value; renderLibrary(); });
function loadMore() { state.libVisible += 12; renderLibrary(); }

// ─── BOOK DETAIL ───
async function openDetail(id) {
  const b = BOOKS.find(x => x.id === id);
  if (!b) return;
  state.currentBook = b;
  const saved = state.wishlist.includes(id);
  const related = BOOKS.filter(x => x.category === b.category && x.id !== id).slice(0, 4);
  const reviews = id === 1 ? [{ u: 'Sarah M.', r: 5, t: 'Absolute classic! The prose is beautiful and the story captivating.', d: '2 weeks ago' }, { u: 'John D.', r: 4, t: 'A masterpiece of American literature.', d: '1 month ago' }] :
    id === 2 ? [{ u: 'Emily R.', r: 5, t: 'This book changed my life. Atticus is the ultimate hero.', d: '3 days ago' }] : [];

  // Fetch description from OL if missing
  let desc = b.desc || '';
  if (!desc && b.olKey) {
    try {
      const data = await getOLBookDetails(b.olKey);
      if (data && data.description) {
        desc = typeof data.description === 'string' ? data.description : data.description.value || '';
        b.desc = desc;
      }
    } catch (e) { }
  }

  const coverHtml = b.coverImg || b.isbn
    ? `<img src="${b.coverImg || olCoverByIsbn((b.isbn || '').replace(/-/g, ''), 'L')}" alt="${b.title}" style="width:100%;height:100%;object-fit:cover;border-radius:16px" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><span style="display:none;font-size:72px">${b.cover}</span>`
    : `<span style="font-size:72px">${b.cover}</span>`;

  const readLink = b.content
    ? `<button class="btn-green" onclick="openReader(${id})"><svg viewBox="0 0 16 16" fill="none" width="15"><path d="M2 3h5l1 1h6v9H2z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg> Read Preview</button>`
    : (b.iaId
      ? `<a href="https://archive.org/details/${b.iaId}" target="_blank" class="btn-green" style="text-decoration:none"><svg viewBox="0 0 16 16" fill="none" width="15"><path d="M8 1v9M4 6l4 4 4-4M2 13h12" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg> Read on Archive.org</a>`
      : `<a href="https://openlibrary.org/search?q=${encodeURIComponent(b.title)}" target="_blank" class="btn-green" style="text-decoration:none"><svg viewBox="0 0 16 16" fill="none" width="15"><path d="M7 3H3v10h10V9M9 1h6v6M15 1l-7 7" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg> Find on Open Library</a>`);

  document.getElementById('bd-wrap').innerHTML = `
    <button class="back-btn" onclick="showPage('library')">
      <svg viewBox="0 0 16 16" fill="none" width="14"><path d="M10 3l-5 5 5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
      Back to Library
    </button>
    <div class="bd-hero">
      <div class="bd-cover">${coverHtml}</div>
      <div>
        <div style="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:13px">
          ${(b.genre || []).map(g => `<span class="tag">${g}</span>`).join('')}
          ${b.preview || b.iaId ? '<span class="badge">📖 Readable</span>' : ''}
        </div>
        <div class="bd-title">${b.title}</div>
        <div class="bd-author">by ${b.author}</div>
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px">
          <span class="stars" style="font-size:16px;color:var(--gold)">${starsHtml(b.rating)}</span>
          <span style="font-weight:700;font-size:16px">${b.rating.toFixed(1)}</span>
          <span style="font-size:13px;color:var(--text3)">(${reviews.length} reviews)</span>
        </div>
        <div class="bd-meta">
          ${[['Pages', b.pages], ['Year', b.year], ['Language', b.lang]].map(([l, v]) => `<div class="bm-item"><div class="lbl">${l}</div><div class="val">${v}</div></div>`).join('')}
        </div>
        <div class="bd-acts">
          ${readLink}
          <button class="btn-bord ${saved ? 'saved' : ''}" id="bd-wish-btn" onclick="toggleWish(${id},null);updateDetailWish(${id})" style="${saved ? 'border-color:var(--gold);color:var(--gold)' : ''}">
            <svg viewBox="0 0 16 16" fill="${saved ? 'currentColor' : 'none'}" width="14"><path d="M8 13s-6-3.6-6-7.2a3.2 3.2 0 0 1 6-1.6 3.2 3.2 0 0 1 6 1.6C14 9.4 8 13 8 13z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
            ${saved ? 'Saved' : 'Wishlist'}
          </button>
          <select onchange="if(this.value){addToTracker(${id},this.value);this.value=''}" style="padding:10px 14px;border-radius:10px;border:1.5px solid var(--border);background:var(--surface);color:var(--text);font-size:14px;cursor:pointer;outline:none">
            <option value="">+ Add to list</option>
            <option value="wantToRead">Want to Read</option>
            <option value="currentlyReading">Currently Reading</option>
            <option value="completed">Completed</option>
            <option value="favorites">Favorites</option>
          </select>
        </div>
      </div>
    </div>
    <div class="divider"></div>
    <div style="display:grid;grid-template-columns:2fr 1fr;gap:36px">
      <div>
        <h2 style="font-family:'Fraunces',serif;font-size:20px;font-weight:700;margin-bottom:14px">About this Book</h2>
        <p class="desc">${desc || 'No description available.'}</p>
        <div class="divider"></div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
          <h2 style="font-family:'Fraunces',serif;font-size:20px;font-weight:700">Reviews</h2>
          <button class="see-all" onclick="toggleReviewForm()">+ Write review</button>
        </div>
        <div id="review-form" style="display:none;background:var(--bg2);border:1px solid var(--border);border-radius:var(--r);padding:16px;margin-bottom:14px">
          <div style="display:flex;gap:5px;margin-bottom:10px" id="star-pick">${[1, 2, 3, 4, 5].map(s => `<button onclick="pickStar(${s})" style="background:none;border:none;font-size:22px;cursor:pointer;color:var(--border2)" data-s="${s}">★</button>`).join('')}</div>
          <textarea id="review-text" rows="3" placeholder="Share your thoughts…" style="width:100%;padding:10px 13px;border:1.5px solid var(--border);border-radius:8px;background:var(--surface);color:var(--text);font-size:14px;outline:none;resize:vertical;line-height:1.6;margin-bottom:10px"></textarea>
          <div style="display:flex;gap:8px">
            <button class="btn-green" style="padding:8px 16px;font-size:13px;border-radius:8px" onclick="submitReview()">Submit</button>
            <button class="see-all" onclick="toggleReviewForm()">Cancel</button>
          </div>
        </div>
        <div id="reviews-list">${reviews.length === 0 ? `<div class="empty" style="padding:30px 0"><div class="ei">💬</div><h3>No reviews yet</h3><p>Be the first to review!</p></div>` : reviews.map(r => `<div class="review-card"><div class="rv-head"><div class="rv-av">${r.u[0]}</div><div><div style="font-weight:700;font-size:14px">${r.u}</div><div style="font-size:11px;color:var(--text3)">${r.d}</div></div><span style="margin-left:auto;color:var(--gold);font-size:13px">${'★'.repeat(r.r)}</span></div><div style="font-size:14px;color:var(--text2);line-height:1.7">${r.t}</div></div>`).join('')}</div>
      </div>
      <div>
        <h3 style="font-family:'Fraunces',serif;font-size:17px;font-weight:700;margin-bottom:14px">Related Books</h3>
        ${related.map(r => `<div onclick="openDetail(${r.id})" style="display:flex;gap:10px;padding:9px;border-radius:8px;cursor:pointer;transition:.2s" onmouseover="this.style.background='var(--bg2)'" onmouseout="this.style.background='transparent'">
          <div style="width:42px;height:62px;border-radius:6px;overflow:hidden;background:var(--bg2);display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0">${r.coverImg || r.isbn ? `<img src="${r.coverImg || olCoverByIsbn((r.isbn || '').replace(/-/g, ''), 'S')}" style="width:100%;height:100%;object-fit:cover" onerror="this.style.display='none';this.parentElement.innerHTML='<span style=font-size:22px>${r.cover}</span>'>` : r.cover}</div>
          <div><div style="font-weight:600;font-size:13px">${r.title}</div><div style="font-size:11px;color:var(--text3)">${r.author}</div><span class="stars" style="font-size:11px">${starsHtml(r.rating)}</span></div>
        </div>`).join('')}
      </div>
    </div>`;
  showPage('detail');
}

let pickedStar = 5;
function pickStar(s) {
  pickedStar = s;
  document.querySelectorAll('#star-pick button').forEach(b => { b.style.color = parseInt(b.dataset.s) <= s ? 'var(--gold)' : 'var(--border2)'; });
}
function toggleReviewForm() { const f = document.getElementById('review-form'); f.style.display = f.style.display === 'none' ? 'block' : 'none'; }
function submitReview() {
  const txt = document.getElementById('review-text').value.trim();
  if (!txt) return;
  const card = `<div class="review-card"><div class="rv-head"><div class="rv-av">Y</div><div><div style="font-weight:700;font-size:14px">You</div><div style="font-size:11px;color:var(--text3)">Just now</div></div><span style="margin-left:auto;color:var(--gold);font-size:13px">${'★'.repeat(pickedStar)}</span></div><div style="font-size:14px;color:var(--text2);line-height:1.7">${txt}</div></div>`;
  const rl = document.getElementById('reviews-list');
  if (rl.querySelector('.empty')) rl.innerHTML = '';
  rl.insertAdjacentHTML('afterbegin', card);
  document.getElementById('review-text').value = '';
  toggleReviewForm();
  toast('Review submitted! ⭐');
}
function updateDetailWish(id) {
  const saved = state.wishlist.includes(id);
  const btn = document.getElementById('bd-wish-btn');
  if (btn) {
    btn.innerHTML = `<svg viewBox="0 0 16 16" fill="${saved ? 'currentColor' : 'none'}" width="14"><path d="M8 13s-6-3.6-6-7.2a3.2 3.2 0 0 1 6-1.6 3.2 3.2 0 0 1 6 1.6C14 9.4 8 13 8 13z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg> ${saved ? 'Saved' : 'Wishlist'}`;
    btn.style.borderColor = saved ? 'var(--gold)' : '';
    btn.style.color = saved ? 'var(--gold)' : '';
  }
}

// ─── READER ───
function openReader(id) {
  const b = BOOKS.find(x => x.id === id);
  if (!b || !b.content) {
    toast('Full text not available. Opening Open Library…', 'info');
    const url = b.iaId ? `https://archive.org/details/${b.iaId}` : `https://openlibrary.org/search?q=${encodeURIComponent(b.title)}`;
    window.open(url, '_blank');
    return;
  }
  state.currentBook = b;
  addToTracker(id, 'currentlyReading');
  document.getElementById('rm-title').textContent = b.title;
  renderReaderContent();
  document.getElementById('reading-mode').classList.add('open');
  document.getElementById('rm-content').addEventListener('scroll', updateRmProgress, { passive: true });
}

function renderReaderContent() {
  const b = state.currentBook;
  const paras = b.content.split('\n\n');
  const coverHtml = b.coverImg || b.isbn
    ? `<img src="${b.coverImg || olCoverByIsbn((b.isbn || '').replace(/-/g, ''), 'L')}" alt="${b.title}" style="max-width:180px;border-radius:12px;box-shadow:0 8px 32px rgba(0,0,0,.2);margin:0 auto 28px;display:block" onerror="this.remove()">`
    : '';
  document.getElementById('rm-content').innerHTML = coverHtml + paras.map(p => {
    if (p.startsWith('Chapter') || p.startsWith('Part')) return `<h2>${p}</h2>`;
    return `<p>${p}</p>`;
  }).join('') + `<div style="text-align:center;padding:40px 0;border-top:1px solid var(--border);margin-top:40px"><p style="color:var(--text3);font-size:14px;margin-bottom:16px">This is a preview excerpt. Full text available on Open Library for public domain works.</p><a href="${b.iaId ? `https://archive.org/details/${b.iaId}` : `https://openlibrary.org/search?q=${encodeURIComponent(b.title)}`}" target="_blank" class="btn-green" style="display:inline-flex;align-items:center;gap:7px;text-decoration:none;border-radius:10px">🔗 Read Full Book</a></div>`;
  document.getElementById('rm-content').style.fontSize = state.rmFontSize + 'px';
}

function closeReader() { document.getElementById('reading-mode').classList.remove('open'); }
function updateRmProgress() {
  const el = document.getElementById('rm-content');
  const pct = Math.min(100, Math.round((el.scrollTop / (el.scrollHeight - el.clientHeight || 1)) * 100));
  document.getElementById('rm-pct').textContent = pct + '%';
  document.getElementById('rm-bar').style.width = pct + '%';
  // Save progress
  if (state.currentBook) {
    const entry = state.tracker.currentlyReading.find(r => r.id === state.currentBook.id);
    if (entry) entry.progress = pct;
    saveState();
  }
}
function rmFont(d) { state.rmFontSize = Math.max(12, Math.min(24, state.rmFontSize + d)); document.getElementById('rm-content').style.fontSize = state.rmFontSize + 'px'; }
function toggleRmDark() {
  state.rmDark = !state.rmDark;
  const rm = document.getElementById('reading-mode');
  rm.style.background = state.rmDark ? '#0F0E0C' : 'var(--bg)';
  document.getElementById('rm-content').style.color = state.rmDark ? '#D4CFC4' : 'var(--text)';
}
let bookmarked = false;
function toggleBookmark() { bookmarked = !bookmarked; document.getElementById('rm-bm-btn').style.color = bookmarked ? 'var(--gold)' : ''; toast(bookmarked ? 'Page bookmarked! 🔖' : 'Bookmark removed'); }

// ─── TRACKER ───
function renderTracker() {
  const t = state.tracker;
  const completed = t.completed.length;
  const totalPages = t.completed.map(id => BOOKS.find(b => b.id === id)?.pages || 0).reduce((a, b) => a + b, 0);

  document.getElementById('tk-stats').innerHTML = [
    { n: completed + t.currentlyReading.length, l: 'Total Books' }, { n: completed, l: 'Completed' },
    { n: t.currentlyReading.length, l: 'Reading Now' }, { n: totalPages.toLocaleString(), l: 'Pages Read' },
    { n: '7 🔥', l: 'Day Streak' }, { n: t.favorites.length, l: 'Favourites' }
  ].map(s => `<div class="stat-card"><div class="stat-n">${s.n}</div><div class="stat-l">${s.l}</div></div>`).join('');

  const g = state.goal, pct = Math.min(100, Math.round((completed / g) * 100));
  const circ = 2 * Math.PI * 45;
  document.getElementById('goal-arc').setAttribute('stroke-dasharray', `${circ * pct / 100} ${circ * (1 - pct / 100)}`);
  document.getElementById('goal-sub').textContent = `${completed} of ${g} books completed`;
  document.getElementById('goal-bar').style.width = pct + '%';
  document.getElementById('goal-input').value = g;

  const hm = document.getElementById('heatmap');
  hm.innerHTML = Array.from({ length: 52 }, (_, w) =>
    `<div class="hm-col">${Array.from({ length: 7 }, (_, d) => {
      const l = Math.random() < .28 ? Math.ceil(Math.random() * 4) : 0;
      return `<div class="hm-cell ${l ? 'l' + l : ''}" title="Week ${w + 1}"></div>`;
    }).join('')}</div>`
  ).join('');

  const cols = [
    { key: 'wantToRead', label: 'Want to Read', icon: '📚' },
    { key: 'currentlyReading', label: 'Reading Now', icon: '📖' },
    { key: 'completed', label: 'Completed', icon: '✅' },
    { key: 'favorites', label: 'Favourites', icon: '❤️' },
  ];
  document.getElementById('tk-cols').innerHTML = cols.map(col => {
    const books = t[col.key] || [];
    const items = books.slice(0, 6).map(item => {
      const id = typeof item === 'object' ? item.id : item;
      const prog = typeof item === 'object' ? item.progress : null;
      const b = BOOKS.find(x => x.id === id);
      if (!b) return '';
      const thumbImg = b.coverImg || b.isbn
        ? `<img src="${b.coverImg || olCoverByIsbn((b.isbn || '').replace(/-/g, ''), 'S')}" style="width:100%;height:100%;object-fit:cover" onerror="this.style.display='none';this.parentElement.innerHTML='<span style=font-size:18px>${b.cover}</span>'">`
        : `<span style="font-size:18px">${b.cover}</span>`;
      return `<div class="tk-book" onclick="openDetail(${b.id})">
        <div class="tk-thumb">${thumbImg}</div>
        <div>
          <div class="tk-btitle">${b.title}</div>
          ${prog !== null ? `<div class="pbar" style="margin-top:4px"><div class="pfill" style="width:${prog}%"></div></div><div style="font-size:10px;color:var(--text3);margin-top:2px">${prog}%</div>` : ''}
          ${col.key === 'completed' ? `<span class="stars" style="font-size:11px">${starsHtml(b.rating)}</span>` : ''}
        </div>
      </div>`;
    }).join('');
    return `<div class="tk-col">
      <div class="tk-head">${col.icon} ${col.label}<span class="tk-cnt">${books.length}</span></div>
      <div class="tk-body">${books.length === 0 ? `<div class="empty" style="padding:18px 0"><div class="ei" style="font-size:28px">📚</div><p style="font-size:12px">No books yet</p><button class="see-all" style="margin-top:6px;font-size:11px" onclick="showPage('library')">Browse</button></div>` : items}${books.length > 6 ? `<div style="text-align:center;font-size:11px;color:var(--text3);padding:6px">+${books.length - 6} more</div>` : ''}</div>
    </div>`;
  }).join('');
}
function saveGoal() { state.goal = parseInt(document.getElementById('goal-input').value) || 12; saveState(); renderTracker(); toast('Reading goal saved! 🎯'); }

// ─── WISHLIST ───
function renderWishlist() {
  const books = BOOKS.filter(b => state.wishlist.includes(b.id));
  document.getElementById('wl-count').textContent = books.length + ' book' + (books.length !== 1 ? 's' : '') + ' saved';
  document.getElementById('wl-content').innerHTML = books.length === 0
    ? `<div class="empty"><div class="ei">❤️</div><h3>Your wishlist is empty</h3><p>Save books you want to read later.</p><button class="btn-green" style="margin-top:14px" onclick="showPage('library')">Browse Library</button></div>`
    : `<div class="wl-grid">${books.map(b => `
      <div class="bcard" data-book-id="${b.id}">
        <div class="bcard-cover" onclick="openDetail(${b.id})">${coverImgHtml(b)}</div>
        <div class="bcard-body" onclick="openDetail(${b.id})">
          <div class="bcard-title">${b.title}</div>
          <div class="bcard-author">by ${b.author}</div>
          <div class="bcard-foot"><span class="stars">${starsHtml(b.rating)}</span></div>
        </div>
        <div class="bcard-actions">
          <button class="btn-read" onclick="openDetail(${b.id})">View</button>
          <button class="btn-wish saved" onclick="toggleWish(${b.id},null);renderWishlist()">
            <svg viewBox="0 0 16 16" fill="currentColor" width="14"><path d="M8 13s-6-3.6-6-7.2a3.2 3.2 0 0 1 6-1.6 3.2 3.2 0 0 1 6 1.6C14 9.4 8 13 8 13z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
          </button>
        </div>
      </div>`).join('')}</div>`;
}

// ─── PROFILE ───
function renderProfile() {
  const t = state.tracker;
  const completed = t.completed.map(id => BOOKS.find(b => b.id === id)).filter(Boolean);
  const favorites = t.favorites.map(id => BOOKS.find(b => b.id === id)).filter(Boolean);
  const totalPages = completed.reduce((s, b) => s + (b?.pages || 0), 0);
  const genres = {};
  completed.forEach(b => { if (b.category) genres[b.category] = (genres[b.category] || 0) + 1; });

  const badges = [
    { i: '📚', l: 'First Book', e: completed.length > 0 }, { i: '🔥', l: 'Week Streak', e: true },
    { i: '🌟', l: '5 Books', e: completed.length >= 5 }, { i: '🏆', l: '10 Books', e: completed.length >= 10 },
    { i: '❤️', l: 'Book Lover', e: state.wishlist.length >= 5 }, { i: '⭐', l: 'Reviewer', e: true },
  ];
  document.getElementById('prof-badges').innerHTML = badges.filter(b => b.e).map(b => `<div class="badge-ico" title="${b.l}">${b.i}</div>`).join('');

  document.getElementById('prof-stats').innerHTML = [
    { n: completed.length, l: 'Books Read' }, { n: totalPages.toLocaleString(), l: 'Pages Read' },
    { n: state.wishlist.length, l: 'Wishlist' }, { n: t.currentlyReading.length, l: 'Reading Now' },
    { n: '7 🔥', l: 'Day Streak' }, { n: Object.keys(genres).length, l: 'Genres' }
  ].map(s => `<div class="stat-card"><div class="stat-n">${s.n}</div><div class="stat-l">${s.l}</div></div>`).join('');

  document.getElementById('prof-favs').innerHTML = favorites.length === 0
    ? `<div class="empty" style="padding:20px 0"><div class="ei" style="font-size:28px">❤️</div><h3 style="font-size:15px">No favourites yet</h3></div>`
    : favorites.map(b => `<div onclick="openDetail(${b.id})" style="display:flex;gap:10px;padding:10px 0;border-bottom:1px solid var(--border);cursor:pointer;align-items:center">
      <div style="width:38px;height:54px;border-radius:5px;overflow:hidden;background:var(--bg2);display:flex;align-items:center;justify-content:center;flex-shrink:0">${coverImgHtml(b)}</div>
      <div><div style="font-weight:600;font-size:13px">${b.title}</div><div style="font-size:11px;color:var(--text3)">${b.author}</div></div></div>`).join('');

  document.getElementById('prof-genres').innerHTML = Object.keys(genres).length === 0
    ? `<div class="empty" style="padding:20px 0"><div class="ei" style="font-size:28px">📊</div><h3 style="font-size:15px">No data yet</h3></div>`
    : Object.entries(genres).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([g, c]) => `
      <div style="margin-bottom:13px">
        <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px"><span>${g}</span><span style="color:var(--text3)">${c} book${c !== 1 ? 's' : ''}</span></div>
        <div class="pbar" style="height:6px;border-radius:3px"><div class="pfill" style="width:${(c / Math.max(...Object.values(genres))) * 100}%"></div></div>
      </div>`).join('');

  document.getElementById('prof-badges-big').innerHTML = badges.map(b => `
    <div style="display:flex;gap:8px;align-items:center;padding:11px;border-radius:var(--r);border:1px solid var(--border);background:var(--surface);opacity:${b.e ? 1 : .35}">
      <span style="font-size:20px">${b.i}</span>
      <div><div style="font-size:12px;font-weight:700">${b.l}</div><div style="font-size:10px;color:var(--text3)">${b.e ? 'Earned' : 'Locked'}</div></div>
    </div>`).join('');
}

// ─── INIT ───
renderHome();
// Load covers in background after initial render
setTimeout(preloadCovers, 500);