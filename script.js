const API_URL =
  "https://brandize.app.n8n.cloud/webhook/b50eccfd-0085-44fb-88c5-a8fffe167009";

const priceEl = document.getElementById("price");
const price2El = document.getElementById("price-2");
const nameEl = document.getElementById("product-name");
const addToCartBtn = document.getElementById("add-to-cart");
const addToCartBtn2 = document.getElementById("add-to-cart-2");
const toast = document.getElementById("toast");
const basketCountEl = document.getElementById("basket-count");

let currentPrice = null;
let basketCount = 0;

function formatPrice(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function formatName(rawName) {
  return rawName
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

async function loadProduct() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);

    const data = await response.json();
    const product = (data.prices || []).find(
      (item) => item.name === "nailcarepen",
    );

    if (!product) throw new Error("Nail Care Pen not found in response");

    currentPrice = product.price;
    const formatted = formatPrice(product.price);

    priceEl.textContent = formatted;
    price2El.textContent = formatted;
    nameEl.textContent = formatName(product.name);
  } catch (err) {
    priceEl.textContent = "Price unavailable";
    price2El.textContent = "Price unavailable";
    addToCartBtn.disabled = true;
    addToCartBtn2.disabled = true;
    console.error("Failed to load product data:", err);
  }
}

function showToast() {
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function addToCart() {
  if (currentPrice === null) return;
  basketCount += 1;
  basketCountEl.textContent = basketCount;
  showToast();
}

addToCartBtn.addEventListener("click", addToCart);
addToCartBtn2.addEventListener("click", addToCart);

loadProduct();
