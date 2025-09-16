// Cuisines Page
export function createCuisinesPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Cuisines - SavoryFeeds</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    .bg-mainpage-bg { background-color: #AAB99A; }
    .bg-recipe-card { background-color: #C1D2AF; }
    .recipe-card { background-color: #6B8E23; }
    .bg-olive-green { background-color: #808000; }
    .bg-matte-light { background-color: #9ACD32; }
    .text-matte-green { color: #556B2F; }
    .text-olive-green { color: #6B8E23; }
  </style>
</head>
<body class="bg-mainpage-bg min-h-screen flex flex-col items-center py-8">

  <!-- Header -->
  <header class="w-full flex justify-center bg-mainpage-bg py-6">
    <div class="bg-white rounded-xl shadow flex flex-col md:flex-row md:items-center md:gap-8 w-full max-w-6xl px-8 py-6">
      <h1 class="text-5xl font-serif whitespace-nowrap">Cuisines</h1>
      <div class="flex-1 flex justify-center my-2 md:my-0 relative">
        <div class="w-full max-w-md">
          <div class="relative">
            <input
              id="searchInput"
              type="text"
              placeholder="Search"
              class="w-full px-6 py-2 rounded-full border border-gray-300 focus:outline-none text-xl"
              onfocus="showSearchDropdown()"
              oninput="filterHashtags()"
              autocomplete="off"
            />
            <button onclick="showSearchDropdown()" class="absolute right-3 top-1/2 -translate-y-1/2 text-2xl text-gray-600 focus:outline-none">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-7 h-7"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"/></svg>
            </button>
          </div>
          <!-- Dropdown -->
          <div id="searchDropdown" class="hidden absolute left-1/2 -translate-x-1/2 mt-2 w-[32rem] bg-white rounded-2xl shadow-2xl p-8 z-50 border border-gray-200">
            <div id="hashtagList" class="grid grid-cols-2 md:grid-cols-3 gap-y-8 gap-x-8 text-2xl font-mono text-black">
              <span class="hashtag">#chicken</span>
              <span class="hashtag">#spaghetti</span>
              <span class="hashtag">#beef</span>
              <span class="hashtag">#vegan</span>
              <span class="hashtag">#dessert</span>
              <span class="hashtag">#egg</span>
            </div>
          </div>
        </div>
      </div>
      <div class="flex gap-4 text-lg font-mono justify-end">
        <a href="mainpage.html" class="hover:underline">Home</a>
        <a href="favourites.html" class="hover:underline">Favourites</a>
        <a href="community.html" class="hover:underline">Community</a>
      </div>
    </div>
  </header>

</body>

</html>
</html>`;
}

export function initializeCuisinesPage() {
  // --- Search Dropdown Logic ---
const searchInput = document.getElementById('searchInput');
const searchDropdown = document.getElementById('searchDropdown');
const hashtagList = document.getElementById('hashtagList');

// Default hashtags
const defaultHashtags = [
  '#chicken', '#spaghetti', '#beef', '#vegan', '#dessert', '#egg'
];

// Load recent searches from localStorage
function getRecentSearches() {
  const stored = localStorage.getItem('recentSearches');
  if (!stored) return [...defaultHashtags];
  try {
    const arr = JSON.parse(stored);
    return arr.length ? arr : [...defaultHashtags];
  } catch {
    return [...defaultHashtags];
  }
}

function saveRecentSearch(term) {
  let arr = getRecentSearches();
  // Remove if already exists, add to front
  arr = arr.filter(t => t !== term);
  arr.unshift(term);
  // Limit to 10
  arr = arr.slice(0, 10);
  localStorage.setItem('recentSearches', JSON.stringify(arr));
}

function showSearchDropdown() {
  searchDropdown.classList.remove('hidden');
  renderHashtags();
}

function hideSearchDropdown() {
  searchDropdown.classList.add('hidden');
}

function renderHashtags(filter = '') {
  let tags = getRecentSearches();
  if (filter.startsWith('#')) {
    tags = tags.filter(t => t.toLowerCase().includes(filter.toLowerCase()));
  }
  if (!tags.length) {
    hashtagList.innerHTML = '<span class="text-gray-400 col-span-2 md:col-span-3">No matches found.</span>';
    return;
  }
  hashtagList.innerHTML = tags.map(tag => \`<span class="hashtag cursor-pointer hover:text-green-700 transition" onclick="selectHashtag('\${tag}')">\${tag}</span>\`).join('');
}

function filterHashtags() {
  const val = searchInput.value;
  renderHashtags(val);
}

function selectHashtag(tag) {
  searchInput.value = tag;
  saveRecentSearch(tag);
  renderHashtags(tag);
  // Here you would trigger your recipe filter logic
  // For demo, just close dropdown
  setTimeout(hideSearchDropdown, 200);
}

// Hide dropdown on outside click
window.addEventListener('mousedown', (e) => {
  if (!searchDropdown.contains(e.target) && e.target !== searchInput) {
    hideSearchDropdown();
  }
});

// Optionally: enter key saves search
searchInput.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    let val = searchInput.value.trim();
    if (val && val.startsWith('#')) {
      saveRecentSearch(val);
      renderHashtags(val);
      hideSearchDropdown();
      // Here you would trigger your recipe filter logic
    }
  }
});
}

// Utility function to render the page
export function renderCuisinesPage() {
  document.body.innerHTML = createCuisinesPage();
  initializeCuisinesPage();
}