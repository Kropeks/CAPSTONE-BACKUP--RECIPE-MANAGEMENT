// Favourites Page
export function createFavouritesPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Favourites - Recipe Management</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    .bg-mainpage-bg { background-color: #AAB99A; }
    .bg-recipe-card { background-color: #C1D2AF; }
    .recipe-card { background-color: #6B8E23; }
    .bg-olive-green { background-color: #808000; }
    .bg-matte-green { background-color: #9ACD32; }
    .text-matte-green { color: #556B2F; }
    .text-olive-green { color: #6B8E23; }
  </style>
</head>
<body class="bg-mainpage-bg min-h-screen">
  <!-- Main Content Area -->
  <div class="max-w-6xl mx-auto px-8 py-8">
    <!-- Header -->
    <div class="mb-8">
      <div class="bg-white rounded-xl shadow flex items-center justify-between mb-4 px-8 py-6">
        <div class="flex items-center">
          <!-- Back Arrow as a link -->
          <a href="mainpage.html" class="text-2xl mr-4 hover:underline">←</a>
          <h1 class="text-4xl font-bold text-dark-gray">YOUR FAVOURITE RECIPES</h1>
        </div>

        <!-- Category Navigation -->
        <div class="flex gap-3">
          <button onclick="filterRecipes('breakfast')" class="category-btn px-6 py-2 rounded-full text-dark-gray transition-colors" data-category="breakfast">
            Breakfast
          </button>
          <button onclick="filterRecipes('lunch')" class="category-btn px-6 py-2 rounded-full text-dark-gray transition-colors" data-category="lunch">
            Lunch
          </button>
          <button onclick="filterRecipes('dinner')" class="category-btn px-6 py-2 rounded-full text-dark-gray transition-colors" data-category="dinner">
            Dinner
          </button>
          <button onclick="filterRecipes('desserts')" class="category-btn px-6 py-2 rounded-full text-dark-gray transition-colors bg-light-green border border-gray-300" data-category="desserts">
            Desserts
          </button>
        </div>
      </div>
      <hr class="border-gray-300">
    </div>

    <!-- Recipe Grid -->
    <div id="recipeGrid" class="grid grid-cols-3 gap-6">
      <!-- Recipe cards will be dynamically loaded from database -->
    </div>
  </div>

  
</body>
</html>
`;
}

export function initializeFavouritesPage() {
  function filterRecipes(category) {
      // Update button styles
      const buttons = document.querySelectorAll('.category-btn');
      buttons.forEach(btn => {
        btn.classList.remove('bg-light-green', 'border', 'border-gray-300');
        btn.classList.add('bg-button-gray');
      });

      // Highlight selected button
      const selectedBtn = document.querySelector(\`[data-category="\${category}"]\`);
      selectedBtn.classList.remove('bg-button-gray');
      selectedBtn.classList.add('bg-light-green', 'border', 'border-gray-300');

      // Show/hide recipe cards
      const recipeCards = document.querySelectorAll('.recipe-card');
      recipeCards.forEach(card => {
        if (card.dataset.category === category) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    }

    // Initialize with desserts selected
    document.addEventListener('DOMContentLoaded', function () {
      filterRecipes('desserts');
    });
}

// Utility function to render the page
export function renderFavouritesPage() {
  document.body.innerHTML = createFavouritesPage();
  initializeFavouritesPage();
}