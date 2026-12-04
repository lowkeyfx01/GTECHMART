"use strict";

const products = [
  { id: "woven-tote", name: "The Everyday Tote", category: "Bags", price: 18500, image: "photo-1548036328-c9fa89d128fa", tone: "peach", badge: "Bestseller" },
  { id: "crossbody-bag", name: "Classic Crossbody Bag", category: "Bags", price: 24500, image: "photo-1584917865442-de89df76afd3", tone: "sand", badge: "Bestseller" },
  { id: "city-backpack", name: "The City Backpack", category: "Bags", price: 28000, image: "photo-1553062407-98eeb64c6a62", tone: "sage", badge: "" },
  { id: "structured-handbag", name: "The Structured Handbag", category: "Bags", price: 31500, image: "photo-1566150905458-1bf1fc113f0d", tone: "rose", badge: "New" },
  { id: "weekend-shoulder-bag", name: "Weekend Shoulder Bag", category: "Bags", price: 22000, image: "photo-1590874103328-eac38a683ce7", tone: "lilac", badge: "" },
  { id: "mini-top-handle", name: "Mini Top-Handle Bag", category: "Bags", price: 26500, image: "photo-1564422170194-896b89110ef8", tone: "butter", badge: "New" },
  { id: "day-out-purse", name: "The Zip-Top Bag", category: "Bags", price: 19500, image: "photo-1547949003-9792a18a2601", tone: "mint", badge: "" },
  { id: "everyday-sneakers", name: "Everyday Sneakers", category: "Shoes", price: 38000, image: "photo-1542291026-7eec264c27ff", tone: "sky", badge: "Popular" },
  { id: "classic-heels", name: "The Classic Heel", category: "Shoes", price: 34000, image: "photo-1543163521-1bf539c55dd2", tone: "rose", badge: "" },
  { id: "weekend-trainers", name: "Weekend Trainers", category: "Shoes", price: 42000, image: "photo-1600185365483-26d7a4cc7519", tone: "lilac", badge: "" },
  { id: "everyday-loafers", name: "Everyday Loafers", category: "Shoes", price: 36500, image: "photo-1519741497674-611481863552", tone: "sand", badge: "" },
  { id: "city-flats", name: "City Flats", category: "Shoes", price: 29000, image: "photo-1565026057447-bc90a3dceb87", tone: "butter", badge: "New" },
  { id: "street-style-sneakers", name: "Street Style Sneakers", category: "Shoes", price: 44500, image: "photo-1460353581641-37baddab0fa2", tone: "sky", badge: "Popular" },
  { id: "classic-court-shoes", name: "Classic Court Shoes", category: "Shoes", price: 39500, image: "photo-1552346154-21d32810aba3", tone: "rose", badge: "" },
  { id: "classic-watch", name: "Classic Wristwatch", category: "Wristwatches", price: 52000, image: "photo-1523275335684-37898b6baf30", tone: "butter", badge: "Bestseller" },
  { id: "everyday-watch", name: "Everyday Wristwatch", category: "Wristwatches", price: 46500, image: "photo-1524592094714-0f0654e20314", tone: "mint", badge: "" },
  { id: "minimal-watch", name: "Minimalist Wristwatch", category: "Wristwatches", price: 58000, image: "photo-1524805444758-089113d48a6d", tone: "sand", badge: "New" },
  { id: "modern-watch", name: "Modern Wristwatch", category: "Wristwatches", price: 63500, image: "photo-1508685096489-7aacd43bd3b1", tone: "lilac", badge: "" },
  { id: "silver-face-watch", name: "Silver Face Wristwatch", category: "Wristwatches", price: 55000, image: "photo-1523170335258-f5ed11844a49", tone: "sky", badge: "" },
  { id: "heritage-watch", name: "Heritage Wristwatch", category: "Wristwatches", price: 72000, image: "photo-1434056886845-dac89ffe9b56", tone: "peach", badge: "New" },
  { id: "linen-shirt", name: "Sunday Linen Shirt", category: "Clothing", price: 32000, image: "photo-1521572163474-6864f9cf17ab", tone: "sky", badge: "" },
  { id: "everyday-jacket", name: "The Everyday Jacket", category: "Clothing", price: 48000, image: "photo-1591047139829-d91aecb6caea", tone: "sage", badge: "New" },
  { id: "weekend-shirt", name: "Weekend Button-Down", category: "Clothing", price: 27500, image: "photo-1598033129183-c4f50c736f10", tone: "peach", badge: "" },
  { id: "weekend-outfit", name: "Weekend Outfit", category: "Clothing", price: 39500, image: "photo-1483985988355-763728e1935b", tone: "rose", badge: "Popular" },
  { id: "everyday-tee", name: "The Everyday Tee", category: "Clothing", price: 18000, image: "photo-1489987707025-afc232f7ea0f", tone: "mint", badge: "" },
  { id: "wireless-headphones", name: "On-the-Go Headphones", category: "Electronics", price: 42000, image: "photo-1505740420928-5e560c06d30e", tone: "lilac", badge: "A good pick" },
  { id: "everyday-laptop", name: "Everyday Laptop", category: "Electronics", price: 485000, image: "photo-1517336714731-489689fd1ca8", tone: "sky", badge: "" },
  { id: "smartphone", name: "Smartphone", category: "Electronics", price: 265000, image: "photo-1511707171634-5f897ff02aa9", tone: "mint", badge: "Popular" },
  { id: "smartphone-plus", name: "Smartphone Plus", category: "Electronics", price: 345000, image: "photo-1598327105666-5b89351aff97", tone: "peach", badge: "New" },
  { id: "studio-headphones", name: "Studio Headphones", category: "Electronics", price: 56500, image: "photo-1583394838336-acd977736f90", tone: "sand", badge: "" },
  { id: "ceramic-mug", name: "Slow Morning Mug", category: "Home", price: 9500, image: "photo-1514228742587-6b1558fcca3d", tone: "sage", badge: "Made with care" },
  { id: "table-lamp", name: "The Table Lamp", category: "Home", price: 24500, image: "photo-1490312278390-ab64016e0aa9", tone: "butter", badge: "" },
  { id: "living-room-throw", name: "Living Room Throw", category: "Home", price: 19500, image: "photo-1505693416388-ac5ce068fe85", tone: "rose", badge: "New" },
  { id: "cosy-living-room", name: "Cosy Living Room Set", category: "Home", price: 42000, image: "photo-1616486338812-3dadae4b4ace", tone: "sage", badge: "Popular" },
  { id: "modern-home-edit", name: "Modern Home Edit", category: "Home", price: 33500, image: "photo-1618221195710-dd6b41faaea6", tone: "lilac", badge: "" },
  { id: "glow-serum", name: "A Little Glow Serum", category: "Beauty", price: 14500, image: "photo-1608248543803-ba4f8c70ae0b", tone: "butter", badge: "Just lovely" },
  { id: "beauty-edit", name: "The Beauty Edit", category: "Beauty", price: 18500, image: "photo-1596462502278-27bfdc403348", tone: "peach", badge: "Popular" },
  { id: "daily-moisturiser", name: "Daily Moisturiser", category: "Beauty", price: 12500, image: "photo-1571781926291-c477ebfd024b", tone: "mint", badge: "" },
  { id: "daily-skincare-set", name: "Daily Skincare Set", category: "Beauty", price: 22000, image: "photo-1598440947619-2c35fc9aa908", tone: "rose", badge: "New" },
  { id: "beauty-essentials", name: "Beauty Essentials Kit", category: "Beauty", price: 16500, image: "photo-1601049541289-9b1b7bbbfe19", tone: "sky", badge: "" }
];

