
// عناصر الصفحة

const usernameSpan = document.getElementById("username");
const signBtn = document.getElementById("sign-btn");
const cartCount = document.getElementById("cart-count");
const addToCartButtons = document.querySelectorAll(".add-to-cart");
const logoutBtn = document.getElementById("logout-btn");
const cartBtn = document.getElementById("cart-btn");


// اسم المستخدم

let currentUser = sessionStorage.getItem("username");
if (!currentUser) {
  currentUser = "Guest";
  sessionStorage.setItem("username", currentUser);
}
usernameSpan.textContent = currentUser;

// تحديث عداد السلة

function updateCartCount() {
  let cart = JSON.parse(sessionStorage.getItem("cart")) || [];
  cartCount.textContent = cart.length;
}

// إضافة منتج للسلة

addToCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const productName = button.dataset.name;
    const productPrice = button.dataset.price;

    let cart = JSON.parse(sessionStorage.getItem("cart")) || [];
    cart.push({ name: productName, price: productPrice });
    sessionStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();
    alert(productName + " added to cart 💗");
  });
});


// زر Sign Up

signBtn.addEventListener("click", () => {
  window.location.href = "signup.html";
});


// زر Cart

cartBtn.addEventListener("click", () => {
  window.location.href = "cart.html";
});


// زر Logout

logoutBtn.addEventListener("click", () => {
  sessionStorage.clear();
  window.location.href = "home.html";
});


// عند فتح الصفحة

updateCartCount();


