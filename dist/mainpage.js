// Mainpage Page
export function createMainpagePage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>SavoryFlavors - Featured Recipe</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    html { scroll-behavior: smooth; }
    .bg-mainpage-bg { background-color: #AAB99A; }
    .bg-recipe-card { background-color: #C1D2AF; }
    .recipe-card { background-color: #6B8E23; }
    .bg-olive-green { background-color: #808000; }
    .bg-matte-green { background-color: #9ACD32; }
    .text-matte-green { color: #556B2F; }
    .text-olive-green { color: #6B8E23; }
    /* Fun, readable display font for titles */
    .title-font { font-family: 'Fredoka', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; letter-spacing: 0.2px; }
    h1, h2, h3, h4, #brandTitle { font-family: 'Fredoka', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; }
    .hover-cursive:hover { font-family: 'Kalam', cursive; }
    /* FitSavory tab: readable cursive on hover, bold weight */
    .fitsavory-hover:hover { font-family: 'Merienda', cursive; font-weight: 700; }
    .hover-scale-200 { transition: transform 200ms ease-out; transform-origin: center; }
    .hover-scale-200:hover { transform: scale(2); }
  </style>
  <!-- Font Awesome CSS for icons (align with community.html) -->
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
  <!-- Readable cursive font for hover effects -->
  <link href="https://fonts.googleapis.com/css2?family=Kalam:wght@400;600&display=swap" rel="stylesheet">
  <!-- Display title font -->
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&display=swap" rel="stylesheet">
  <!-- FitSavory hover font -->
  <link href="https://fonts.googleapis.com/css2?family=Merienda:wght@700&display=swap" rel="stylesheet">
</head>
<body class="bg-mainpage-bg min-h-screen flex flex-col items-center">

  <!-- Header -->
  <header class="w-full flex justify-center bg-mainpage-bg py-3 sticky top-0 z-50">
    <div class="bg-white rounded-xl shadow flex items-center justify-between w-full max-w-screen-xl px-8 py-6">
      <a id="brandTitle" href="#" class="title-font text-2xl font-bold text-olive-green hover-cursive cursor-pointer transition-transform duration-200 hover:scale-105 antialiased px-3 py-1 rounded" title="Go to top">SavoryFlavors</a>
      <nav class="flex items-center gap-x-8 text-lg font-medium relative z-10">
        <a href="cuisines.html" class="flex items-center px-4 py-2 rounded-full transition-colors duration-200 ease-out hover:text-green-700 hover:bg-[#C1D2AF]/60 hover:font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1D2AF]">Cuisines</a>
        <a href="favourites.html" class="flex items-center px-4 py-2 rounded-full transition-colors duration-200 ease-out hover:text-green-700 hover:bg-[#C1D2AF]/60 hover:font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1D2AF]">Favourites</a>
        <a href="http://localhost:3000/dashboard" class="inline-flex items-center justify-center whitespace-nowrap w-[130px] px-4 py-2 text-center rounded-full transition duration-200 ease-out hover:text-green-700 fitsavory-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1D2AF]"><span class="inline-block hover-scale-200">FitSavory</span></a>
        <div id="categoryMenu" class="relative flex items-center">
          <button id="categoryBtn" class="flex items-center px-4 py-2 rounded-full transition-colors duration-200 ease-out hover:text-green-700 hover:bg-[#C1D2AF]/60 hover:font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1D2AF]" aria-haspopup="true" aria-expanded="false">Categories</button>
          <!-- Dropdown Mega Menu -->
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
        <a href="#about-us" class="flex items-center whitespace-nowrap px-4 py-2 rounded-full transition-colors duration-200 ease-out hover:text-green-700 hover:bg-[#C1D2AF]/60 hover:font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1D2AF]">About Us</a>
      </nav>
      <!-- Custom Icons -->
      <div class="flex items-center gap-4 ml-8">
        <!-- Notification Bell -->
        <div class="relative">
          <button id="notifBtn" onclick="toggleNotifDropdown()" class="relative w-11 h-11 flex items-center justify-center rounded-lg bg-[#C1D2AF] border border-[#6B8E23]/30 shadow transition transform hover:scale-105 hover:bg-[#AAB99A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1D2AF]" title="Notifications - SavoryFlavors">
            <i class="fa-solid fa-bell text-[22px] text-black"></i>
          </button>
          <!-- Dropdown Inbox -->
          <div id="notifDropdown" class="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg hidden z-50">
            <div class="p-4 border-b font-semibold">SavoryFlavors Inbox</div>
            <ul class="divide-y">
              <li class="p-3 hover:bg-gray-100">Welcome to SavoryFeeds!</li>
              <li class="p-3 hover:bg-gray-100">Your recipe was approved.</li>
              <li class="p-3 hover:bg-gray-100">You have 2 new followers.</li>
            </ul>
          </div>
        </div>
        <!-- User/Profile -->
        <button class="relative w-11 h-11 flex items-center justify-center rounded-lg bg-white border border-[#6B8E23]/30 shadow transition transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1D2AF]" title="Profile - SavoryFlavors">
          <i class="fa-solid fa-user text-[22px] text-black"></i>
        </button>
        <!-- Upload -->
        <button class="relative w-11 h-11 flex items-center justify-center rounded-lg bg-[#C1D2AF] border border-[#6B8E23]/30 shadow transition transform hover:scale-105 hover:bg-[#AAB99A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1D2AF]" title="Upload - SavoryFlavors">
          <i class="fa-solid fa-upload text-[22px] text-black"></i>
        </button>
      </div>
    </div>
  </header>

  <!-- Main Content -->
  <main class="w-full flex flex-col items-center mt-8">
    <h2 class="text-5xl font-light mb-6">Featuring</h2>
    <section class="bg-recipe-card rounded-3xl shadow-lg flex p-10 w-full max-w-6xl min-h-[200px] items-center justify-center">
      <!-- Recipes will appear here dynamically from the database. -->
    </section>
  </main>

  <!-- Categories Section -->
  <section id="categories" class="w-full flex flex-col items-center mt-20 mb-14 scroll-mt-28">
    <h2 class="text-5xl font-extrabold mb-10 tracking-wide">CATEGORIES</h2>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-12 mb-14">
      <a href="breakfast.html" class="flex flex-col items-center group">
        <img src="https://via.placeholder.com/180" alt="Breakfast" class="rounded-3xl w-48 h-40 object-cover shadow-lg group-hover:scale-105 transition" />
        <span class="mt-4 text-2xl font-bold">Breakfast</span>
      </a>
      <a href="desserts.html" class="flex flex-col items-center group">
        <img src="https://via.placeholder.com/180" alt="Dessert" class="rounded-3xl w-48 h-40 object-cover shadow-lg group-hover:scale-105 transition" />
        <span class="mt-4 text-2xl font-bold">Dessert</span>
      </a>
      <a href="lunch.html" class="flex flex-col items-center group">
        <img src="https://via.placeholder.com/180" alt="Lunch" class="rounded-3xl w-48 h-40 object-cover shadow-lg group-hover:scale-105 transition" />
        <span class="mt-4 text-2xl font-bold">Lunch</span>
      </a>
      <a href="dinner.html" class="flex flex-col items-center group">
        <img src="https://via.placeholder.com/180" alt="Dinner" class="rounded-3xl w-48 h-40 object-cover shadow-lg group-hover:scale-105 transition" />
        <span class="mt-4 text-2xl font-bold">Dinner</span>
      </a>
    </div>
    <h2 class="text-5xl font-extrabold mb-10 tracking-wide">Community</h2>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
      <div class="flex flex-col items-center">
        <img src="https://via.placeholder.com/220" alt="Pancakes" class="rounded-3xl w-56 h-40 object-cover shadow-lg" />
        <span class="mt-4 text-xl font-semibold">by. aceanne</span>
      </div>
      <div class="flex flex-col items-center">
        <img src="https://via.placeholder.com/220" alt="Burger" class="rounded-3xl w-56 h-40 object-cover shadow-lg" />
        <span class="mt-4 text-xl font-semibold">by. aceanne</span>
      </div>
      <div class="flex flex-col items-center">
        <img src="https://via.placeholder.com/220" alt="Ribs" class="rounded-3xl w-56 h-40 object-cover shadow-lg" />
        <span class="mt-4 text-xl font-semibold">by. aceanne</span>
      </div>
      <div class="flex flex-col items-center">
        <img src="https://via.placeholder.com/220" alt="Pasta" class="rounded-3xl w-56 h-40 object-cover shadow-lg" />
        <span class="mt-4 text-xl font-semibold">by. foodiepro</span>
      </div>
      <div class="flex flex-col items-center">
        <img src="https://via.placeholder.com/220" alt="Eggs" class="rounded-3xl w-56 h-40 object-cover shadow-lg" />
        <span class="mt-4 text-xl font-semibold">by. foodielover</span>
      </div>
      <div class="flex flex-col items-center">
        <img src="https://via.placeholder.com/220" alt="Soup" class="rounded-3xl w-56 h-40 object-cover shadow-lg" />
        <span class="mt-4 text-xl font-semibold">by. foodiepro</span>
      </div>
    </div>
  </section>

  <!-- About Us Section -->
  <section id="about-us" class="w-full flex flex-col items-center justify-center bg-[#b7c6a4] py-16 scroll-mt-28">
    <h2 class="text-5xl font-extrabold text-center mb-8">About Us</h2>
    <p class="max-w-2xl mx-auto text-center text-xl font-medium leading-relaxed text-black">
      The Savory Flavors aims to simplify the way users discover, organize, and share recipes by providing an intuitive, user-friendly platform. Our goal is to create a digital space where food enthusiasts, home cooks, and busy individuals can effortlessly manage their favorite recipes, explore new dishes, and engage with a supportive culinary community.
    </p>
  </section>
  <!-- Copyright Bar -->
  <footer class="w-full bg-white py-4 flex justify-center items-center">
    <span class="text-2xl font-bold mr-2">&copy;</span>
    <span class="text-lg font-bold">2025-2026 Savory Flavors | all rights reserved.</span>
  </footer>

  <!-- JavaScript -->
  
  
  <!-- Font Awesome CDN for icons -->
  <script src="https://kit.fontawesome.com/6e8a15d6b4.js" crossorigin="anonymous"></script>
  
  
  
  
</body>
</html>
`;
}

export function initializeMainpagePage() {
  // Categories: hover to open, click to toggle (mobile-friendly)
    const categoryMenu = document.getElementById('categoryMenu');
    const categoryBtn = document.getElementById('categoryBtn');
    const dropdown = document.getElementById('categoryDropdown');

    function openCategories() {
      dropdown.classList.remove('hidden');
      categoryBtn.setAttribute('aria-expanded', 'true');
    }
    function closeCategories() {
      dropdown.classList.add('hidden');
      categoryBtn.setAttribute('aria-expanded', 'false');
    }
    function toggleCategories() {
      dropdown.classList.toggle('hidden');
      const expanded = dropdown.classList.contains('hidden') ? 'false' : 'true';
      categoryBtn.setAttribute('aria-expanded', expanded);
    }

    // Hover behavior
    categoryMenu.addEventListener('mouseenter', openCategories);
    categoryMenu.addEventListener('mouseleave', closeCategories);
    // Click: scroll to Categories section instead of toggling
    categoryBtn.addEventListener('click', function(e){
      e.preventDefault();
      const target = document.getElementById('categories');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      // Close dropdown if open
      closeCategories();
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!categoryMenu.contains(e.target)) {
        closeCategories();
      }
    });
}

// Utility function to render the page
export function renderMainpagePage() {
  document.body.innerHTML = createMainpagePage();
  initializeMainpagePage();
}