function showLogin() {
  document.getElementById("signupForm").style.display = "none";
  document.getElementById("loginForm").style.display = "block";
}

// Handle Signup
document.getElementById("signupForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const user = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    education: document.getElementById("education").value,
    interest: document.getElementById("interest").value,
    address: document.getElementById("address").value,
  };

  localStorage.setItem("user", JSON.stringify(user));
  window.location.href = "home.html"; // Redirect to homepage
});

// Handle Login
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const user = JSON.parse(localStorage.getItem("user"));

  if (user && user.email === email) {
    alert("Welcome back, " + user.name + "!");
    window.location.href = "home.html";
  } else {
    alert("User not found! Please sign up.");
  }
});
function showLogin() {
  document.getElementById("signupForm").style.display = "none";
  document.getElementById("loginForm").style.display = "block";
}

// Handle Signup
document.getElementById("signupForm")?.addEventListener("submit", function(e) {
  e.preventDefault();

  const user = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    education: document.getElementById("education").value,
    interest: document.getElementById("interest").value,
    address: document.getElementById("address").value,
  };

  localStorage.setItem("user", JSON.stringify(user));
  alert("Signup Successful!");
  window.location.href = "home.html";
});

// Handle Login
document.getElementById("loginForm")?.addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const user = JSON.parse(localStorage.getItem("user"));

  if (user && user.email === email) {
    alert("Welcome back, " + user.name + "!");
    window.location.href = "home.html";
  } else {
    alert("User not found! Please sign up.");
  }
});

// Handle Quiz
document.getElementById("quizForm")?.addEventListener("submit", function(e) {
  e.preventDefault();

  const q1 = document.querySelector('input[name="q1"]:checked')?.value;
  const q2 = document.querySelector('input[name="q2"]:checked')?.value;
  const q3 = document.querySelector('input[name="q3"]:checked')?.value;

  let suggestion = "General Career";

  if (q1 === "tech") suggestion = "Technology";
  else if (q2 === "education") suggestion = "Education";
  else if (q3 === "govt") suggestion = "Government";

  localStorage.setItem("careerSuggestion", suggestion);
  window.location.href = "result.html";
});