const currencies = {
  NGN: { symbol: "₦", rate: 1, decimals: 0 },
  USD: { symbol: "$", rate: 1 / 1500, decimals: 2 },
  GBP: { symbol: "£", rate: 1 / 1950, decimals: 2 }
};
const storageKeys = {
  cart: "market-day-cart",
  currency: "market-day-currency",
  favorites: "gtechmart-favorites",
  demoOrders: "gtechmart-demo-orders",
  reviews: "gtechmart-demo-reviews",
  accounts: "market-day-accounts",
  user: "market-day-user"
};
const deliveryFees = { standard: 3500, express: 7000 };
const freeDeliveryThreshold = 50000;
const demoCard = { number: "4242424242424242", expiry: "12/34", cvc: "123" };
const categories = ["Bags", "Shoes", "Wristwatches", "Clothing", "Electronics", "Home", "Beauty"];

const elements = {
  categories: document.querySelector("#category-list"),
  products: document.querySelector("#product-grid"),
  results: document.querySelector("#results-message"),
  empty: document.querySelector("#empty-state"),
  catalogTools: document.querySelector("#catalog-tools"),
  search: document.querySelector("#search-input"),
  sort: document.querySelector("#sort-select"),
  wishlistFilter: document.querySelector("#wishlist-filter"),
  savedCount: document.querySelector("#saved-count"),
  currency: document.querySelector("#currency-select"),
  cartButton: document.querySelector("#cart-button"),
  cartCount: document.querySelector("#cart-count"),
  cartDrawer: document.querySelector("#cart-drawer"),
  cartItems: document.querySelector("#cart-items"),
  cartEmpty: document.querySelector("#cart-empty"),
  cartFooter: document.querySelector("#cart-footer"),
  cartSubtotal: document.querySelector("#cart-subtotal"),
  drawerCount: document.querySelector("#drawer-item-count"),
  checkoutModal: document.querySelector("#checkout-modal"),
  checkoutContent: document.querySelector("#checkout-content"),
  checkoutForm: document.querySelector("#checkout-form"),
  checkoutMessage: document.querySelector("#checkout-message"),
  checkoutSummaryItems: document.querySelector("#checkout-summary-items"),
  checkoutSubtotal: document.querySelector("#checkout-subtotal"),
  checkoutDelivery: document.querySelector("#checkout-delivery"),
  checkoutTotal: document.querySelector("#checkout-total"),
  standardDeliveryPrice: document.querySelector("#standard-delivery-price"),
  expressDeliveryPrice: document.querySelector("#express-delivery-price"),
  demoCardFields: document.querySelector("#demo-card-fields"),
  demoCardNumber: document.querySelector("#demo-card-number"),
  demoCardExpiry: document.querySelector("#demo-card-expiry"),
  demoCardCvc: document.querySelector("#demo-card-cvc"),
  fillDemoCard: document.querySelector("#fill-demo-card"),
  simulateDecline: document.querySelector("#simulate-decline"),
  checkoutSuccess: document.querySelector("#checkout-success"),
  checkoutSuccessCopy: document.querySelector("#checkout-success-copy"),
  checkoutOrderReference: document.querySelector("#checkout-order-reference"),
  overlay: document.querySelector("#overlay"),
  accountButton: document.querySelector("#account-button"),
  accountLabel: document.querySelector("#account-label"),
  productModal: document.querySelector("#product-modal"),
  detailImage: document.querySelector("#detail-image"),
  detailBadge: document.querySelector("#detail-badge"),
  detailCategory: document.querySelector("#detail-category"),
  detailTitle: document.querySelector("#detail-title"),
  detailPrice: document.querySelector("#detail-price"),
  detailDescription: document.querySelector("#detail-description"),
  detailStock: document.querySelector("#detail-stock"),
  detailOptions: document.querySelector("#detail-options"),
  detailQuantity: document.querySelector("#detail-quantity"),
  detailQuantityMinus: document.querySelector("#detail-quantity-minus"),
  detailQuantityPlus: document.querySelector("#detail-quantity-plus"),
  detailSelectionMessage: document.querySelector("#detail-selection-message"),
  detailAddButton: document.querySelector("#detail-add-button"),
  detailSaveButton: document.querySelector("#detail-save-button"),
  reviewForm: document.querySelector("#review-form"),
  reviewRating: document.querySelector("#review-rating"),
  reviewComment: document.querySelector("#review-comment"),
  reviewMessage: document.querySelector("#review-message"),
  reviewList: document.querySelector("#review-list"),
  reviewCount: document.querySelector("#detail-review-count"),
  writeReviewToggle: document.querySelector("#write-review-toggle"),
  accountModal: document.querySelector("#account-modal"),
  accountTitle: document.querySelector("#account-modal-title"),
  accountDescription: document.querySelector("#account-modal .modal-description"),
  accountDashboard: document.querySelector("#account-dashboard"),
  accountOrders: document.querySelector("#account-orders"),
  accountOrderCount: document.querySelector("#account-order-count"),
  profileName: document.querySelector("#profile-name"),
  profileEmail: document.querySelector("#profile-email"),
  profileAvatar: document.querySelector("#profile-avatar"),
  accountSignout: document.querySelector("#account-signout"),
  authTabs: document.querySelector(".auth-tabs"),
  authForm: document.querySelector("#auth-form"),
  authNameField: document.querySelector("#auth-name-field"),
  authName: document.querySelector("#auth-name"),
  authEmail: document.querySelector("#auth-email"),
  authPassword: document.querySelector("#auth-password"),
  authMessage: document.querySelector("#auth-message"),
  authSubmit: document.querySelector("#auth-submit"),
  toast: document.querySelector("#toast")
};

