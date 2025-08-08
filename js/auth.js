// auth.js

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");

  // Signup
  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const email = document.getElementById("signupEmail").value;
      const password = document.getElementById("signupPassword").value;
      const confirm = document.getElementById("signupConfirm").value;

      if (password !== confirm) {
        alert("Passwords do not match!");
        return;
      }

      localStorage.setItem("resumeUser", JSON.stringify({ email, password }));
      alert("Signup successful! Please login.");
      window.location.href = "login.html";
    });
  }

  // Login
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const email = document.getElementById("loginEmail").value;
      const password = document.getElementById("loginPassword").value;

      const stored = JSON.parse(localStorage.getItem("resumeUser"));

      if (!stored || stored.email !== email || stored.password !== password) {
        alert("Invalid credentials!");
        return;
      }

      alert("Login successful!");
      window.location.href = "builder.html";
    });
  }
});
