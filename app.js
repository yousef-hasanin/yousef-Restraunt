const imageSources = [
  "https://images.unsplash.com/photo-1544025162-d76694265947",
  "https://images.unsplash.com/photo-1547592180-85f173990554",
  "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
  "https://images.unsplash.com/photo-1544148103-0773bf10d330",
  "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec",
  "https://images.unsplash.com/photo-1513104890138-7c749659a591",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
  "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
  "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c",
  "https://images.unsplash.com/photo-1511578314322-379afb476865",
  "https://images.unsplash.com/photo-1519167758481-83f550bb49b3",
  "https://images.unsplash.com/photo-1552566626-52f8b828add9",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0"
];

const imageTopics = [
  "Egyptian mixed grill", "charcoal kofta", "molokhia with rice", "baladi bread and dips",
  "seafood tagine", "golden kunafa", "Egyptian breakfast", "fresh mango juice",
  "Cairo restaurant interior", "chef preparing Egyptian food", "private dining table",
  "family dinner in Sheikh Zayed", "Egyptian celebration", "terrace dining at night",
  "copper serving plates", "fresh herbs and spices", "hawawshi from the oven",
  "grilled sea bass", "traditional Egyptian dessert", "Arabic coffee service"
];

const imageCategories = ["food", "grills", "classics", "seafood", "desserts", "drinks", "interior", "chefs", "events", "families", "catering", "delivery", "behind the scenes"];

// A single catalog keeps gallery, menu, social and campaign imagery addressable from one place.
const restaurantImages = Array.from({ length: 250 }, (_, index) => {
  const topic = imageTopics[index % imageTopics.length];
  const category = imageCategories[index % imageCategories.length];
  const source = imageSources[index % imageSources.length];
  return {
    id: index + 1,
    category,
    title: `${topic} ${String(index + 1).padStart(3, "0")}`,
    src: `${source}?auto=format&fit=crop&w=1000&q=78&sat=${(index % 7) - 2}`,
    alt: `${topic} photographed at Nile and Nile Egyptian restaurant in Sheikh Zayed`
  };
});

const menuItems = [
  { id: 1, name: "Nile Mixed Grill", category: "grills", price: 1280, description: "Kofta, shish tawook, lamb kebab, charred vegetables and tahini.", image: 1, tag: "House signature" },
  { id: 2, name: "Molokhia & Fatta", category: "classics", price: 360, description: "Silky molokhia, garlic coriander, roast chicken and toasted bread.", image: 3, tag: "Guest favourite" },
  { id: 3, name: "Seafood Tagine", category: "seafood", price: 590, description: "Calamari, prawns and sea bass baked with tomato, fennel and cumin.", image: 5 },
  { id: 4, name: "Kunafa Nabulsiya", category: "desserts", price: 220, description: "Warm crisp pastry, soft cheese, orange blossom and pistachio.", image: 6, tag: "New" },
  { id: 5, name: "Nile Breakfast Board", category: "classics", price: 420, description: "Ful, taameya, eggs, baladi bread, feta and seasonal pickles.", image: 7 },
  { id: 6, name: "Charred Octopus", category: "seafood", price: 540, description: "Lemon, smoked paprika, green chilli and preserved lemon.", image: 18 },
  { id: 7, name: "Hawawshi Alexandrian", category: "grills", price: 290, description: "Spiced minced beef, peppers and herbs baked in baladi bread.", image: 17 },
  { id: 8, name: "Mango & Mint", category: "drinks", price: 145, description: "Fresh Egyptian mango, garden mint and a squeeze of lime.", image: 8 },
  { id: 9, name: "Crisp Taameya", category: "classics", price: 160, description: "Fava bean falafel, sesame, herbs and smoked aubergine dip.", image: 4 },
  { id: 10, name: "Lamb Shank Fatta", category: "grills", price: 690, description: "Slow-cooked lamb, vine leaves, rice, yogurt and toasted bread.", image: 1 },
  { id: 11, name: "Basbousa with Cream", category: "desserts", price: 190, description: "Semolina cake, ashta cream, orange blossom and almonds.", image: 19 },
  { id: 12, name: "Hibiscus Cooler", category: "drinks", price: 120, description: "Cold hibiscus, rose, lime and a whisper of vanilla.", image: 8 }
];

const state = { cart: [], activeCategory: "all", reviewIndex: 0 };
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const imageUrl = (id) => restaurantImages[(id - 1) % restaurantImages.length].src;
const money = (value) => `EGP ${value.toLocaleString("en-EG")}`;