let activeCategory = null;
let showingFavorites = false;
let activeProduct = null;
let selectedProductOption = "";
let detailQuantity = 1;
let activeAuthMode = "login";
let selectedCurrency = currencies[localStorage.getItem(storageKeys.currency)] ? localStorage.getItem(storageKeys.currency) : "NGN";
let cart = readJson(storageKeys.cart, {});
const savedFavorites = readJson(storageKeys.favorites, []);
let favorites = Array.isArray(savedFavorites) ? savedFavorites.filter((id) => products.some((product) => product.id === id)) : [];
let activeToast;
let overlayHideTimer;

function readJson(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value && typeof value === "object" ? value : fallback;
  } catch {
    return fallback;
  }
}

function formatPrice(nairaAmount) {
  const currency = currencies[selectedCurrency];
  return `${currency.symbol}${(nairaAmount * currency.rate).toLocaleString("en", {
    minimumFractionDigits: currency.decimals,
    maximumFractionDigits: currency.decimals
  })}`;
}

function saveCart() {
  localStorage.setItem(storageKeys.cart, JSON.stringify(cart));
  renderCart();
}

function renderCategories() {
  elements.categories.innerHTML = categories.map((category) => {
    const isActive = category === activeCategory;
    return `<button class="category-button${isActive ? " active" : ""}" type="button" data-category="${category}" aria-pressed="${isActive}">${category}</button>`;
  }).join("");
}

function getVisibleProducts() {
  const searchTerm = elements.search.value.trim().toLowerCase();
  const visibleProducts = products.filter((product) => {
    const matchesCategory = !activeCategory || product.category === activeCategory;
    const matchesSearch = !searchTerm || `${product.name} ${product.category} ${product.badge}`.toLowerCase().includes(searchTerm);
    const matchesFavorites = !showingFavorites || favorites.includes(product.id);
    return matchesCategory && matchesSearch && matchesFavorites;
  });

  if (elements.sort.value === "price-low") visibleProducts.sort((first, second) => first.price - second.price);
  if (elements.sort.value === "price-high") visibleProducts.sort((first, second) => second.price - first.price);
  if (elements.sort.value === "name") visibleProducts.sort((first, second) => first.name.localeCompare(second.name));
  return visibleProducts;
}

function renderProducts() {
  const searchTerm = elements.search.value.trim();
  const visibleProducts = getVisibleProducts();
  const hasSelection = Boolean(activeCategory || searchTerm || showingFavorites);
  elements.catalogTools.hidden = !hasSelection;
  elements.wishlistFilter.classList.toggle("active", showingFavorites);
  elements.wishlistFilter.setAttribute("aria-pressed", String(showingFavorites));
  elements.savedCount.textContent = favorites.length;
  elements.results.classList.toggle("category-prompt", !hasSelection);
  elements.results.textContent = hasSelection
    ? `${visibleProducts.length} ${visibleProducts.length === 1 ? "good find" : "good finds"}`
    : "What are you shopping today? Find out in the categories.";
  elements.empty.hidden = !hasSelection || visibleProducts.length > 0;
  elements.products.hidden = !hasSelection || visibleProducts.length === 0;
  if (showingFavorites && visibleProducts.length === 0) {
    elements.empty.querySelector("h3").textContent = favorites.length ? "No saved finds in this selection" : "Your saved finds will live here";
    elements.empty.querySelector("p").textContent = favorites.length
      ? "Try another category or clear the filters."
      : "Tap the heart on any product to keep it close.";
  } else {
    elements.empty.querySelector("h3").textContent = "No little treasures found";
    elements.empty.querySelector("p").textContent = "Try a different search or category.";
  }
  elements.products.innerHTML = visibleProducts.map((product) => `
    <article class="product-card">
      <div class="product-art ${product.tone}">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
        <button class="product-image-button" type="button" data-details="${product.id}" aria-label="View ${product.name} details">
          <img class="product-image" src="https://images.unsplash.com/${product.image}?auto=format&amp;fit=crop&amp;w=700&amp;q=80" alt="${product.name}" loading="lazy" />
        </button>
        <button class="favorite-button${favorites.includes(product.id) ? " saved" : ""}" type="button" data-favorite="${product.id}" aria-label="${favorites.includes(product.id) ? "Remove" : "Save"} ${product.name} ${favorites.includes(product.id) ? "from" : "to"} saved finds" aria-pressed="${favorites.includes(product.id)}">♥</button>
        <button class="add-button" type="button" data-add="${product.id}" aria-label="${getProductOptions(product) ? `Choose options for ${product.name}` : `Add ${product.name} to bag`}">${getProductOptions(product) ? "↗" : "+"}</button>
      </div>
      <div class="product-info">
        <div><h3 class="product-name"><button class="product-name-button" type="button" data-details="${product.id}">${product.name}</button></h3><p class="product-category">${product.category}</p><p class="product-stock">Demo stock: ${getSampleStock(product)}</p>${getReviews(product.id).length ? `<p class="product-rating">★ ${getAverageRating(product.id).toFixed(1)} · ${getReviews(product.id).length} ${getReviews(product.id).length === 1 ? "review" : "reviews"}</p>` : ""}</div>
        <p class="product-price">${formatPrice(product.price)}</p>
      </div>
    </article>
  `).join("");
}

function getSampleStock(product) {
  const index = products.findIndex((item) => item.id === product.id);
  return 3 + ((index * 7 + 5) % 16);
}

function getReviews(productId) {
  const savedReviews = readJson(storageKeys.reviews, []);
  return Array.isArray(savedReviews)
    ? savedReviews.filter((review) => review && review.productId === productId && Number.isInteger(review.rating) && review.rating >= 1 && review.rating <= 5 && typeof review.comment === "string")
    : [];
}

function getAverageRating(productId) {
  const reviews = getReviews(productId);
  return reviews.reduce((total, review) => total + review.rating, 0) / reviews.length;
}

function renderProductReviews(productId) {
  const reviews = getReviews(productId);
  elements.reviewCount.textContent = `(${reviews.length})`;
  elements.reviewList.replaceChildren();
  if (!reviews.length) {
    const empty = document.createElement("p");
    empty.className = "review-empty";
    empty.textContent = "No reviews yet. Be the first to share a note.";
    elements.reviewList.append(empty);
    return;
  }
  reviews.slice().reverse().forEach((review) => {
    const article = document.createElement("article");
    article.className = "review-card";
    const heading = document.createElement("div");
    heading.className = "review-card-heading";
    const name = document.createElement("strong");
    name.textContent = review.name || "GtechMart shopper";
    const stars = document.createElement("span");
    stars.className = "review-stars";
    stars.setAttribute("aria-label", `${review.rating} out of 5 stars`);
    stars.textContent = `${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}`;
    const comment = document.createElement("p");
    comment.textContent = review.comment;
    heading.append(name, stars);
    article.append(heading, comment);
    elements.reviewList.append(article);
  });
}

