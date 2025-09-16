// Sidedishes Page
export function createSidedishesPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Side Dishes - SavoryFeeds</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    .bg-mainpage-bg { background-color: #AAB99A; }
    .bg-recipe-card { background-color: #C1D2AF; }
    .text-olive-green { color: #6B8E23; }
  </style>
</head>
<body class="bg-mainpage-bg min-h-screen">
  <main class="max-w-7xl mx-auto px-6 py-8">
    <div class="flex items-center justify-between mb-8">
      <div class="flex items-center gap-4">
        <a href="mainpage.html" class="text-3xl text-black font-bold">&#8592;</a>
        <h2 class="text-4xl font-bold text-black">Side Dishes</h2>
      </div>
      <div class="flex gap-4">
        <a href="breakfast.html" class="bg-white border border-gray-300 rounded-full px-4 py-1 font-semibold text-gray-700 shadow-sm">Breakfast</a>
        <a href="lunch.html" class="bg-white border border-gray-300 rounded-full px-4 py-1 font-semibold text-gray-700 shadow-sm">Lunch</a>
        <a href="dinner.html" class="bg-white border border-gray-300 rounded-full px-4 py-1 font-semibold text-gray-700 shadow-sm">Dinner</a>
        <a href="desserts.html" class="bg-white border border-gray-300 rounded-full px-4 py-1 font-semibold text-gray-700 shadow-sm">Desserts</a>
        <a href="salads.html" class="bg-white border border-gray-300 rounded-full px-4 py-1 font-semibold text-gray-700 shadow-sm">Salads</a>
        <a href="appetizers.html" class="bg-white border border-gray-300 rounded-full px-4 py-1 font-semibold text-gray-700 shadow-sm">Appetizers</a>
        
        <a href="maincourse.html" class="bg-white border border-gray-300 rounded-full px-4 py-1 font-semibold text-gray-700 shadow-sm">Main Course</a>
        <a href="bakedgoods.html" class="bg-white border border-gray-300 rounded-full px-4 py-1 font-semibold text-gray-700 shadow-sm">Baked Goods</a>
      </div>
    </div>
    <div class="bg-recipe-card rounded-3xl p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[300px]">
      <!-- Recipes will appear here when published -->
    </div>
  </main>
</body>
</html>
`;
}



// Utility function to render the page
export function renderSidedishesPage() {
  document.body.innerHTML = createSidedishesPage();
  
}