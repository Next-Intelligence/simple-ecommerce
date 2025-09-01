import { FakeAPI } from "./FakeAPI.js";
import { ProductsCards } from "./ProductsCards.js";
import { Events } from "./events.js";
import { Product } from "./product.js";
import { Slider } from "./slider.js";
import {
  validateSignUp,
  validateSignIn,
  signUp,
  signIn,
} from "./firebaseAuth.js";

function updateCartBadge() {
  // جلب عدد المنتجات في الكارت
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let totalQty = cart.reduce((sum, item) => sum + (item.qty || 1), 0);

  // جلب عنصر الـ badge
  const badge = document.querySelector(".btn-cart .badge");
  if (badge) {
    badge.textContent = totalQty;
  }
}
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-add-to-cart");
  if (btn) {
    const productId = parseInt(btn.dataset.id); // تحويل لرقم
    console.log("Add to Cart clicked", productId);
    addToCart(productId);
    updateCartBadge();
  }
});

function addToCart(id) {
  // جلب كل المنتجات من localStorage
  let storedProducts = JSON.parse(localStorage.getItem("products")) || [];
  // البحث عن المنتج المطلوب
  let product = storedProducts.find((p) => p.id === id);
  if (!product) {
    console.error("Product not found in localStorage");
    return;
  }

  // جلب الكارت الحالي من localStorage
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let existing = cart.find((p) => p.id === id);

  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  // حفظ الكارت المحدث
  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartBadge();

  // تحديث محتوى المودال
  const modalBody = document.getElementById("modalBody");
  if (modalBody) {
    modalBody.innerHTML = `
    <div class="alert alert-success mb-0 fw-bold text-center" role="alert">
      ✅ ${product.title} has been added to your cart!
    </div>
  `;
  }

  // عرض رسالة المودال مع السماح بالسكروول على الخلفية
  const cartModalEl = document.getElementById("cartModal");
  if (cartModalEl) {
    const cartModal = new bootstrap.Modal(cartModalEl, {
      backdrop: false, // لن يمنع التفاعل مع الخلفية
      keyboard: true, // السماح بالإغلاق بالـ Esc
    });
    cartModal.show();
  }
}

var onlineProducts;
// مكانه: main.js → داخل window.onload
window.onload = async function () {
  var e = new Events();
  const mySlider = new Slider(".slider-container", true, 3000);
  var api = new FakeAPI();

  onlineProducts =
    (await api.getProducts("https://fakestoreapi.com/products")) || [];
  if (onlineProducts.length === 0) {
    console.log("لم يتم تحميل أي منتجات");
    return; // يمنع الخطأ لو المنتجات فاضية
  }

  let newCard = new ProductsCards();
  onlineProducts.forEach((element) => {
    let product = new Product(element);
    newCard.create(product);
    newCard.addCard();
  });
  setupModal();
  updateCartBadge();
};

export function returnProductsToBeFiltered() {
  return onlineProducts;
}

function setupModal() {
  const modal = document.getElementById("productModal");
  if (!modal) return; // لو مش موجود المودال

  const closeBtn = document.getElementById("closeModal");
  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalCategory = document.getElementById("modalCategory");
  const modalPrice = document.getElementById("modalPrice");
  const modalRate = document.getElementById("modalRate");
  const modalCount = document.getElementById("modalCount");
  const modalDesc = document.getElementById("modalDesc");

  closeBtn.addEventListener("click", () => (modal.style.display = "none"));
  window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  // كل زر View
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest(".btn-view");
    if (!btn) return;

    const productId = btn.dataset.id;
    const api = new FakeAPI();
    const product = await api.getProducts(
      `https://fakestoreapi.com/products/${productId}`
    );

    if (product) {
      modalImg.src = product.image;
      modalTitle.textContent = product.title;
      modalCategory.textContent = product.category;
      modalPrice.textContent = product.price;
      modalRate.textContent = product.rating?.rate ?? "N/A";
      modalCount.textContent = product.rating?.count ?? "0";
      modalDesc.textContent = product.description;

      modal.style.display = "flex"; // عرض المودال
    }
  });
}

// -------------------- Forms --------------------
const signInForm = document.querySelector(".sign-in-form");
const signUpForm = document.querySelector(".sign-up-form");

const signInBtn =
  signInForm.querySelector('input[type="submit"], input[type="button"]') ||
  signInForm.querySelector(".btn");
const signUpBtn =
  signUpForm.querySelector('input[type="submit"], input[type="button"]') ||
  signUpForm.querySelector(".btn");

// -------------------- Sign Up --------------------
signUpBtn.addEventListener("click", async () => {
  const name = signUpForm
    .querySelector('input[placeholder="Username"]')
    .value.trim();
  const email = signUpForm
    .querySelector('input[placeholder="Email"]')
    .value.trim();
  const password = signUpForm.querySelector(
    'input[placeholder="Password"]'
  ).value;
  const confirmPassword = signUpForm.querySelector(
    'input[placeholder="Confirm Password"]'
  ).value;

  if (!validateSignUp(name, email, password, confirmPassword, signUpForm))
    return;

  try {
    const user = await signUp(name, email, password);
    alert(`✅ Account created successfully: ${user.email}`);
    signUpForm.reset();
  } catch (error) {
    showError(
      signUpForm.querySelector('input[placeholder="Email"]'),
      error.message
    );
  }
});

// -------------------- Sign In --------------------
signInBtn.addEventListener("click", async () => {
  const email = signInForm
    .querySelector('input[placeholder="Username"]')
    .value.trim();
  const password = signInForm.querySelector(
    'input[placeholder="Password"]'
  ).value;

  if (!validateSignIn(email, password, signInForm)) return;

  try {
    const user = await signIn(email, password);
    alert(`✅ Logged in successfully: ${user.email}`);
    signInForm.reset();
  } catch (error) {
    const input = signInForm.querySelector('input[placeholder="Password"]');
    let msg = "Email or password is incorrect. Please try again";
    if (error.code === "auth/user-not-found")
      msg = "Email not found. Please sign up first";
    else if (error.code === "auth/wrong-password")
      msg = "Incorrect password. Please try again";
    showError(input, msg);
  }
});

// -------------------- Switch Panels --------------------
document.getElementById("sign-up-btn")?.addEventListener("click", () => {
  document.querySelector(".container")?.classList.add("sign-up-mode");
});
document.getElementById("sign-in-btn")?.addEventListener("click", () => {
  document.querySelector(".container")?.classList.remove("sign-up-mode");
});

// -------------------- Utility --------------------
function showError(input, message) {
  let span = input.parentElement.querySelector(".error-msg");
  if (!span) {
    span = document.createElement("span");
    span.classList.add("error-msg");
    input.parentElement.appendChild(span);
  }
  span.textContent = message;
}

const sign_in_btn = document.querySelector("#sign-in-btn");
const sign_up_btn = document.querySelector("#sign-up-btn");
const container = document.querySelector(".container");

sign_up_btn.addEventListener("click", () => {
  container.classList.add("sign-up-mode");
});

sign_in_btn.addEventListener("click", () => {
  container.classList.remove("sign-up-mode");
});
