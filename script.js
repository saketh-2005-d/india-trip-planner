// Scroll to planner section
function scrollToPlanner() {
  document.getElementById("planner").scrollIntoView({ behavior: "smooth" });
}

// Load featured destinations on page load
document.addEventListener("DOMContentLoaded", function () {
  // Initialize app
  loadFeaturedDestinations();
  loadQuickTrips();
  displayWishlist();
  updateWishlistBadge();

  // Add event listeners
  document.getElementById("budget")?.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      planTripAdvanced();
    }
  });

  document.getElementById("budget")?.addEventListener("input", function () {
    updateBudgetLabel();
  });
});

// Load quick trips
function loadQuickTrips() {
  const container = document.getElementById("quick-trips-container");
  if (!container) return;
  container.innerHTML = "";

  quickTripsData.forEach((trip) => {
    const card = document.createElement("div");
    card.className = "quick-trip-card";
    card.innerHTML = `
      <img src="${trip.image}" alt="${trip.name}" class="quick-trip-image" />
      <div class="quick-trip-info">
        <h4>${trip.name}</h4>
        <span class="quick-trip-duration">⏱️ ${trip.duration}</span>
        <p class="quick-trip-description">${trip.description}</p>
        <div class="quick-trip-price">${trip.price}</div>
        <div class="quick-trip-highlights">
          ${trip.highlights.map((h) => `<span class="quick-highlight-tag">${h}</span>`).join("")}
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

// Load featured destinations
function loadFeaturedDestinations() {
  const container = document.getElementById("featured-destinations");
  if (!container) return;
  container.innerHTML = "";

  featuredDestinations.forEach((dest) => {
    const card = document.createElement("div");
    card.className = "featured-card";
    card.innerHTML = `
      <img src="${dest.image}" alt="${dest.name}" class="featured-img" style="width: 100%; height: 200px; object-fit: cover; display: block; border-radius: 12px 12px 0 0;" />
      <div class="featured-info">
        <h3>${dest.name}</h3>
        <p>${dest.description}</p>
        <span class="price-tag">${dest.price}</span>
      </div>
    `;
    container.appendChild(card);
  });
}

// Plan trip function
function planTrip() {
  const budget = parseFloat(document.getElementById("budget").value);
  const duration = parseInt(document.getElementById("duration").value);
  const travelers = parseInt(document.getElementById("travelers").value);

  // Validate input
  if (!budget || budget < 10000) {
    alert("Please enter a valid budget (minimum ₹10,000)");
    return;
  }

  // Calculate per person budget
  const perPersonBudget = budget / travelers;

  // Find matching trips
  const matchingTrips = tripsData.filter((trip) => {
    return budget >= trip.minBudget && budget <= trip.maxBudget;
  });

  if (matchingTrips.length === 0) {
    alert("No trips found for your budget. Try adjusting your amount.");
    return;
  }

  // Display results
  displayResults(matchingTrips, budget, duration, travelers, perPersonBudget);

  // Scroll to results
  document.getElementById("results").scrollIntoView({ behavior: "smooth" });
}

// Display trip results
function displayResults(trips, budget, duration, travelers, perPersonBudget) {
  // Show results section
  document.getElementById("trip-results").style.display = "block";
  document.getElementById("no-results").style.display = "none";

  // Clear previous results
  document.getElementById("trips-container").innerHTML = "";

  // Display trips
  trips.forEach((trip) => {
    const tripCard = document.createElement("div");
    tripCard.className = "trip-card";
    tripCard.innerHTML = `
            ${trip.image ? `<img src="${trip.image}" style="width: 100%; height: 250px; object-fit: cover; display: block;" alt="${trip.name}" />` : ""}
            <div class="trip-card-header">
                <span class="trip-badge">${trip.region}</span>
                <h3>${trip.emoji} ${trip.name}</h3>
            </div>
            <div class="trip-card-body">
                <div class="trip-info">
                    <span><i class="fas fa-clock"></i> ${trip.duration}</span>
                    <span><i class="fas fa-users"></i> ${trip.bestFor.join(", ")}</span>
                </div>
                <p class="trip-description">${trip.description}</p>
                <div class="trip-price">₹${(trip.pricePerDay * duration).toLocaleString()}</div>
                <div style="display: flex; gap: 0.5rem;">
                  <button class="select-btn" onclick="selectTrip('${trip.name}', ${trip.pricePerDay * duration}, ${trip.pricePerDay}, ${duration}, ${budget}, '${trip.region}')" style="flex: 1;">
                      Select This Trip
                  </button>
                  <button class="wishlist-add-btn" onclick="addToWishlist('${trip.name}', ${trip.pricePerDay * duration}, '${trip.region}')" title="Add to Wishlist" style="flex: 0.3; background: linear-gradient(135deg, var(--secondary-color), #d946a6); border: none; border-radius: 8px; color: white; cursor: pointer; transition: all 0.3s ease; padding: 10px;">
                      <i class="fas fa-heart"></i>
                  </button>
                </div>
            </div>
        `;
    document.getElementById("trips-container").appendChild(tripCard);
  });
}

// Select a trip and show destinations
function selectTrip(
  tripName,
  totalPrice,
  pricePerDay,
  duration,
  budget,
  region,
) {
  // Filter destinations by region
  let regionDestinations = [];

  if (region === "Goa") {
    regionDestinations = destinationsData.filter((d) =>
      ["Goa"].includes(d.name),
    );
  } else if (region === "Rajasthan") {
    regionDestinations = destinationsData.filter((d) =>
      ["Jaipur", "Rajasthan Forts", "Udaipur"].includes(d.name),
    );
  } else if (region === "Kerala") {
    regionDestinations = destinationsData.filter((d) =>
      ["Kerala Backwaters"].includes(d.name),
    );
  } else if (region === "Himalayas") {
    regionDestinations = destinationsData.filter((d) =>
      ["Himalayas", "Manali"].includes(d.name),
    );
  } else if (region === "North India") {
    regionDestinations = destinationsData.filter((d) =>
      ["Agra", "Jaipur", "Delhi", "Varanasi"].includes(d.name),
    );
  } else if (region === "South India") {
    regionDestinations = destinationsData.filter((d) =>
      ["Kerala Backwaters"].includes(d.name),
    );
  } else if (region === "Ladakh") {
    regionDestinations = destinationsData.filter((d) =>
      ["Himalayas"].includes(d.name),
    );
  } else if (region === "Northeast") {
    regionDestinations = destinationsData.filter((d) =>
      ["Himalayas"].includes(d.name),
    );
  } else if (region === "Pan-India") {
    regionDestinations = destinationsData;
  }

  // If no specific destinations, show popular ones
  if (regionDestinations.length === 0) {
    regionDestinations = destinationsData.slice(0, 6);
  }

  displayDestinations(
    regionDestinations,
    tripName,
    totalPrice,
    duration,
    budget,
  );
  document.getElementById("destination-section").style.display = "block";
  updateBudgetBreakdown(budget, duration);

  // Scroll to destinations
  setTimeout(() => {
    document
      .getElementById("destination-section")
      .scrollIntoView({ behavior: "smooth" });
  }, 100);
}

// Display destinations
function displayDestinations(
  destinations,
  tripName,
  totalPrice,
  duration,
  budget,
) {
  const container = document.getElementById("destinations-container");
  container.innerHTML = "";

  destinations.forEach((dest) => {
    const card = document.createElement("div");
    card.className = "destination-card";

    const starsHtml =
      "★".repeat(Math.floor(dest.rating)) +
      (dest.rating % 1 >= 0.5 ? "☆" : "") +
      "☆".repeat(5 - Math.ceil(dest.rating));

    card.innerHTML = `
            <div class="destination-image">${dest.emoji}</div>
            <div class="destination-content">
                <h4>${dest.name}</h4>
                <div class="destination-rating">
                    <span class="stars">${starsHtml}</span>
                    <span>${dest.rating} (${dest.reviews} reviews)</span>
                </div>
                <div class="destination-info">
                    <span><i class="fas fa-tag"></i> ${dest.price}</span>
                    <span><i class="fas fa-calendar"></i> Best Year-Round</span>
                </div>
                <div class="destination-highlights">
                    ${dest.highlights.map((h) => `<span class="highlight-tag">${h}</span>`).join("")}
                </div>
            </div>
        `;
    container.appendChild(card);
  });
}

// Update budget breakdown
function updateBudgetBreakdown(totalBudget, duration) {
  // Budget allocation percentages
  const allocations = {
    accommodation: 0.4, // 40%
    food: 0.25, // 25%
    activities: 0.2, // 20%
    transport: 0.15, // 15%
  };

  // Calculate amounts
  const amounts = {
    accommodation: totalBudget * allocations.accommodation,
    food: totalBudget * allocations.food,
    activities: totalBudget * allocations.activities,
    transport: totalBudget * allocations.transport,
  };

  // Update display
  const maxAmount = Math.max(...Object.values(amounts));

  // Accommodation
  document.getElementById("accommodation-fill").style.width =
    (amounts.accommodation / maxAmount) * 100 + "%";
  document.getElementById("accommodation-amount").textContent =
    "₹" + amounts.accommodation.toFixed(0);

  // Food
  document.getElementById("food-fill").style.width =
    (amounts.food / maxAmount) * 100 + "%";
  document.getElementById("food-amount").textContent =
    "₹" + amounts.food.toFixed(0);

  // Activities
  document.getElementById("activities-fill").style.width =
    (amounts.activities / maxAmount) * 100 + "%";
  document.getElementById("activities-amount").textContent =
    "₹" + amounts.activities.toFixed(0);

  // Transportation
  document.getElementById("transport-fill").style.width =
    (amounts.transport / maxAmount) * 100 + "%";
  document.getElementById("transport-amount").textContent =
    "₹" + amounts.transport.toFixed(0);
}

// Toggle Wishlist Panel
function toggleWishlistPanel() {
  const panel = document.getElementById("wishlist-panel");
  if (panel) {
    panel.classList.toggle("active");
  }
}

// Add to Wishlist
function addToWishlist(tripName, price, region) {
  let wishlist = JSON.parse(localStorage.getItem("tripWishlist")) || [];

  // Check if trip already exists
  const exists = wishlist.some((trip) => trip.name === tripName);
  if (exists) {
    alert("This trip is already in your wishlist!");
    return;
  }

  wishlist.push({
    name: tripName,
    price: price,
    region: region,
    addedDate: new Date().toLocaleDateString(),
  });

  localStorage.setItem("tripWishlist", JSON.stringify(wishlist));
  updateWishlistBadge();
  displayWishlist();
  alert(`${tripName} added to your wishlist!`);
}

// Remove from Wishlist
function removeFromWishlist(tripName) {
  let wishlist = JSON.parse(localStorage.getItem("tripWishlist")) || [];
  wishlist = wishlist.filter((trip) => trip.name !== tripName);
  localStorage.setItem("tripWishlist", JSON.stringify(wishlist));
  updateWishlistBadge();
  displayWishlist();
}

// Display Wishlist Items
function displayWishlist() {
  const wishlist = JSON.parse(localStorage.getItem("tripWishlist")) || [];
  const container = document.getElementById("wishlist-items");
  const emptyState = document.getElementById("wishlist-empty");

  if (!container) return;

  if (wishlist.length === 0) {
    container.innerHTML = "";
    if (emptyState) emptyState.style.display = "block";
    return;
  }

  if (emptyState) emptyState.style.display = "none";

  container.innerHTML = wishlist
    .map(
      (trip, index) => `
    <div class="wishlist-item" style="animation: slideIn 0.3s ease forwards; animation-delay: ${index * 0.1}s;">
      <div class="wishlist-item-header">
        <h4>${trip.name}</h4>
        <button class="wishlist-remove-btn" onclick="removeFromWishlist('${trip.name}')" title="Remove">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div class="wishlist-item-info">
        <span><i class="fas fa-map-marker-alt"></i> ${trip.region}</span>
        <span class="wishlist-price">₹${trip.price.toLocaleString()}</span>
      </div>
      <div class="wishlist-item-date">Added: ${trip.addedDate}</div>
    </div>
  `,
    )
    .join("");
}

// Update Wishlist Badge Count
function updateWishlistBadge() {
  const wishlist = JSON.parse(localStorage.getItem("tripWishlist")) || [];
  const badge = document.querySelector(".wishlist-badge");
  if (badge) {
    badge.textContent = wishlist.length;
    badge.style.display = wishlist.length > 0 ? "flex" : "none";
  }
}

// Toggle Advanced Filters
function toggleAdvancedFilters() {
  const advancedFilters = document.getElementById("advanced-filters");
  const filterTabs = document.querySelectorAll(".filter-tab");

  if (!advancedFilters) return;

  const isHidden =
    advancedFilters.style.display === "none" ||
    advancedFilters.style.display === "";

  if (isHidden) {
    // Show advanced filters
    advancedFilters.style.display = "block";
    filterTabs.forEach((tab) => tab.classList.remove("active"));
    if (filterTabs[1]) filterTabs[1].classList.add("active");
  } else {
    // Hide advanced filters
    advancedFilters.style.display = "none";
    filterTabs.forEach((tab) => tab.classList.remove("active"));
    if (filterTabs[0]) filterTabs[0].classList.add("active");
  }
}

// Update Budget Label with Suggestions
function updateBudgetLabel() {
  const budget = parseFloat(document.getElementById("budget").value);
  const label = document.getElementById("budget-info");

  if (!label) return;

  if (!budget || budget < 10000) {
    label.textContent = "Minimum budget: ₹10,000";
    return;
  }

  let category = "";
  if (budget <= 25000) {
    category = "Budget-Friendly Trip";
  } else if (budget <= 50000) {
    category = "Comfortable Trip";
  } else if (budget <= 100000) {
    category = "Premium Trip";
  } else {
    category = "Luxury Trip";
  }

  label.textContent = `Budget Category: ${category} ✓`;
  label.style.color = "#10b981";
}

// Filter Trips by Advanced Criteria
function planTripAdvanced() {
  const budget = parseFloat(document.getElementById("budget").value);
  const duration = parseInt(document.getElementById("duration").value);
  const travelers = parseInt(document.getElementById("travelers").value);

  // Get selected filter values
  const selectedTypes = Array.from(
    document.querySelectorAll("input[name='trip-type']:checked"),
  ).map((cb) => cb.value);

  const selectedSeason = document.getElementById("season").value;
  const selectedDifficulty = document.getElementById("difficulty").value;

  // Validate input
  if (!budget || budget < 10000) {
    alert("Please enter a valid budget (minimum ₹10,000)");
    return;
  }

  const perPersonBudget = budget / travelers;

  // Find matching trips with advanced filters
  let matchingTrips = tripsData.filter((trip) => {
    const budgetMatch = budget >= trip.minBudget && budget <= trip.maxBudget;

    // If no types selected, include all trips
    const typeMatch =
      selectedTypes.length === 0 ||
      (trip.types && trip.types.some((t) => selectedTypes.includes(t)));

    // Simple season match (could be enhanced with more detailed data)
    const seasonMatch = !selectedSeason || selectedSeason === "all";

    // Simple difficulty match
    const difficultyMatch = !selectedDifficulty || selectedDifficulty === "all";

    return budgetMatch && typeMatch && seasonMatch && difficultyMatch;
  });

  if (matchingTrips.length === 0) {
    alert("No trips found matching your criteria. Try adjusting your filters.");
    return;
  }

  // Display results with advanced filters applied
  displayResults(matchingTrips, budget, duration, travelers, perPersonBudget);

  // Scroll to results
  document.getElementById("results").scrollIntoView({ behavior: "smooth" });
}
