// --- 1. PRODUCT DATA (UPDATED FOR 25 SHOES, INCLUDING 5 NEW LOAFERS) ---
const allShoes = [
  // Sneakers (1–3)
  { name: "White Classic", price: 125, description: "Our essential everyday sneaker. Features a premium leather upper and a cushioned EVA sole for timeless style and all-day comfort.", image: "images/shoe1.png", gender: "men", type: "sneaker", color: "white", link: "Shoe1.html" },
  { name: "Urban High", price: 160, description: "A high-top design offering maximum ankle support and a bold, street-ready silhouette. Perfect for skate parks and city exploring.", image: "images/shoe2.png", gender: "men", type: "sneaker", color: "white", link: "Shoe2.html" },
  { name: "Canvas Basic", price: 60, description: "Simple, breathable canvas high-top. The classic minimalist look makes it the most versatile shoe in your collection.", image: "images/shoe3.png", gender: "unisex", type: "sneaker", color: "white", link: "Shoe3.html" },

  // Running Shoes (4–8)
  { name: "Feather Light", price: 130, description: "Engineered for speed, this ultra-lightweight racer features a responsive foam midsole and a breathable mesh upper for your fastest runs.", image: "images/shoe4.png", gender: "women", type: "running", color: "white", link: "Shoe4.html" },
  { name: "Stealth Trail", price: 110, description: "Built for rugged terrain. This durable, grey trail shoe features deep lugs for superior grip and a reinforced toe cap for protection.", image: "images/shoe5.png", gender: "unisex", type: "running", color: "grey", link: "Shoe5.html" },
  { name: "Mint Racer", price: 95, description: "Vibrant mint green running shoe with a focus on ventilation. The sock-like fit offers lightweight, energetic support for mid-distance training.", image: "images/shoe6.png", gender: "women", type: "running", color: "green", link: "Shoe6.html" },
  { name: "Orange Bolt", price: 105, description: "A bold orange running shoe with a responsive cushioned footbed, ideal for expressive, athletic wear.", image: "images/shoe7.png", gender: "unisex", type: "running", color: "orange", link: "Shoe7.html" },
  { name: "Green Retro", price: 145, description: "Nodding to 80s aesthetics, this running shoe features premium overlays and a vibrant green colorway, built for statement style.", image: "images/shoe8_1.png", gender: "women", type: "running", color: "green", link: "Shoe8.html" },

  // Slip-ons/Loafers (9–10)
  { name: "Black Minimal", price: 115, description: "Sleek and simple grey slip-ons for versatile everyday wear, transitioning easily from casual to semi-formal.", image: "images/shoe9.png", gender: "women", type: "slip-ons", color: "grey", link: "Shoe9.html" },
  { name: "Blue Runner", price: 80, description: "An easy-on, easy-off blue loafer. Perfect for travel or post-workout recovery, offering immediate comfort and a lightweight feel.", image: "images/shoe10.png", gender: "unisex", type: "loafers", color: "blue", link: "Shoe10.html" },

  // Extra Shoes (11–20)
  { name: "Red Glide", price: 155, description: "Lightweight red slip-on shoe built for max comfort with a minimalist design.", image: "images/shoe11.png", gender: "men", type: "slip-ons", color: "red", link: "Shoe11.html" },
  { name: "Yellow Ease", price: 105, description: "Bright yellow slip-on with a soft, flexible design, perfect for relaxed summer days.", image: "images/shoe12.png", gender: "unisex", type: "slip-ons", color: "yellow", link: "Shoe12.html" },
  { name: "White Horizon", price: 135, description: "Sleek white women’s running shoe with advanced cushioning for high-mileage runs.", image: "images/shoe13.png", gender: "women", type: "running", color: "white", link: "Shoe13.html" },
  { name: "Black Velocity", price: 75, description: "Men’s black sneaker blending power and street style with durable canvas construction.", image: "images/shoe14.png", gender: "men", type: "sneaker", color: "black", link: "Shoe14.html" },
  { name: "Pure Stride", price: 160, description: "High-performance white running shoe built with a rugged outsole for any terrain.", image: "images/shoe15.png", gender: "men", type: "running", color: "white", link: "Shoe15.html" },
  { name: "Violet Rush", price: 90, description: "Purple running shoe offering lightweight stability and high breathability for intensive sessions.", image: "images/shoe16.png", gender: "women", type: "running", color: "purple", link: "Shoe16.html" },
  { name: "Crimson Pace", price: 70, description: "Red running shoe designed for quick transitions and low-profile support during speed training.", image: "images/shoe17.png", gender: "unisex", type: "running", color: "red", link: "Shoe17.html" },
  { name: "White Motion", price: 110, description: "Minimalist white sneaker with superior grip and a memory foam insole for lasting comfort.", image: "images/shoe18.png", gender: "women", type: "sneaker", color: "white", link: "Shoe18.html" },
  { name: "Onyx Sprint", price: 155, description: "Black running shoe built with carbon-fiber plating for explosive power and endurance racing.", image: "images/shoe19.png", gender: "men", type: "running", color: "black", link: "Shoe19.html" },
  { name: "Steel Runner", price: 120, description: "Grey running shoe combining street style and high-performance metrics for daily training.", image: "images/shoe20.png", gender: "unisex", type: "running", color: "grey", link: "Shoe20.html" },
  
  // ⭐ NEW LOAFERS (21-25) ADDED BELOW ⭐
  { name: "Emerald Comfort", price: 135, description: "Sophisticated green suede loafer with a tassel detail, perfect for smart-casual events and all-day wear.", image: "images/shoe21.png", gender: "unisex", type: "loafers", color: "green", link: "Shoe21.html" },
  { name: "Stone Driver", price: 120, description: "Lightweight grey driving loafer featuring a flexible pebbled rubber sole for superior grip and comfort behind the wheel.", image: "images/shoe22.png", gender: "men", type: "loafers", color: "grey", link: "Shoe22.html" },
  { name: "Cardinal Leisure", price: 115, description: "Bold red velvet slip-on loafer with a cushioned footbed, designed for ultimate relaxation and statement style.", image: "images/shoe23.png", gender: "women", type: "loafers", color: "red", link: "Shoe23.html" },
  { name: "Ivory Classic", price: 145, description: "Elegant white leather loafer with a minimalist design, a staple for warm-weather formal and semi-formal attire.", image: "images/shoe24.png", gender: "men", type: "loafers", color: "white", link: "Shoe24.html" },
  { name: "Sunburst Slip", price: 100, description: "Bright yellow canvas slip-on loafer, featuring a natural rope trim, ideal for beach trips or a vibrant summer look.", image: "images/shoe25.png", gender: "unisex", type: "loafers", color: "yellow", link: "Shoe25.html" },
];

