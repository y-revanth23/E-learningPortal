// ===== LOGIN PAGE =====
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const error = document.getElementById("errorMsg");

    if (username === "" || password === "") {
      error.textContent = "⚠️ Please fill all fields!";
    } else {
      localStorage.setItem("username", username); // save username
      window.location.href = "index.html"; // redirect to homepage
    }
  });
}

// ===== HOMEPAGE =====
const greetingEl = document.getElementById("greeting");
const welcomeMsg = document.getElementById("welcomeMsg");
const logoutBtn = document.getElementById("logoutBtn");

const username = localStorage.getItem("username");

// If user is logged in
if (username && greetingEl && logoutBtn) {
  greetingEl.textContent = "Hello, " + username;
  welcomeMsg.textContent = "Welcome back, " + username + "! Explore our courses below.";
  logoutBtn.style.display = "inline-block"; // show logout button
} else if (window.location.pathname.includes("index.html")) {
  // If not logged in, redirect to login page
  window.location.href = "login.html";
}

// ===== LOGOUT =====
if (logoutBtn) {
  logoutBtn.addEventListener("click", function() {
    localStorage.removeItem("username"); // clear session
    window.location.href = "login.html"; // redirect to login page
  });
}