function getProductOptions(product) {
  if (product.category === "Shoes") {
    return { label: "Choose shoe size", type: "select", values: ["EU 38", "EU 39", "EU 40", "EU 41", "EU 42", "EU 43", "EU 44"] };
  }
  if (product.category === "Clothing") {
    return { label: "Choose size", type: "select", values: ["XS", "S", "M", "L", "XL"] };
  }
  if (product.category === "Wristwatches") {
    return { label: "Choose a watch colour", type: "swatches", values: ["Silver", "Gold", "Black", "Rose gold"] };
  }
  if (product.category === "Bags") {
    return { label: "Choose a colour", type: "swatches", values: ["Black", "Tan", "Cream"] };
  }
  return null;
}

function getProductDescription(product) {
  const descriptions = {
    Bags: "An easy-to-style everyday bag with room for the things you like to keep close. See the photos and choose a colour that suits you.",
    Shoes: "A versatile pair for days on the move. Choose your size before adding it to your bag.",
    Wristwatches: "A considered finishing touch for everyday plans and special occasions. Choose your preferred colour to make it yours.",
    Clothing: "An easy wardrobe staple for mixing, matching, and making your own. Choose a size to get started.",
    Electronics: "A practical pick for work, home, and life on the go. Add it to your bag when you are ready.",
    Home: "A thoughtful addition to your space, selected to bring a little more comfort to everyday living.",
    Beauty: "An easy addition to your everyday routine. Add it to your bag to keep this find close."
  };
  return descriptions[product.category] || "A lovely find, ready to make your everyday a little better.";
}

function openProductDetails(product) {
  activeProduct = product;
  selectedProductOption = "";
  detailQuantity = 1;
  elements.detailImage.src = `https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=1100&q=85`;
  elements.detailImage.alt = product.name;
  elements.detailBadge.hidden = !product.badge;
  elements.detailBadge.textContent = product.badge;
  elements.detailCategory.textContent = product.category;
  elements.detailTitle.textContent = product.name;
  elements.detailPrice.textContent = formatPrice(product.price);
  elements.detailDescription.textContent = getProductDescription(product);
  elements.detailStock.textContent = `Demo stock: ${getSampleStock(product)} available · sample inventory`;
  elements.reviewForm.hidden = true;
  elements.reviewForm.reset();
  elements.reviewMessage.textContent = "";
  renderProductReviews(product.id);
  elements.detailQuantity.textContent = detailQuantity;
  elements.detailSelectionMessage.textContent = "";
  elements.detailAddButton.disabled = false;
  elements.detailSaveButton.classList.toggle("saved", favorites.includes(product.id));
  elements.detailSaveButton.setAttribute("aria-pressed", String(favorites.includes(product.id)));
  elements.detailSaveButton.textContent = favorites.includes(product.id) ? "♥ Saved" : "♡ Save";

  const optionConfig = getProductOptions(product);
  elements.detailOptions.replaceChildren();
  if (optionConfig) {
    const label = document.createElement("span");
    label.className = "detail-option-label";
    label.textContent = optionConfig.label;
    elements.detailOptions.append(label);

    if (optionConfig.type === "select") {
      const select = document.createElement("select");
      select.className = "detail-size-select";
      select.setAttribute("aria-label", optionConfig.label);
      select.innerHTML = `<option value="">${optionConfig.label}</option>${optionConfig.values.map((value) => `<option value="${value}">${value}</option>`).join("")}`;
      select.addEventListener("change", () => {
        selectedProductOption = select.value;
        elements.detailSelectionMessage.textContent = "";
      });
      elements.detailOptions.append(select);
    } else {
      const swatches = document.createElement("div");
      swatches.className = "detail-swatches";
      optionConfig.values.forEach((value) => {
        const button = document.createElement("button");
        button.className = "detail-swatch";
        button.type = "button";
        button.dataset.detailOption = value;
        button.setAttribute("aria-pressed", "false");
        button.textContent = value;
        swatches.append(button);
      });
      elements.detailOptions.append(swatches);
    }
  }

  elements.cartDrawer.classList.remove("open");
  elements.cartDrawer.setAttribute("aria-hidden", "true");
  elements.checkoutModal.classList.remove("open");
  elements.checkoutModal.setAttribute("aria-hidden", "true");
  elements.accountModal.classList.remove("open");
  elements.accountModal.setAttribute("aria-hidden", "true");
  showOverlay();
  elements.productModal.classList.add("open");
  elements.productModal.setAttribute("aria-hidden", "false");
  elements.productModal.querySelector("[data-close-modal]").focus();
}

function addProductToCart(product, option = "", quantity = 1) {
  const cartKey = option ? `${product.id}::${encodeURIComponent(option)}` : product.id;
  cart[cartKey] = (cart[cartKey] || 0) + quantity;
  saveCart();
  showToast(`${product.name}${option ? ` (${option})` : ""} added to your bag`);
}

function toggleFavorite(product) {
  if (favorites.includes(product.id)) {
    favorites = favorites.filter((favoriteId) => favoriteId !== product.id);
  } else {
    favorites.push(product.id);
  }
  localStorage.setItem(storageKeys.favorites, JSON.stringify(favorites));
  renderProducts();
  const isSaved = favorites.includes(product.id);
  elements.detailSaveButton.classList.toggle("saved", isSaved);
  elements.detailSaveButton.setAttribute("aria-pressed", String(isSaved));
  elements.detailSaveButton.textContent = isSaved ? "♥ Saved" : "♡ Save";
  showToast(isSaved ? `${product.name} saved to your finds` : `${product.name} removed from saved finds`);
}

