// Community Page
export function createCommunityPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Savory Feeds</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <!-- Display title font -->
    <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&display=swap" rel="stylesheet">
    <!-- FitSavory hover font -->
    <link href="https://fonts.googleapis.com/css2?family=Merienda:wght@700&display=swap" rel="stylesheet">
    <style>
        .bg-mainpage-bg { background-color: #AAB99A; }
        .bg-recipe-card { background-color: #C1D2AF; }
        .bg-matte-green { background-color: #6B8E23; }
        .bg-olive-green { background-color: #808000; }
        .bg-matte-light { background-color: #9ACD32; }
        .text-matte-green { color: #556B2F; }
        .text-olive-green { color: #6B8E23; }
        .bg-card-overlay { background: rgba(255, 255, 255, 0.9); }
        /* Fun, readable display font for titles */
        .title-font { font-family: 'Fredoka', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; letter-spacing: 0.2px; }
        h1, h2, h3, h4, header a[href="mainpage.html"], header a#brandTitle { font-family: 'Fredoka', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; }
        .hover-cursive:hover { font-family: 'Brush Script MT', cursive; }
        /* FitSavory tab: readable cursive on hover, bold weight */
        .fitsavory-hover:hover { font-family: 'Merienda', cursive; font-weight: 700; }
        .hover-scale-200 { transition: transform 200ms ease-out; transform-origin: center; }
        .hover-scale-200:hover { transform: scale(2); }
    </style>
</head>
<body class="bg-mainpage-bg min-h-screen">
    <!-- Navigation Bar -->
    <header class="w-full flex justify-center bg-mainpage-bg py-3 sticky top-0 z-50">
      <div class="bg-white rounded-xl shadow flex items-center justify-between w-full max-w-7xl px-8 py-6">
        <div class="flex items-center">
          <a href="mainpage.html" class="title-font text-2xl font-bold text-olive-green hover:text-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1D2AF]" title="Go to Main Page">SAVORYFEEDS</a>
          
        </div>
        <nav class="flex items-center gap-x-8 text-lg font-medium relative z-10">
          <a href="cuisines.html" class="flex items-center px-4 py-2 rounded-full transition-colors duration-200 ease-out hover:text-green-700 hover:bg-[#C1D2AF]/60 hover:font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1D2AF]">Cuisines</a>
          <a href="favourites.html" class="flex items-center px-4 py-2 rounded-full transition-colors duration-200 ease-out hover:text-green-700 hover:bg-[#C1D2AF]/60 hover:font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1D2AF]">Favourites</a>
          <a href="http://localhost:3000/dashboard" class="inline-flex items-center justify-center whitespace-nowrap w-[130px] px-4 py-2 text-center rounded-full transition duration-200 ease-out hover:text-green-700 fitsavory-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1D2AF]"><span class="inline-block hover-scale-200">FitSavory</span></a>
          <div id="categoryMenu" class="relative flex items-center">
            <button id="categoryBtn" class="flex items-center px-4 py-2 rounded-full transition-colors duration-200 ease-out hover:text-green-700 hover:bg-[#C1D2AF]/60 hover:font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1D2AF]" aria-haspopup="true" aria-expanded="false">Categories</button>
            <div id="categoryDropdown" class="absolute left-0 top-full mt-2 w-96 bg-white/90 backdrop-blur-md rounded-lg shadow-lg hidden z-50" role="menu" aria-labelledby="categoryBtn">
              <ul class="grid grid-cols-2 gap-2 p-4 text-gray-800">
                <li><a href="breakfast.html" class="block px-3 py-2 rounded transition-all duration-200 ease-out hover:bg-[#C1D2AF]/40 hover:text-green-800 hover:translate-x-1">Breakfast</a></li>
                <li><a href="lunch.html" class="block px-3 py-2 rounded transition-all duration-200 ease-out hover:bg-[#C1D2AF]/40 hover:text-green-800 hover:translate-x-1">Lunch</a></li>
                <li><a href="dinner.html" class="block px-3 py-2 rounded transition-all duration-200 ease-out hover:bg-[#C1D2AF]/40 hover:text-green-800 hover:translate-x-1">Dinner</a></li>
                <li><a href="appetizers.html" class="block px-3 py-2 rounded transition-all duration-200 ease-out hover:bg-[#C1D2AF]/40 hover:text-green-800 hover:translate-x-1">Appetizers</a></li>
                <li><a href="salads.html" class="block px-3 py-2 rounded transition-all duration-200 ease-out hover:bg-[#C1D2AF]/40 hover:text-green-800 hover:translate-x-1">Salads</a></li>
                <li><a href="maincourse.html" class="block px-3 py-2 rounded transition-all duration-200 ease-out hover:bg-[#C1D2AF]/40 hover:text-green-800 hover:translate-x-1">Main Course</a></li>
                <li><a href="sidedishes.html" class="block px-3 py-2 rounded transition-all duration-200 ease-out hover:bg-[#C1D2AF]/40 hover:text-green-800 hover:translate-x-1">Side Dishes</a></li>
                <li><a href="bakedgoods.html" class="block px-3 py-2 rounded transition-all duration-200 ease-out hover:bg-[#C1D2AF]/40 hover:text-green-800 hover:translate-x-1">Baked Goods</a></li>
              </ul>
            </div>
          </div>
          
          <a href="community.html" class="flex items-center px-4 py-2 rounded-full transition-colors duration-200 ease-out hover:text-green-700 hover:bg-[#C1D2AF]/60 hover:font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1D2AF]">Community</a>
          <a href="mainpage.html#about-us" class="flex items-center whitespace-nowrap px-4 py-2 rounded-full transition-colors duration-200 ease-out hover:text-green-700 hover:bg-[#C1D2AF]/60 hover:font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1D2AF]">About&nbsp;Us</a>
        </nav>
        <div class="flex items-center gap-4 ml-8">
          <div class="relative">
            <button id="notifBtn" onclick="toggleNotifDropdown()" class="relative w-11 h-11 flex items-center justify-center rounded-lg bg-[#C1D2AF] border border-[#6B8E23]/30 shadow transition transform hover:scale-105 hover:bg-[#AAB99A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1D2AF]" title="Notifications - SavoryFlavors">
              <i class="fas fa-bell text-[22px] text-black"></i>
            </button>
            <div id="notifDropdown" class="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg hidden z-50">
              <div class="p-4 border-b font-semibold">SavoryFlavors Inbox</div>
              <ul class="divide-y">
                <li class="p-3 hover:bg-gray-100">Welcome to SavoryFeeds!</li>
                <li class="p-3 hover:bg-gray-100">Your recipe was approved.</li>
                <li class="p-3 hover:bg-gray-100">You have 2 new followers.</li>
              </ul>
            </div>
          </div>
          <button class="relative w-11 h-11 flex items-center justify-center rounded-lg bg-white border border-[#6B8E23]/30 shadow transition transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1D2AF]" title="Profile - SavoryFlavors">
            <i class="fas fa-user text-[22px] text-black"></i>
          </button>
          <a href="upload.html" class="relative w-11 h-11 flex items-center justify-center rounded-lg bg-[#C1D2AF] border border-[#6B8E23]/30 shadow transition transform hover:scale-105 hover:bg-[#AAB99A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1D2AF]" title="Upload - SavoryFlavors">
            <i class="fas fa-upload text-[22px] text-black"></i>
          </a>
        </div>
      </div>
    </header>


    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-6 py-8">
        <!-- Community Header -->
        <div class="text-center mb-12">
            <h2 class="title-font text-6xl font-bold text-olive-green opacity-80 mb-8">Community</h2>
        </div>
    </main>





</body>
</html>
`;
}

export function initializeCommunityPage() {
  // Categories: hover to open with delay to avoid accidental close
(function(){
  // Adjust hide delay here (ms)
  window.categoryHideDelayMs = window.categoryHideDelayMs || 250;

  const categoryMenu = document.getElementById('categoryMenu');
  const categoryBtn = document.getElementById('categoryBtn');
  const categoryDropdownEl = document.getElementById('categoryDropdown');
  if (!categoryMenu || !categoryBtn || !categoryDropdownEl) return;

  let hideTimer = null;

  function openCategories() {
    clearTimeout(hideTimer);
    categoryDropdownEl.classList.remove('hidden');
    categoryBtn.setAttribute('aria-expanded', 'true');
  }
  function scheduleCloseCategories() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      categoryDropdownEl.classList.add('hidden');
      categoryBtn.setAttribute('aria-expanded', 'false');
    }, window.categoryHideDelayMs);
  }
  function toggleCategories(e) {
    e && e.preventDefault();
    categoryDropdownEl.classList.toggle('hidden');
    const expanded = categoryDropdownEl.classList.contains('hidden') ? 'false' : 'true';
    categoryBtn.setAttribute('aria-expanded', expanded);
  }

  categoryBtn.addEventListener('mouseenter', openCategories);
  categoryDropdownEl.addEventListener('mouseenter', openCategories);
  categoryBtn.addEventListener('mouseleave', scheduleCloseCategories);
  categoryDropdownEl.addEventListener('mouseleave', scheduleCloseCategories);
  categoryBtn.addEventListener('click', toggleCategories);

  document.addEventListener('click', function(e){
    if (!categoryMenu.contains(e.target)) {
      categoryDropdownEl.classList.add('hidden');
      categoryBtn.setAttribute('aria-expanded', 'false');
    }
  });
})();
}

// Utility function to render the page
export function renderCommunityPage() {
  document.body.innerHTML = createCommunityPage();
  initializeCommunityPage();
}