function renderMenu(category = state.activeCategory) {
  state.activeCategory = category;
  const visibleItems = category === "all" ? menuItems : menuItems.filter((item) => item.category === category);
  $("#menu-grid").innerHTML = visibleItems.map((item) => `
    <article class="menu-card">
      ${item.tag ? `<span class="menu-tag">${item.tag}</span>` : ""}
      <div class="menu-image" style="background-image: url('${imageUrl(item.image)}')" role="img" aria-label="${item.name}"></div>
      <div class="menu-info">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="menu-info-bottom">
          <span class="menu-price">${money(item.price)}</span>
          <button class="add-to-cart" data-item="${item.id}" aria-label="Add ${item.name} to cart">+</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderGallery() {
  const featured = [20, 44, 67, 93, 122, 148, 176, 203, 231, 249];
  $("#galleryGrid").innerHTML = featured.map((id) => {
    const item = restaurantImages[id - 1];
    return `<button class="gallery-item" style="background-image: url('${item.src}')" aria-label="View ${item.alt}"><span>${item.title}</span></button>`;
  }).join("");
}

function updateCart() {
  const count = state.cart.reduce((total, item) => total + item.quantity, 0);
  $("#cartCount").textContent = count;
}

function addToCart(id) {
  const item = menuItems.find((entry) => entry.id === id);
  const existing = state.cart.find((entry) => entry.id === id);
  if (existing) existing.quantity += 1;
  else state.cart.push({ ...item, quantity: 1 });
  updateCart();
  showToast(`${item.name} added to your table bag`);
}

function renderCart() {
  const subtotal = state.cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const content = state.cart.length
    ? `<p class="modal-intro">Your table bag, ready when you are.</p>${state.cart.map((item) => `<div class="cart-line"><span>${item.name} × ${item.quantity}</span><strong>${money(item.price * item.quantity)}</strong></div>`).join("")}<div class="cart-total"><span>Subtotal</span><strong>${money(subtotal)}</strong></div><button class="button button-dark form-submit" data-modal="checkout">Continue to checkout <span>↗</span></button>`
    : `<p class="cart-empty">Your table bag is waiting for something delicious.</p><a class="button button-dark form-submit" href="#menu" data-close-modal>Explore the menu <span>↗</span></a>`;
  openModal(`<p class="eyebrow">YOUR TABLE BAG</p><h2>Good choices.</h2>${content}`);
}

function reservationForm() {
  return `<p class="eyebrow">NILE & NILE CONCIERGE</p><h2>Reserve a table.</h2><p class="modal-intro">Tell us when you are coming and we will take care of the rest.</p><form id="reservationForm"><div class="form-grid"><div class="form-field"><label for="bookingDate">Date</label><input id="bookingDate" type="date" required /></div><div class="form-field"><label for="bookingTime">Time</label><select id="bookingTime"><option>19:00</option><option>19:30</option><option>20:00</option><option>20:30</option><option>21:00</option><option>21:30</option></select></div><div class="form-field"><label for="bookingGuests">Guests</label><select id="bookingGuests"><option>2 guests</option><option>3 guests</option><option>4 guests</option><option>5 guests</option><option>6 guests</option><option>7+ guests</option></select></div><div class="form-field"><label for="bookingOccasion">Occasion</label><select id="bookingOccasion"><option>Just a lovely dinner</option><option>Birthday</option><option>Anniversary</option><option>Business dinner</option><option>Family gathering</option></select></div><div class="form-field"><label for="bookingName">Your name</label><input id="bookingName" type="text" placeholder="Full name" required /></div><div class="form-field"><label for="bookingPhone">Phone</label><input id="bookingPhone" type="tel" placeholder="+20" required /></div><div class="form-field full"><label for="bookingNote">Anything we should know?</label><textarea id="bookingNote" placeholder="Seating preference, allergies, a small surprise..."></textarea></div></div><button class="button button-dark form-submit" type="submit">Request reservation <span>↗</span></button></form>`;
}

function checkoutForm() {
  return `<p class="eyebrow">DELIVERY & PICKUP</p><h2>Almost at the table.</h2><p class="modal-intro">We deliver across Sheikh Zayed and 6th of October. Free delivery on orders over EGP 800.</p><form id="checkoutForm"><div class="form-grid"><div class="form-field full"><label for="checkoutName">Full name</label><input id="checkoutName" type="text" required /></div><div class="form-field"><label for="checkoutPhone">Phone</label><input id="checkoutPhone" type="tel" placeholder="+20" required /></div><div class="form-field"><label for="checkoutArea">Area</label><select id="checkoutArea"><option>Sheikh Zayed</option><option>6th of October</option><option>Beverly Hills</option><option>New Giza</option><option>Smart Village</option></select></div><div class="form-field full"><label for="checkoutAddress">Address and landmark</label><input id="checkoutAddress" type="text" placeholder="Building, street, nearby landmark" required /></div><div class="form-field"><label for="checkoutPayment">Payment</label><select id="checkoutPayment"><option>Cash on delivery</option><option>Card on delivery</option><option>Pay by link</option></select></div><div class="form-field"><label for="checkoutNote">Delivery note</label><input id="checkoutNote" type="text" placeholder="Optional" /></div></div><button class="button button-dark form-submit" type="submit">Place order <span>↗</span></button></form>`;
}

function openModal(content) { $("#modalContent").innerHTML = content; $("#modalBackdrop").classList.add("open"); document.body.style.overflow = "hidden"; }
function closeModal() { $("#modalBackdrop").classList.remove("open"); document.body.style.overflow = ""; }
function showToast(message) { const toast = document.createElement("div"); toast.textContent = message; toast.style.cssText = "position:fixed;left:50%;bottom:86px;transform:translateX(-50%);z-index:40;background:#101a1b;color:#f4eee4;padding:13px 18px;font-size:11px;letter-spacing:.04em;box-shadow:0 8px 20px rgba(0,0,0,.2);"; document.body.appendChild(toast); setTimeout(() => toast.remove(), 2600); }

const reviews = [
  ["The kind of restaurant you tell your friends about before dessert arrives. The molokhia alone is worth crossing Cairo for.", "Mariam A.", "Cairo · Google review", "MA"],
  ["A beautiful room, a generous team and food that tastes like memory with better lighting. The Nile breakfast is a ritual now.", "Omar H.", "New Giza · Google review", "OH"],
  ["We hosted our engagement dinner here and every detail felt effortless. The private room, the service, the kunafa. Perfect.", "Salma E.", "Sheikh Zayed · Website review", "SE"]
];
function renderReview(index) { const [text, name, detail, initials] = reviews[index]; $("#reviewText").textContent = text; $("#reviewName").textContent = name; $("#reviewDetail").textContent = detail; $(".avatar").textContent = initials; }

function handleSearch(value) {
  const query = value.trim().toLowerCase();
  const results = query ? [...menuItems.filter((item) => `${item.name} ${item.description}`.toLowerCase().includes(query)), { name: "Our story", description: "The family, recipes and warmth behind Nile & Nile." }, { name: "Private events", description: "Weddings, birthdays and private dining in Sheikh Zayed." }].slice(0, 5) : [];
  $("#searchResults").innerHTML = results.length ? results.map((result) => `<a href="#menu"><strong>${result.name}</strong><span> — ${result.description}</span></a>`).join("<br />") : query ? "No exact match yet. Try grill, breakfast, kunafa or events." : "";
}

function bindEvents() {
  $$("[data-category]").forEach((button) => button.addEventListener("click", () => { $$("[data-category]").forEach((entry) => entry.classList.remove("active")); button.classList.add("active"); renderMenu(button.dataset.category); }));
  document.addEventListener("click", (event) => {
    const addButton = event.target.closest(".add-to-cart");
    if (addButton) addToCart(Number(addButton.dataset.item));
    const modalButton = event.target.closest("[data-modal]");
    if (modalButton) { event.preventDefault(); openModal(modalButton.dataset.modal === "reservation" ? reservationForm() : modalButton.dataset.modal === "checkout" ? checkoutForm() : ""); }
    if (event.target.closest("[data-close-modal]")) closeModal();
  });
  $("#cartButton").addEventListener("click", renderCart);
  $("#modalClose").addEventListener("click", closeModal);
  $("#modalBackdrop").addEventListener("click", (event) => { if (event.target.id === "modalBackdrop") closeModal(); });
  document.addEventListener("submit", (event) => {
    if (event.target.id === "reservationForm") { event.preventDefault(); $("#modalContent").innerHTML = `<div class="success-note"><strong>Your table request is with our concierge.</strong><br />We will call shortly to confirm your reservation at Nile & Nile.</div><a class="button button-dark form-submit" href="#home" data-close-modal>Back to the restaurant <span>↗</span></a>`; }
    if (event.target.id === "checkoutForm") { event.preventDefault(); state.cart = []; updateCart(); $("#modalContent").innerHTML = `<div class="success-note"><strong>Order received · NN-2048</strong><br />Your Egyptian table is on its way. Estimated arrival: 45–55 minutes.</div><a class="button button-dark form-submit" href="#delivery" data-close-modal>Track your order <span>↗</span></a>`; }
    if (event.target.id === "newsletterForm") { event.preventDefault(); $("#newsletterMessage").textContent = "You are on the list. Welcome to the Nile."; event.target.reset(); }
  });
  $("#searchToggle").addEventListener("click", () => { $("#searchPanel").classList.toggle("open"); $("#globalSearch").focus(); });
  $("#searchClose").addEventListener("click", () => $("#searchPanel").classList.remove("open"));
  $("#globalSearch").addEventListener("input", (event) => handleSearch(event.target.value));
  $("#menuToggle").addEventListener("click", () => $("#mobileNav").classList.toggle("open"));
  $$(".mobile-nav a").forEach((link) => link.addEventListener("click", () => $("#mobileNav").classList.remove("open")));
  $("#reviewPrev").addEventListener("click", () => { state.reviewIndex = (state.reviewIndex + reviews.length - 1) % reviews.length; renderReview(state.reviewIndex); });
  $("#reviewNext").addEventListener("click", () => { state.reviewIndex = (state.reviewIndex + 1) % reviews.length; renderReview(state.reviewIndex); });
}

renderMenu();
renderGallery();
updateCart();
bindEvents();