function renderCart() {
  const entries = Object.entries(cart).filter(([cartKey, quantity]) =>
    products.some((product) => product.id === cartKey.split("::")[0]) && Number.isInteger(quantity) && quantity > 0
  );
  cart = Object.fromEntries(entries);
  const itemCount = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
  const subtotal = getCartSubtotal(entries);
  elements.cartCount.textContent = itemCount;
  elements.cartCount.setAttribute("aria-label", `${itemCount} items`);
  elements.cartButton.setAttribute("aria-label", `Open my bag, ${itemCount} ${itemCount === 1 ? "item" : "items"}`);
  elements.drawerCount.textContent = `(${itemCount})`;
  elements.cartSubtotal.textContent = formatPrice(subtotal);
  elements.cartItems.innerHTML = entries.map(([cartKey, quantity]) => {
    const [id, encodedOption] = cartKey.split("::");
    const option = encodedOption ? decodeURIComponent(encodedOption) : "";
    const product = products.find((item) => item.id === id);
    return `<article class="cart-item">
      <div class="cart-thumb ${product.tone}"><img src="https://images.unsplash.com/${product.image}?auto=format&amp;fit=crop&amp;w=160&amp;q=75" alt="" loading="lazy" /></div>
      <div>
        <h3 class="cart-item-name">${product.name}</h3>
        ${option ? `<p class="cart-item-option">${option}</p>` : ""}
        <p class="cart-item-price">${formatPrice(product.price)}</p>
        <div class="quantity-control" aria-label="Quantity for ${product.name}">
          <button type="button" data-quantity="${cartKey}" data-change="-1" aria-label="Remove one ${product.name}">−</button>
          <span>${quantity}</span>
          <button type="button" data-quantity="${cartKey}" data-change="1" aria-label="Add one ${product.name}">+</button>
        </div>
      </div>
      <button class="remove-item" type="button" data-remove="${cartKey}" aria-label="Remove ${product.name} from bag">×</button>
    </article>`;
  }).join("");
  const isEmpty = entries.length === 0;
  elements.cartEmpty.classList.toggle("visible", isEmpty);
  elements.cartFooter.hidden = isEmpty;
}

function getCartEntries() {
  return Object.entries(cart).filter(([cartKey, quantity]) =>
    products.some((product) => product.id === cartKey.split("::")[0]) && Number.isInteger(quantity) && quantity > 0
  );
}

function getCartSubtotal(entries = getCartEntries()) {
  return entries.reduce((sum, [cartKey, quantity]) =>
    sum + products.find((product) => product.id === cartKey.split("::")[0]).price * quantity, 0
  );
}

function getSelectedDelivery() {
  return elements.checkoutForm.querySelector('input[name="delivery"]:checked').value;
}

function getDeliveryFee(delivery, subtotal) {
  return delivery === "standard" && subtotal >= freeDeliveryThreshold ? 0 : deliveryFees[delivery];
}

function renderCheckoutSummary() {
  const entries = getCartEntries();
  const subtotal = getCartSubtotal(entries);
  const delivery = getSelectedDelivery();
  const fee = getDeliveryFee(delivery, subtotal);

  elements.checkoutSummaryItems.innerHTML = entries.map(([cartKey, quantity]) => {
    const [id, encodedOption] = cartKey.split("::");
    const option = encodedOption ? decodeURIComponent(encodedOption) : "";
    const product = products.find((item) => item.id === id);
    return `<article class="checkout-summary-item">
      <img src="https://images.unsplash.com/${product.image}?auto=format&amp;fit=crop&amp;w=120&amp;q=70" alt="" />
      <div><strong>${product.name}</strong>${option ? `<span>${option}</span>` : ""}<small>Qty ${quantity}</small></div>
      <strong>${formatPrice(product.price * quantity)}</strong>
    </article>`;
  }).join("");

  elements.standardDeliveryPrice.textContent = formatPrice(getDeliveryFee("standard", subtotal));
  elements.expressDeliveryPrice.textContent = formatPrice(deliveryFees.express);
  elements.checkoutSubtotal.textContent = formatPrice(subtotal);
  elements.checkoutDelivery.textContent = formatPrice(fee);
  elements.checkoutTotal.textContent = formatPrice(subtotal + fee);
}

function updatePaymentFields() {
  const isCardPayment = elements.checkoutForm.querySelector('input[name="payment"]:checked').value === "demo-card";
  elements.demoCardFields.hidden = !isCardPayment;
  [elements.demoCardNumber, elements.demoCardExpiry, elements.demoCardCvc].forEach((input) => {
    input.required = isCardPayment;
    input.disabled = !isCardPayment;
  });
  elements.simulateDecline.disabled = !isCardPayment;
  if (!isCardPayment) {
    elements.simulateDecline.checked = false;
    clearDemoCardFields();
  }
}

function clearDemoCardFields() {
  elements.demoCardNumber.value = "";
  elements.demoCardExpiry.value = "";
  elements.demoCardCvc.value = "";
}

function formatDemoCardNumber(value) {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
}

function formatDemoCardExpiry(value) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
}

function openCheckout() {
  const entries = getCartEntries();
  if (!entries.length) {
    showToast("Add something to your bag before checkout.");
    return;
  }

  const user = readJson(storageKeys.user, null);
  elements.checkoutForm.reset();
  elements.checkoutMessage.textContent = "";
  elements.checkoutMessage.classList.remove("success");
  elements.checkoutForm.querySelector('input[name="delivery"][value="standard"]').checked = true;
  elements.checkoutForm.querySelector('input[name="payment"][value="demo-card"]').checked = true;
  updatePaymentFields();
  elements.checkoutContent.hidden = false;
  elements.checkoutSuccess.hidden = true;
  elements.simulateDecline.checked = false;
  if (user && typeof user.name === "string") elements.checkoutForm.elements.name.value = user.name;
  if (user && typeof user.email === "string") elements.checkoutForm.elements.email.value = user.email;
  renderCheckoutSummary();

  elements.cartDrawer.classList.remove("open");
  elements.cartDrawer.setAttribute("aria-hidden", "true");
  elements.productModal.classList.remove("open");
  elements.productModal.setAttribute("aria-hidden", "true");
  elements.accountModal.classList.remove("open");
  elements.accountModal.setAttribute("aria-hidden", "true");
  showOverlay();
  elements.checkoutModal.classList.add("open");
  elements.checkoutModal.setAttribute("aria-hidden", "false");
  elements.checkoutModal.querySelector("[data-close-modal]").focus();
}

