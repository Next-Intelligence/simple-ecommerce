// Import Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { firebaseConfig } from "../Js/firebase_config.js";
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const loginForm = document.getElementById("loginForm");
const loginMsg = document.getElementById("loginMsg");

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const emailInput = document.getElementById("email").value.trim();
  const passwordInput = document.getElementById("password").value.trim();

  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      emailInput,
      passwordInput
    );

    const user = userCredential.user;
    alert(`Welcome back, ${user.email}!`);

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userEmail", user.email);

    window.location.href = "../HTML/Dashboard.html";
  } catch (error) {
    console.error("Error logging in:", error.message);
    loginMsg.textContent = "Invalid email or password!";
    loginMsg.style.color = "red";
  }
});
