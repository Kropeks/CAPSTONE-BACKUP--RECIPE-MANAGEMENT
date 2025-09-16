// Index Page
export function createIndexPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SavoryFeeds - Login</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    .bg-matte-green { background-color: #6B8E23; }
    .bg-olive-green { background-color: #808000; }
    .bg-matte-green { background-color: #9ACD32; }
    .text-matte-green { color: #556B2F; }
    .text-olive-green { color: #6B8E23; }
  </style>
</head>
<body class="bg-matte-green h-screen flex items-center justify-center">
  <div class="flex w-[1000px] bg-matte-green">
    <!-- Left side -->
    <div class="w-1/2 flex items-center justify-center">
      <h1 class="text-[70px] font-extrabold leading-tight text-olive-green text-center">
        SAVORY <br> FEEDS
      </h1>
    </div>
    <!-- Right side -->
    <div class="w-1/2 flex items-center justify-center">
      <div class="bg-matte-green p-10 rounded-2xl shadow-lg w-[350px]">
        <form id="loginForm" class="space-y-4">
          <!-- Username -->
          <div>
            <label class="block text-[#E2E2D8] mb-1">Username</label>
            <input type="text" id="username" class="w-full px-4 py-2 rounded-full bg-white focus:outline-none shadow">
            <p id="usernameError" class="text-white text-sm hidden">Please fill in this information</p>
          </div>
          <!-- Password -->
          <div>
            <label class="block text-[#E2E2D8] mb-1">Password</label>
            <input type="password" id="password" class="w-full px-4 py-2 rounded-full bg-white focus:outline-none shadow">
            <p id="passwordError" class="text-white text-sm hidden">Please fill in this information</p>
          </div>
          <!-- Submit button -->
          <button type="submit" class="w-full py-2 bg-[#F39C5A] rounded-full text-[#3A2B1D] font-semibold shadow hover:brightness-110 transition">
            Submit
          </button>
          <!-- Sign-up link -->
          <div class="text-center text-sm text-[#E2E2D8]">
            No account yet? 
            <a href="signup.html" class="text-black hover:underline">Sign-up</a>
          </div>
          <!-- Guest button -->
          <button type="button" onclick="continueAsGuest()" class="w-full py-2 bg-[#F39C5A] rounded-full text-[#3A2B1D] italic font-semibold shadow hover:brightness-110 transition">
            Continue as Guest
          </button>
        </form>
      </div>
    </div>
  </div>

  
</body>
</html>
`;
}

export function initializeIndexPage() {
  // Login form handling
    document.getElementById("loginForm").addEventListener("submit", function(e) {
      e.preventDefault();
      const usernameField = document.getElementById("username");
      const passwordField = document.getElementById("password");
      let valid = true;

      // Reset warnings
      document.getElementById("usernameError").classList.add("hidden");
      document.getElementById("passwordError").classList.add("hidden");
      usernameField.classList.remove("border-2", "border-red-500");
      passwordField.classList.remove("border-2", "border-red-500");

      // Check for empty fields
      if (!usernameField.value.trim()) {
        document.getElementById("usernameError").classList.remove("hidden");
        usernameField.classList.add("border-2", "border-red-500");
        valid = false;
      }
      if (!passwordField.value.trim()) {
        document.getElementById("passwordError").classList.remove("hidden");
        passwordField.classList.add("border-2", "border-red-500");
        valid = false;
      }

      // If valid, store username & go to main page
      if (valid) {
        // Example: When the login is successful
        const usernameValue = document.querySelector("#username").value || "Guest";
        localStorage.setItem("username", usernameValue);
        window.location.href = "main.html";
      }
    });

    // Continue as Guest button
    function continueAsGuest() {
      localStorage.setItem("username", "Guest");
      window.location.href = "mainpage.html";
    }
}

// Utility function to render the page
export function renderIndexPage() {
  document.body.innerHTML = createIndexPage();
  initializeIndexPage();
}