function createDemoOrder(event) {
  event.preventDefault();
  const entries = getCartEntries();
  if (!entries.length) {
    elements.checkoutMessage.textContent = "Your bag is empty. Add an item before placing an order.";
    return;
  }

  const paymentMethod = elements.checkoutForm.querySelector('input[name="payment"]:checked').value;
  elements.checkoutMessage.textContent = "";
  if (paymentMethod === "demo-card") {
    const enteredNumber = elements.demoCardNumber.value.replace(/\s/g, "");
    const enteredExpiry = elements.demoCardExpiry.value.trim();
    const enteredCvc = elements.demoCardCvc.value.trim();
    if (enteredNumber !== demoCard.number || enteredExpiry !== demoCard.expiry || enteredCvc !== demoCard.cvc) {
      elements.checkoutMessage.textContent = "This demo accepts only the fixed test card shown above. Real card details are not accepted.";
      return;
    }
  }
  if (paymentMethod === "demo-card" && elements.simulateDecline.checked) {
    elements.checkoutMessage.textContent = "Demo payment declined. No money was charged; your bag is unchanged. Uncheck the decline option to retry.";
    return;
  }

  const subtotal = getCartSubtotal(entries);
  const delivery = getSelectedDelivery();
  const deliveryFee = getDeliveryFee(delivery, subtotal);
  const reference = `GTM-${Date.now().toString(36).toUpperCase()}`;
  const signedInUser = readJson(storageKeys.user, null);
  const order = {
    reference,
    createdAt: new Date().toISOString(),
    customerName: elements.checkoutForm.elements.name.value.trim(),
    customerEmail: signedInUser && typeof signedInUser.email === "string"
      ? signedInUser.email.toLowerCase()
      : elements.checkoutForm.elements.email.value.trim().toLowerCase(),
    items: entries.map(([cartKey, quantity]) => {
      const [id, encodedOption] = cartKey.split("::");
      const product = products.find((item) => item.id === id);
      return {
        productId: id,
        name: product.name,
        option: encodedOption ? decodeURIComponent(encodedOption) : "",
        quantity,
        unitPriceNaira: product.price
      };
    }),
    currency: selectedCurrency,
    subtotalNaira: subtotal,
    deliveryMethod: delivery,
    deliveryFeeNaira: deliveryFee,
    totalNaira: subtotal + deliveryFee,
    paymentMethod,
    paymentStatus: paymentMethod === "demo-card" ? "simulated-paid" : "pay-on-delivery-demo",
    status: "demo-confirmed"
  };

  try {
    const orders = readJson(storageKeys.demoOrders, []);
    const savedOrders = Array.isArray(orders) ? orders : [];
    localStorage.setItem(storageKeys.demoOrders, JSON.stringify([...savedOrders, order]));
    localStorage.setItem(storageKeys.cart, "{}");
  } catch (error) {
    elements.checkoutMessage.textContent = error instanceof Error
      ? `We couldn't save this demo order: ${error.message}`
      : "We couldn't save this demo order. Your bag is unchanged.";
    return;
  }

  cart = {};
  renderCart();
  const customerName = elements.checkoutForm.elements.name.value.trim();
  elements.checkoutSuccessCopy.textContent = `Thanks${customerName ? `, ${customerName}` : ""}. Your demo order is confirmed.`;
  elements.checkoutOrderReference.textContent = reference;
  elements.demoCardNumber.value = "";
  elements.demoCardExpiry.value = "";
  elements.demoCardCvc.value = "";
  elements.checkoutContent.hidden = true;
  elements.checkoutSuccess.hidden = false;
  elements.checkoutSuccess.querySelector("#finish-checkout").focus();
}

function setCurrency(currency) {
  if (!currencies[currency]) return;
  selectedCurrency = currency;
  localStorage.setItem(storageKeys.currency, currency);
  elements.currency.value = currency;
  renderProducts();
  renderCart();
  if (activeProduct) elements.detailPrice.textContent = formatPrice(activeProduct.price);
  if (elements.checkoutModal.classList.contains("open") && !elements.checkoutContent.hidden) renderCheckoutSummary();
}

function showToast(message) {
  window.clearTimeout(activeToast);
  elements.toast.textContent = message;
  elements.toast.classList.add("visible");
  activeToast = window.setTimeout(() => elements.toast.classList.remove("visible"), 2300);
}

function showOverlay() {
  window.clearTimeout(overlayHideTimer);
  elements.overlay.hidden = false;
  requestAnimationFrame(() => elements.overlay.classList.add("visible"));
  document.body.classList.add("modal-open");
}

function hidePanels() {
  if (document.body.classList.contains("auth-required") && !readJson(storageKeys.user, null)) return;
  clearDemoCardFields();
  activeProduct = null;
  elements.cartDrawer.classList.remove("open");
  elements.cartDrawer.setAttribute("aria-hidden", "true");
  elements.checkoutModal.classList.remove("open");
  elements.checkoutModal.setAttribute("aria-hidden", "true");
  elements.productModal.classList.remove("open");
  elements.productModal.setAttribute("aria-hidden", "true");
  elements.accountModal.classList.remove("open");
  elements.accountModal.setAttribute("aria-hidden", "true");
  elements.overlay.classList.remove("visible");
  document.body.classList.remove("modal-open");
  overlayHideTimer = window.setTimeout(() => {
    const hasOpenPanel = elements.cartDrawer.classList.contains("open")
      || elements.checkoutModal.classList.contains("open")
      || elements.productModal.classList.contains("open")
      || elements.accountModal.classList.contains("open");
    if (!hasOpenPanel) elements.overlay.hidden = true;
  }, 250);
}

function openCart() {
  activeProduct = null;
  elements.checkoutModal.classList.remove("open");
  elements.checkoutModal.setAttribute("aria-hidden", "true");
  elements.productModal.classList.remove("open");
  elements.productModal.setAttribute("aria-hidden", "true");
  elements.accountModal.classList.remove("open");
  elements.accountModal.setAttribute("aria-hidden", "true");
  renderCart();
  showOverlay();
  elements.cartDrawer.classList.add("open");
  elements.cartDrawer.setAttribute("aria-hidden", "false");
  elements.cartDrawer.querySelector("[data-close-drawer]").focus();
}

function openAccount() {
  activeProduct = null;
  elements.checkoutModal.classList.remove("open");
  elements.checkoutModal.setAttribute("aria-hidden", "true");
  elements.productModal.classList.remove("open");
  elements.productModal.setAttribute("aria-hidden", "true");
  elements.cartDrawer.classList.remove("open");
  elements.cartDrawer.setAttribute("aria-hidden", "true");
  showOverlay();
  elements.accountModal.classList.add("open");
  elements.accountModal.setAttribute("aria-hidden", "false");
  const user = readJson(storageKeys.user, null);
  const signedIn = Boolean(user && typeof user.email === "string");
  elements.accountDashboard.hidden = !signedIn;
  elements.authTabs.hidden = signedIn;
  elements.authForm.hidden = signedIn;
  elements.accountTitle.textContent = signedIn ? "Your GtechMart." : "Your next find awaits.";
  elements.accountDescription.hidden = signedIn;
  if (signedIn) {
    renderAccountDashboard(user);
    elements.accountSignout.focus();
  } else {
    elements.authEmail.focus();
  }
}