// --- 2. MAIN RENDER FUNCTION ---
function renderAllShoes() {
  const productsContainer = document.getElementById("products");
  if (!productsContainer) return;
  productsContainer.innerHTML = "";

  allShoes.forEach(shoe => {
    const card = document.createElement("div");
    card.className = "shoe-card";

    // Data attributes are critical for filtering
    card.setAttribute("data-gender", shoe.gender);
    card.setAttribute("data-color", shoe.color);
    card.setAttribute("data-type", shoe.type);
    card.setAttribute("data-price", shoe.price);

    const displayColor = shoe.color.charAt(0).toUpperCase() + shoe.color.slice(1);
    const displayGender = shoe.gender.charAt(0).toUpperCase() + shoe.gender.slice(1);
    const displayType = shoe.type.toUpperCase();

    card.innerHTML = `
      <a href="${shoe.link}">
        <img src="${shoe.image}" alt="${shoe.name}" />
        <h3>${shoe.name}</h3>
        <p>Color: ${displayColor} | Gender: ${displayGender} | Type: ${displayType}</p>
        <p><strong>$${shoe.price}</strong></p>
      </a>
    `;
    productsContainer.appendChild(card);
  });
  
  // Apply initial filtering
  filterShoes();
}

// --- 3. FILTER LOGIC (CONFIRMED CORRECT) ---
function filterShoes() {
  const selectedGenders = [...document.querySelectorAll(".gender-filter:checked")].map(cb => cb.value);
  const selectedTypes = [...document.querySelectorAll(".type-filter:checked")].map(cb => cb.value);
  const selectedColors = [...document.querySelectorAll(".color-filter:checked")].map(cb => cb.value);
  const selectedPrice = document.querySelector(".price-filter:checked")?.value;

  const shoes = document.querySelectorAll(".shoe-card");

  let anyVisible = false;
  shoes.forEach(shoe => {
    const gender = shoe.getAttribute("data-gender");
    const type = shoe.getAttribute("data-type");
    const color = shoe.getAttribute("data-color");
    const price = parseFloat(shoe.getAttribute("data-price"));

    const genderMatch = selectedGenders.length === 0 || selectedGenders.includes(gender);
    const typeMatch = selectedTypes.length === 0 || selectedTypes.includes(type);
    const colorMatch = selectedColors.length === 0 || selectedColors.includes(color);

    let priceMatch = true;
    if (selectedPrice && selectedPrice !== "all") {
      const [min, max] = selectedPrice.split("-").map(Number);
      priceMatch = price >= min && price <= max;
    }

    const isVisible = genderMatch && typeMatch && colorMatch && priceMatch;
    shoe.style.display = isVisible ? "" : "none";
    if (isVisible) anyVisible = true;
  });

  const productsContainer = document.getElementById("products");
  const existingMsg = document.getElementById("no-results");
  if (!anyVisible) {
    if (!existingMsg) {
      const msg = document.createElement("p");
      msg.id = "no-results";
      msg.style.gridColumn = "1 / -1";
      msg.style.textAlign = "center";
      msg.style.padding = "50px";
      msg.textContent = "No shoes found matching your filter criteria. Try broadening your selection!";
      productsContainer.appendChild(msg);
    }
  } else if (existingMsg) {
    existingMsg.remove();
  }
}

// --- 4. INITIALIZATION ---
window.onload = () => {
  renderAllShoes();
  filterShoes();

  // Listen for filter changes
  document.querySelectorAll(".gender-filter, .type-filter, .color-filter, .price-filter")
    .forEach(filter => filter.addEventListener("change", filterShoes));

  // ✅ Clear Filters Button
  const clearBtn = document.getElementById("clear-filters");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      document.querySelectorAll(".gender-filter, .type-filter, .color-filter").forEach(cb => cb.checked = false);
      document.querySelectorAll(".price-filter").forEach(r => r.checked = r.value === "all");
      renderAllShoes(); // re-render everything
      filterShoes(); // reset filters
    });
  }

  // Update cart count
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCountEl = document.getElementById("cart-count");
  if (cartCountEl) cartCountEl.textContent = count;
};