// Menu Page
export function createMenuPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Menu - SavoryFeeds</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    .bg-matte-green { background-color: #6B8E23; }
    .bg-olive-green { background-color: #808000; }
    .bg-matte-light { background-color: #9ACD32; }
    .text-matte-green { color: #556B2F; }
    .text-olive-green { color: #6B8E23; }
  </style>
</head>
<body class="bg-matte-light min-h-screen text-gray-800">

  <!-- Header -->
  <header class="bg-matte-green text-white p-6 shadow-md flex justify-between items-center">
    <h1 class="text-2xl font-bold">SavoryFeeds Menu</h1>
    <a href="index.html" class="bg-[#F39C5A] text-[#3A2B1D] px-4 py-2 rounded-full font-semibold hover:brightness-110 transition">
      Back to Dashboard
    </a>
  </header>

  <!-- Menu Grid -->
  <main class="max-w-6xl mx-auto px-4 py-10">
    <h2 class="text-3xl font-extrabold mb-6 text-center">Explore Our Dishes</h2>

    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
      <!-- Menu Card -->
      <div class="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition">
        <img src="https://source.unsplash.com/400x300/?pasta" alt="Pasta" class="w-full h-48 object-cover">
        <div class="p-4">
          <h3 class="text-xl font-bold">Creamy Alfredo Pasta</h3>
          <p class="text-sm mt-2 text-gray-600">Rich and creamy pasta with herbs and parmesan.</p>
        </div>
      </div>

      <div class="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition">
        <img src="https://source.unsplash.com/400x300/?burger" alt="Burger" class="w-full h-48 object-cover">
        <div class="p-4">
          <h3 class="text-xl font-bold">Gourmet Beef Burger</h3>
          <p class="text-sm mt-2 text-gray-600">Juicy grilled beef patty with house-made sauces.</p>
        </div>
      </div>

      <div class="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition">
        <img src="https://source.unsplash.com/400x300/?salad" alt="Salad" class="w-full h-48 object-cover">
        <div class="p-4">
          <h3 class="text-xl font-bold">Garden Fresh Salad</h3>
          <p class="text-sm mt-2 text-gray-600">A refreshing mix of greens, nuts, and vinaigrette.</p>
        </div>
      </div>

      <!-- Add more cards as needed -->
    </div>
  </main>
</body>
</html>
`;
}



// Utility function to render the page
export function renderMenuPage() {
  document.body.innerHTML = createMenuPage();
  
}