function renderAccountDashboard(user) {
  elements.profileName.textContent = user.name || "GtechMart shopper";
  elements.profileEmail.textContent = user.email;
  elements.profileAvatar.textContent = (user.name || "G").trim().charAt(0).toUpperCase();
  const storedOrders = readJson(storageKeys.demoOrders, []);
  const orders = Array.isArray(storedOrders)
    ? storedOrders.filter((order) => order && order.customerEmail === user.email.toLowerCase())
    : [];
  elements.accountOrderCount.textContent = `${orders.length} ${orders.length === 1 ? "order" : "orders"}`;
  elements.accountOrders.replaceChildren();
  if (!orders.length) {
    const empty = document.createElement("p");
    empty.className = "account-orders-empty";
    empty.textContent = "Your demo orders will appear here after checkout.";
    elements.accountOrders.append(empty);
    return;
  }

  orders.slice().reverse().forEach((order) => {
    const card = document.createElement("article");
    card.className = "account-order-card";
    const heading = document.createElement("div");
    heading.className = "account-order-heading";
    const reference = document.createElement("strong");
    reference.textContent = order.reference || "Demo order";
    const date = document.createElement("span");
    const createdAt = new Date(order.createdAt);
    date.textContent = Number.isNaN(createdAt.getTime()) ? "" : createdAt.toLocaleDateString();
    heading.append(reference, date);
    const productsLine = document.createElement("p");
    const orderItems = Array.isArray(order.items) ? order.items : [];
    productsLine.textContent = orderItems.map((item) => `${item.quantity} × ${item.name}${item.option ? ` · ${item.option}` : ""}`).join(", ") || "Order items unavailable";
    const footer = document.createElement("div");
    footer.className = "account-order-footer";
    const status = document.createElement("span");
    status.textContent = "Confirmed · demo";
    const total = document.createElement("strong");
    total.textContent = typeof order.totalNaira === "number" ? formatPrice(order.totalNaira) : "—";
    footer.append(status, total);
    card.append(heading, productsLine, footer);
    elements.accountOrders.append(card);
  });
}

function setAuthMode(mode) {
  activeAuthMode = mode;
  const isRegister = mode === "register";
  document.querySelector("#login-tab").classList.toggle("active", !isRegister);
  document.querySelector("#register-tab").classList.toggle("active", isRegister);
  document.querySelector("#login-tab").setAttribute("aria-selected", String(!isRegister));
  document.querySelector("#register-tab").setAttribute("aria-selected", String(isRegister));
  elements.authNameField.hidden = !isRegister;
  elements.authName.required = isRegister;
  elements.authPassword.autocomplete = isRegister ? "new-password" : "current-password";
  elements.authSubmit.innerHTML = `${isRegister ? "Create account" : "Sign in"} <span aria-hidden="true">↗</span>`;
  elements.authMessage.textContent = "";
  elements.authMessage.classList.remove("success");
  elements.authForm.reset();
}

function bytesToHex(bytes) {
  return Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function hashPassword(password, salt) {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error("Secure password hashing is unavailable in this browser. Open the store using a modern browser.");
  }
  const key = await window.crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const hash = await window.crypto.subtle.deriveBits({
    name: "PBKDF2",
    salt,
    iterations: 120000,
    hash: "SHA-256"
  }, key, 256);
  return bytesToHex(hash);
}

async function authenticate(event) {
  event.preventDefault();
  const email = elements.authEmail.value.trim().toLowerCase();
  const password = elements.authPassword.value;
  const accounts = readJson(storageKeys.accounts, {});
  elements.authSubmit.disabled = true;
  elements.authMessage.textContent = "";
  try {
    if (activeAuthMode === "register") {
      if (accounts[email]) {
        elements.authMessage.textContent = "An account with that email already exists. Try signing in.";
        return;
      }
      const salt = window.crypto.getRandomValues(new Uint8Array(16));
      const passwordHash = await hashPassword(password, salt);
      accounts[email] = {
        name: elements.authName.value.trim(),
        salt: bytesToHex(salt),
        passwordHash
      };
      localStorage.setItem(storageKeys.accounts, JSON.stringify(accounts));
      completeSignIn(accounts[email], email, "Your account is ready. Welcome to GtechMart!");
      return;
    }

    const account = accounts[email];
    if (!account) {
      elements.authMessage.textContent = "We couldn't find that account. Check your email or create an account.";
      return;
    }
    const salt = Uint8Array.from(account.salt.match(/.{2}/g), (byte) => parseInt(byte, 16));
    const passwordHash = await hashPassword(password, salt);
    if (passwordHash !== account.passwordHash) {
      elements.authMessage.textContent = "That password doesn't match. Please try again.";
      return;
    }
    completeSignIn(account, email, `Welcome back, ${account.name}!`);
  } catch (error) {
    elements.authMessage.textContent = error instanceof Error ? error.message : "We couldn't complete sign in. Please try again.";
  } finally {
    elements.authSubmit.disabled = false;
  }
}

function completeSignIn(account, email, message) {
  const user = { name: account.name, email };
  localStorage.setItem(storageKeys.user, JSON.stringify(user));
  updateAccountLabel();
  document.body.classList.remove("auth-required");
  hidePanels();
  elements.authForm.reset();
  showToast(message);
}

function updateAccountLabel() {
  const user = readJson(storageKeys.user, null);
  elements.accountLabel.textContent = user && typeof user.name === "string" && user.name ? user.name.split(/\s+/)[0] : "Account";
  elements.accountButton.setAttribute("aria-label", user ? `Signed in as ${user.name}. Click to manage account.` : "Sign in or create account");
}

elements.categories.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderCategories();
  renderProducts();
});

document.querySelectorAll("[data-nav-category]").forEach((link) => {
  link.addEventListener("click", () => {
    activeCategory = link.dataset.navCategory;
    renderCategories();
    renderProducts();
  });
});

elements.products.addEventListener("click", (event) => {
  const detailButton = event.target.closest("[data-details]");
  if (detailButton) {
    const product = products.find((item) => item.id === detailButton.dataset.details);
    if (product) openProductDetails(product);
    return;
  }

  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    const product = products.find((item) => item.id === favoriteButton.dataset.favorite);
    if (product) toggleFavorite(product);
    return;
  }

  const button = event.target.closest("[data-add]");
  if (!button) return;
  const product = products.find((item) => item.id === button.dataset.add);
  if (!product) return;
  if (getProductOptions(product)) {
    openProductDetails(product);
    return;
  }
  addProductToCart(product);
});

