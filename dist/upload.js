// Upload Page
export function createUploadPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Submit your Own Recipe - SavoryFlavors</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Font Awesome for upload icon -->
  <script src="https://kit.fontawesome.com/6e8a15d6b4.js" crossorigin="anonymous"></script>
  <style>
    .bg-main { background-color: #AAB99A; }
    .bg-panel { background-color: #C1D2AF; }
    .bg-inner { background-color: #AAB99A; }
    .text-logo { color: #6B8E23; }
    .btn-orange { background-color: #FFB366; }
  </style>
</head>
<body class="min-h-screen flex flex-col items-center py-8">
  <div class="w-full max-w-6xl mx-auto">
    <header class="w-full flex justify-center">
      <div class="bg-white rounded-xl shadow flex items-center justify-between w-full max-w-6xl px-8 py-6">
        <div class="text-3xl font-bold text-olive-green">SAVORY FLAVORS</div>
        <nav class="flex gap-8 text-lg font-medium relative z-10">
          <span>Submit your Own Recipe</span>
        </nav>
      </div>
    </header>
    <!-- Main Panel -->
    <div class="bg-panel rounded-3xl p-8 flex flex-col md:flex-row gap-8 shadow-lg">
      <!-- Left: Name, Photo, Category -->
      <div class="flex flex-col items-center w-full md:w-1/3 gap-6">
        <input type="text" placeholder="recipe name" class="w-full text-lg px-6 py-2 rounded-full border border-gray-300 focus:outline-none mb-2 font-serif"/>
        <!-- Photo Upload -->
        <label for="photoInput" class="w-48 h-56 bg-white rounded-2xl flex flex-col items-center justify-center mb-2 shadow relative cursor-pointer hover:bg-gray-100 transition">
          <input id="photoInput" name="photo" type="file" accept="image/*" class="hidden" onchange="previewPhoto(event)" />
          <img id="photoPreview" src="" alt="Preview" class="w-full h-full object-contain rounded-2xl absolute top-0 left-0 hidden" />
          <div id="uploadIconBox" class="flex flex-col items-center justify-center">
            <i class="fas fa-upload text-5xl text-gray-400 mb-2"></i>
            <span class="text-gray-400">Upload Photo</span>
          </div>
        </label>
        <div class="w-full">
          <label class="block text-lg font-semibold mb-1 text-center">Photo</label>
          <!-- Custom Dropdown -->
          <div class="relative w-full">
            <button id="dropdownBtn" type="button" class="w-full px-3 py-2 rounded border border-gray-400 bg-white text-base flex justify-between items-center" onclick="toggleDropdown()">
              <span id="selectedCategory">Select category...</span>
              <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
            </button>
            <div id="dropdownMenu" class="absolute left-0 mt-1 w-full bg-white border border-gray-300 rounded shadow-lg z-10 hidden max-h-40 overflow-y-auto">
              <div class="dropdown-item px-4 py-2 hover:bg-gray-100 cursor-pointer">Breakfast</div>
              <div class="dropdown-item px-4 py-2 hover:bg-gray-100 cursor-pointer">Lunch</div>
              <div class="dropdown-item px-4 py-2 hover:bg-gray-100 cursor-pointer">Dinner</div>
              <div class="dropdown-item px-4 py-2 hover:bg-gray-100 cursor-pointer">Dessert</div>
              <div class="dropdown-item px-4 py-2 hover:bg-gray-100 cursor-pointer">Appetizers</div>
              <div class="dropdown-item px-4 py-2 hover:bg-gray-100 cursor-pointer">Baked Goods</div>
              <div class="dropdown-item px-4 py-2 hover:bg-gray-100 cursor-pointer">Side Dishes</div>
              <div class="dropdown-item px-4 py-2 hover:bg-gray-100 cursor-pointer">Main Course</div>
            </div>
            <input type="hidden" name="category" id="categoryInput" />
          </div>
        </div>
        <button class="btn-orange text-black font-bold px-8 py-2 rounded-full mt-2 hover:bg-orange-300 transition">Publish</button>
      </div>
      <!-- Right: Introduction, Recipe, Ingredients -->
      <div class="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="flex flex-col gap-4">
          <label class="font-bold text-xl font-serif">Introduction</label>
          <textarea class="w-full h-28 rounded-2xl p-4 bg-inner border border-gray-300 font-serif" placeholder="say something about your dish..."></textarea>
        </div>
        <div class="flex flex-col gap-4">
          <label class="font-bold text-xl font-serif">Recipe</label>
          <textarea class="w-full h-48 rounded-2xl p-4 bg-inner border border-gray-300 font-serif" placeholder="step-by-step......"></textarea>
        </div>
        <div class="flex flex-col gap-4 col-span-2 md:col-span-1">
          <label class="font-bold text-xl font-serif">Ingredients</label>
          <textarea class="w-full h-32 rounded-2xl p-4 bg-inner border border-gray-300 font-serif" placeholder="• "></textarea>
        </div>
      </div>
    </div>
  </div>
  
  
</body>
</html>
`;
}

export function initializeUploadPage() {
  // Custom Dropdown Logic
    const dropdownBtn = document.getElementById('dropdownBtn');
    const dropdownMenu = document.getElementById('dropdownMenu');
    const selectedCategory = document.getElementById('selectedCategory');
    const categoryInput = document.getElementById('categoryInput');
    const items = dropdownMenu.querySelectorAll('.dropdown-item');

    function toggleDropdown() {
      dropdownMenu.classList.toggle('hidden');
    }

    items.forEach(item => {
      item.addEventListener('click', function() {
        selectedCategory.textContent = this.textContent;
        categoryInput.value = this.textContent;
        dropdownMenu.classList.add('hidden');
      });
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
      if (!dropdownBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
        dropdownMenu.classList.add('hidden');
      }
    });
}

// Utility function to render the page
export function renderUploadPage() {
  document.body.innerHTML = createUploadPage();
  initializeUploadPage();
}