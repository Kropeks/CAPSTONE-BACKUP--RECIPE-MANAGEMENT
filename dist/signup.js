// Signup Page
export function createSignupPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SavoryFeeds - Sign Up</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    .bg-matte-green { background-color: #6B8E23; }
    .bg-olive-green { background-color: #808000; }
    .bg-matte-light { background-color: #9ACD32; }
    .text-matte-green { color: #556B2F; }
    .text-olive-green { color: #6B8E23; }
  </style>
</head>
<body class="bg-matte-light h-screen flex items-center justify-center relative">
  
  <!-- Back button -->
  <a href="index.html" class="absolute top-6 left-6 text-olive-green font-bold hover:underline">
    ← Back
  </a>

  <div class="flex w-[1000px] bg-matte-light">
    <!-- Left side -->
    <div class="w-1/2 flex items-center justify-center">
      <h1 class="text-[70px] font-extrabold leading-tight text-olive-green text-center">
        SAVORY <br> FEEDS
      </h1>
    </div>
    <!-- Right side -->
    <div class="w-1/2 flex items-center justify-center">
      <div class="bg-[#4D7B4E] p-10 rounded-2xl shadow-lg w-[350px]">
        <form id="signupForm" class="space-y-4">
          <!-- Full Name -->
          <div>
            <label class="block text-[#E2E2D8] mb-1">Full Name</label>
            <input type="text" id="fullname" class="w-full px-4 py-2 rounded-full bg-white focus:outline-none shadow">
            <p id="fullnameError" class="text-white text-sm hidden">Please fill in this information</p>
          </div>
          <!-- Email -->
          <div>
            <label class="block text-[#E2E2D8] mb-1">Email</label>
            <input type="email" id="email" class="w-full px-4 py-2 rounded-full bg-white focus:outline-none shadow">
            <p id="emailError" class="text-white text-sm hidden">Please fill in this information</p>
            <p id="emailUsedError" class="text-white text-sm hidden">This email is already used or unavailable</p>
          </div>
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
          <!-- Confirm Password -->
          <div>
            <label class="block text-[#E2E2D8] mb-1">Confirm Password</label>
            <input type="password" id="confirmPassword" class="w-full px-4 py-2 rounded-full bg-white focus:outline-none shadow">
            <p id="confirmPasswordError" class="text-white text-sm hidden">Please fill in this information</p>
          </div>
          <!-- Submit button -->
          <button type="submit" class="w-full py-2 bg-[#F39C5A] rounded-full text-[#3A2B1D] font-semibold shadow hover:brightness-110 transition">
            Sign Up
          </button>
          <!-- Back to login link -->
          <div class="text-center text-sm text-[#E2E2D8]">
            Already have an account? 
            <a href="index.html" class="text-black hover:underline">Log in</a>
          </div>
        </form>
      </div>
    </div>
  </div>

  
</body>
</html>
`;
}

export function initializeSignupPage() {
  document.getElementById("signupForm").addEventListener("submit", function(e) {
      e.preventDefault(); // stop form from submitting
      let valid = true;

      // Get field values
      const fullname = document.getElementById("fullname");
      const email = document.getElementById("email");
      const username = document.getElementById("username");
      const password = document.getElementById("password");
      const confirmPassword = document.getElementById("confirmPassword");

      // Reset errors
      document.querySelectorAll("p[id$='Error']").forEach(el => el.classList.add("hidden"));
      document.querySelectorAll("input").forEach(el => el.classList.remove("border-2", "border-red-500"));

      // Check for empty fields
      if (!fullname.value.trim()) { document.getElementById("fullnameError").classList.remove("hidden"); fullname.classList.add("border-2", "border-red-500"); valid = false; }
      if (!email.value.trim()) { document.getElementById("emailError").classList.remove("hidden"); email.classList.add("border-2", "border-red-500"); valid = false; }
      if (!username.value.trim()) { document.getElementById("usernameError").classList.remove("hidden"); username.classList.add("border-2", "border-red-500"); valid = false; }
      if (!password.value.trim()) { document.getElementById("passwordError").classList.remove("hidden"); password.classList.add("border-2", "border-red-500"); valid = false; }
      if (!confirmPassword.value.trim()) { document.getElementById("confirmPasswordError").classList.remove("hidden"); confirmPassword.classList.add("border-2", "border-red-500"); valid = false; }

      // Check if email is "already used" (fake check for now)
      if (email.value.trim() === "test@example.com") {
        document.getElementById("emailUsedError").classList.remove("hidden");
        email.classList.add("border-2", "border-red-500");
        valid = false;
      }

      // Check if passwords match
      if (password.value && confirmPassword.value && password.value !== confirmPassword.value) {
        document.getElementById("confirmPasswordError").textContent = "Passwords do not match";
        document.getElementById("confirmPasswordError").classList.remove("hidden");
        confirmPassword.classList.add("border-2", "border-red-500");
        valid = false;
      }

      // If valid, simulate success
      if (valid) {
        alert("Account created successfully!");
        window.location.href = "index.html";
      }
    });
}

// Utility function to render the page
export function renderSignupPage() {
  document.body.innerHTML = createSignupPage();
  initializeSignupPage();
}