elements.checkoutForm.addEventListener("change", (event) => {
  if (event.target.name === "delivery") renderCheckoutSummary();
  if (event.target.name === "payment") updatePaymentFields();
});
elements.demoCardNumber.addEventListener("input", () => {
  elements.demoCardNumber.value = formatDemoCardNumber(elements.demoCardNumber.value);
});
elements.demoCardExpiry.addEventListener("input", () => {
  elements.demoCardExpiry.value = formatDemoCardExpiry(elements.demoCardExpiry.value);
});
elements.demoCardCvc.addEventListener("input", () => {
  elements.demoCardCvc.value = elements.demoCardCvc.value.replace(/\D/g, "").slice(0, 3);
});
elements.fillDemoCard.addEventListener("click", () => {
  elements.demoCardNumber.value = "4242 4242 4242 4242";
  elements.demoCardExpiry.value = demoCard.expiry;
  elements.demoCardCvc.value = demoCard.cvc;
  elements.checkoutMessage.textContent = "";
  elements.checkoutMessage.classList.remove("success");
});
elements.checkoutForm.addEventListener("submit", createDemoOrder);
elements.cartItems.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  if (quantityButton) {
    const id = quantityButton.dataset.quantity;
    cart[id] = (cart[id] || 0) + Number(quantityButton.dataset.change);
    if (cart[id] <= 0) delete cart[id];
    saveCart();
    return;
  }
  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    delete cart[removeButton.dataset.remove];
    saveCart();
  }
});

elements.detailOptions.addEventListener("click", (event) => {
  const button = event.target.closest("[data-detail-option]");
  if (!button) return;
  selectedProductOption = button.dataset.detailOption;
  elements.detailOptions.querySelectorAll("[data-detail-option]").forEach((swatch) => {
    swatch.classList.toggle("selected", swatch === button);
    swatch.setAttribute("aria-pressed", String(swatch === button));
  });
  elements.detailSelectionMessage.textContent = "";
});

elements.detailQuantityMinus.addEventListener("click", () => {
  detailQuantity = Math.max(1, detailQuantity - 1);
  elements.detailQuantity.textContent = detailQuantity;
});
elements.detailQuantityPlus.addEventListener("click", () => {
  detailQuantity = Math.min(99, detailQuantity + 1);
  elements.detailQuantity.textContent = detailQuantity;
});
elements.detailAddButton.addEventListener("click", () => {
  if (!activeProduct) return;
  if (getProductOptions(activeProduct) && !selectedProductOption) {
    elements.detailSelectionMessage.textContent = "Please choose an option before adding this item.";
    const select = elements.detailOptions.querySelector("select");
    if (select) select.focus();
    else elements.detailOptions.querySelector("[data-detail-option]")?.focus();
    return;
  }
  const product = activeProduct;
  addProductToCart(product, selectedProductOption, detailQuantity);
  hidePanels();
  activeProduct = null;
});
elements.detailSaveButton.addEventListener("click", () => {
  if (activeProduct) toggleFavorite(activeProduct);
});
elements.writeReviewToggle.addEventListener("click", () => {
  const user = readJson(storageKeys.user, null);
  if (!user || typeof user.email !== "string") {
    showToast("Sign in to share a demo review.");
    setAuthMode("login");
    openAccount();
    return;
  }
  elements.reviewForm.hidden = !elements.reviewForm.hidden;
  if (!elements.reviewForm.hidden) elements.reviewRating.focus();
});
elements.reviewForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!activeProduct) return;
  const user = readJson(storageKeys.user, null);
  if (!user || typeof user.email !== "string") {
    elements.reviewMessage.textContent = "Sign in before sharing a review.";
    return;
  }
  const savedReviews = readJson(storageKeys.reviews, []);
  const reviews = Array.isArray(savedReviews) ? savedReviews : [];
  if (reviews.some((review) => review && review.productId === activeProduct.id && review.email === user.email.toLowerCase())) {
    elements.reviewMessage.textContent = "You have already shared a review for this demo product.";
    return;
  }
  const comment = elements.reviewComment.value.trim();
  if (!comment) {
    elements.reviewMessage.textContent = "Add a note before sharing your review.";
    return;
  }
  try {
    reviews.push({
      productId: activeProduct.id,
      email: user.email.toLowerCase(),
      name: user.name || "GtechMart shopper",
      rating: Number(elements.reviewRating.value),
      comment,
      createdAt: new Date().toISOString()
    });
    localStorage.setItem(storageKeys.reviews, JSON.stringify(reviews));
    renderProductReviews(activeProduct.id);
    elements.reviewForm.reset();
    elements.reviewForm.hidden = true;
    renderProducts();
    showToast("Your demo review has been shared.");
  } catch (error) {
    elements.reviewMessage.textContent = error instanceof Error ? `We couldn't save your review: ${error.message}` : "We couldn't save your review.";
  }
});

elements.search.addEventListener("input", renderProducts);
elements.sort.addEventListener("change", renderProducts);
elements.wishlistFilter.addEventListener("click", () => {
  showingFavorites = !showingFavorites;
  renderProducts();
});
elements.currency.addEventListener("change", (event) => setCurrency(event.target.value));
elements.cartButton.addEventListener("click", openCart);
document.querySelector("#continue-shopping").addEventListener("click", hidePanels);
document.querySelectorAll("[data-close-drawer], [data-close-modal]").forEach((button) => button.addEventListener("click", hidePanels));
elements.overlay.addEventListener("click", hidePanels);
document.querySelector("#checkout-button").addEventListener("click", openCheckout);
document.querySelector("#finish-checkout").addEventListener("click", hidePanels);
elements.accountButton.addEventListener("click", () => {
  const user = readJson(storageKeys.user, null);
  if (!user) {
    setAuthMode("login");
    openAccount();
    return;
  }
  openAccount();
});
elements.accountSignout.addEventListener("click", () => {
  localStorage.removeItem(storageKeys.user);
  updateAccountLabel();
  document.body.classList.add("auth-required");
  setAuthMode("login");
  openAccount();
});
document.querySelectorAll("[data-auth-mode]").forEach((button) => button.addEventListener("click", () => setAuthMode(button.dataset.authMode)));
elements.authForm.addEventListener("submit", authenticate);
document.querySelector("#clear-filters").addEventListener("click", () => {
  activeCategory = null;
  showingFavorites = false;
  elements.search.value = "";
  elements.sort.value = "featured";
  renderCategories();
  renderProducts();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !document.body.classList.contains("auth-required")) hidePanels();
});

elements.currency.value = selectedCurrency;
document.querySelector("#current-year").textContent = new Date().getFullYear();
renderCategories();
renderProducts();
renderCart();
updateAccountLabel();
if (!readJson(storageKeys.user, null)) {
  document.body.classList.add("auth-required");
  setAuthMode("login");
  openAccount();
}