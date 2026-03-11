// ============================================================
// Main Application Controller
// ============================================================

const app = (() => {
  let activeColorFilter = "all";
  let activePriceFilter = "all";
  let sliderFilters = { body: 0, tannins: 0, acidity: 0, sweetness: 0, fruitiness: 0 };
  let currentCountry = null;
  let currentRegion = null;

  function init() {
    MapModule.init("europe-map");
    setupFilterListeners();
    setupColorButtons();
    setupPriceButtons();
  }

  // ---- Filter Setup ----

  function setupColorButtons() {
    document.querySelectorAll(".color-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".color-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeColorFilter = btn.dataset.color;
        applyFilters();
      });
    });
  }

  function setupPriceButtons() {
    document.querySelectorAll(".price-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".price-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activePriceFilter = btn.dataset.price;
        applyFilters();
      });
    });
  }

  function setupFilterListeners() {
    const sliderIds = ["body", "tannins", "acidity", "sweetness", "fruitiness"];
    sliderIds.forEach(id => {
      const slider = document.getElementById(`${id}-filter`);
      slider.addEventListener("input", () => {
        const val = parseInt(slider.value);
        sliderFilters[id] = val;
        const valueLabel = document.getElementById(`${id}-value`);
        if (val === 0) {
          valueLabel.textContent = "Any";
        } else {
          valueLabel.textContent = `${val}/5`;
        }
        applyFilters();
      });
    });

    document.getElementById("reset-filters").addEventListener("click", resetFilters);
  }

  function resetFilters() {
    activeColorFilter = "all";
    activePriceFilter = "all";
    sliderFilters = { body: 0, tannins: 0, acidity: 0, sweetness: 0, fruitiness: 0 };

    document.querySelectorAll(".color-btn").forEach(b => b.classList.remove("active"));
    document.querySelector('.color-btn[data-color="all"]').classList.add("active");

    document.querySelectorAll(".price-btn").forEach(b => b.classList.remove("active"));
    document.querySelector('.price-btn[data-price="all"]').classList.add("active");

    ["body", "tannins", "acidity", "sweetness", "fruitiness"].forEach(id => {
      document.getElementById(`${id}-filter`).value = 0;
      document.getElementById(`${id}-value`).textContent = "Any";
    });

    MapModule.setHighlights([], []);
    document.getElementById("recommendations").classList.add("hidden");
  }

  // ---- Filter Application ----

  function hasActiveFilters() {
    if (activeColorFilter !== "all") return true;
    if (activePriceFilter !== "all") return true;
    return Object.values(sliderFilters).some(v => v > 0);
  }

  function scoreAppellation(appellation) {
    let score = 0;
    let maxScore = 0;

    // Color filter
    if (activeColorFilter !== "all") {
      if (appellation.type !== activeColorFilter) return -1;
    }

    // Price filter
    if (activePriceFilter !== "all") {
      if (appellation.price !== activePriceFilter) return -1;
    }

    // Slider filters — how close is the wine to the desired value?
    Object.entries(sliderFilters).forEach(([key, target]) => {
      if (target > 0 && appellation.scores[key] !== undefined) {
        maxScore += 5;
        const diff = Math.abs(appellation.scores[key] - target);
        score += Math.max(0, 5 - diff * 2);
      }
    });

    if (maxScore === 0) return 100; // No slider filters active, matches by default
    return (score / maxScore) * 100;
  }

  function applyFilters() {
    if (!hasActiveFilters()) {
      MapModule.setHighlights([], []);
      document.getElementById("recommendations").classList.add("hidden");
      return;
    }

    const matchedCountries = new Set();
    const matchedRegions = new Set();
    const recommendations = [];

    Object.entries(WINE_DATA).forEach(([countryKey, country]) => {
      Object.entries(country.regions).forEach(([regionKey, region]) => {
        let regionHasMatch = false;

        region.appellations.forEach(appellation => {
          const score = scoreAppellation(appellation);
          if (score > 40) {
            regionHasMatch = true;
            recommendations.push({
              countryKey,
              regionKey,
              country: country.name,
              region: region.name,
              appellation,
              matchScore: score
            });
          }
        });

        if (regionHasMatch) {
          matchedCountries.add(countryKey);
          matchedRegions.add(`${countryKey}.${regionKey}`);
        }
      });
    });

    MapModule.setHighlights([...matchedCountries], [...matchedRegions]);

    // Sort recommendations by score
    recommendations.sort((a, b) => b.matchScore - a.matchScore);
    renderRecommendations(recommendations);
  }

  // ---- Recommendations ----

  function renderRecommendations(recommendations) {
    const section = document.getElementById("recommendations");
    const list = document.getElementById("recommendation-list");

    if (recommendations.length === 0) {
      section.classList.add("hidden");
      return;
    }

    section.classList.remove("hidden");
    list.innerHTML = "";

    // Group by country/region for display
    const topRecs = recommendations.slice(0, 12);

    topRecs.forEach(rec => {
      const card = document.createElement("div");
      card.className = "rec-card";
      card.setAttribute("data-match", Math.round(rec.matchScore));

      const priceInfo = PRICE_CATEGORIES[rec.appellation.price];
      const typeClass = `wine-type-${rec.appellation.type}`;

      card.innerHTML = `
        <div class="rec-card-header">
          <span class="rec-type ${typeClass}">${capitalize(rec.appellation.type)}</span>
          <span class="rec-price" style="color: ${priceInfo.color}">${priceInfo.label}</span>
        </div>
        <h4 class="rec-name">${rec.appellation.name}</h4>
        <p class="rec-origin">${rec.region}, ${rec.country}</p>
        <p class="rec-desc">${rec.appellation.description}</p>
        <div class="rec-grapes">
          ${rec.appellation.grapes.map(g => `<span class="grape-tag">${g}</span>`).join("")}
        </div>
        <div class="rec-scores">
          ${renderMiniScores(rec.appellation.scores)}
        </div>
        <div class="rec-price-range">${priceInfo.range}</div>
        ${rec.matchScore < 100 ? `<div class="rec-match">Match: ${Math.round(rec.matchScore)}%</div>` : ""}
      `;

      card.addEventListener("click", () => {
        showWineModal(rec);
      });

      list.appendChild(card);
    });

    // Scroll to recommendations
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderMiniScores(scores) {
    const keys = ["body", "tannins", "acidity", "sweetness", "fruitiness"];
    return keys.map(key => {
      const val = scores[key];
      const pct = (val / 5) * 100;
      return `
        <div class="mini-score">
          <span class="mini-score-label">${SCORE_LABELS[key].name}</span>
          <div class="mini-score-bar">
            <div class="mini-score-fill" style="width: ${pct}%"></div>
          </div>
          <span class="mini-score-value">${val}/5</span>
        </div>
      `;
    }).join("");
  }

  // ---- Map Click Handlers ----

  function onCountryClick(countryKey) {
    currentCountry = countryKey;
    currentRegion = null;
    document.getElementById("region-detail").classList.add("hidden");
  }

  function onRegionClick(countryKey, regionKey) {
    currentCountry = countryKey;
    currentRegion = regionKey;
    showRegionDetail(countryKey, regionKey);
  }

  function resetMap() {
    currentCountry = null;
    currentRegion = null;
    MapModule.resetToEurope();
    document.getElementById("region-detail").classList.add("hidden");
    document.getElementById("country-back-btn").classList.add("hidden");
  }

  // ---- Region Detail Panel ----

  function showRegionDetail(countryKey, regionKey) {
    const country = WINE_DATA[countryKey];
    const region = country.regions[regionKey];
    if (!region) return;

    const section = document.getElementById("region-detail");
    section.classList.remove("hidden");

    document.getElementById("region-name").textContent = `${region.name} — ${country.name}`;
    document.getElementById("region-description").textContent = region.description;

    // Grape list
    const grapeList = document.getElementById("grape-list");
    grapeList.innerHTML = region.grapes.map(g => `<span class="grape-badge">${g}</span>`).join("");

    // Appellations
    const appellationList = document.getElementById("appellation-list");
    appellationList.innerHTML = "";

    region.appellations.forEach(appellation => {
      const card = document.createElement("div");
      card.className = "appellation-card";
      const priceInfo = PRICE_CATEGORIES[appellation.price];
      const typeClass = `wine-type-${appellation.type}`;

      card.innerHTML = `
        <div class="appellation-header">
          <h4>${appellation.name}</h4>
          <div class="appellation-badges">
            <span class="type-badge ${typeClass}">${capitalize(appellation.type)}</span>
            <span class="price-badge" style="background: ${priceInfo.color}">${priceInfo.label} (${priceInfo.range})</span>
          </div>
        </div>
        <p class="appellation-desc">${appellation.description}</p>
        <div class="appellation-grapes">
          <strong>Grapes:</strong> ${appellation.grapes.join(", ")}
        </div>
        <div class="appellation-scores">
          ${renderScoreBars(appellation.scores)}
        </div>
        <div class="appellation-pairings">
          <strong>Pair with:</strong> ${appellation.pairings.join(" · ")}
        </div>
      `;

      card.addEventListener("click", () => {
        showWineModal({
          countryKey, regionKey,
          country: country.name,
          region: region.name,
          appellation,
          matchScore: 100
        });
      });

      appellationList.appendChild(card);
    });

    section.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderScoreBars(scores) {
    return Object.entries(scores).map(([key, val]) => {
      const info = SCORE_LABELS[key];
      if (!info) return "";
      const pct = (val / 5) * 100;
      const hue = key === "sweetness" ? 45 : key === "acidity" ? 180 : key === "tannins" ? 0 : key === "body" ? 270 : key === "fruitiness" ? 120 : key === "alcohol" ? 30 : 200;
      return `
        <div class="score-bar-row">
          <span class="score-label">${info.name}</span>
          <div class="score-bar-track">
            <div class="score-bar-fill" style="width: ${pct}%; background: hsl(${hue}, 60%, 50%)"></div>
          </div>
          <span class="score-value">${info.low} → ${info.high}</span>
        </div>
      `;
    }).join("");
  }

  // ---- Wine Detail Modal ----

  function showWineModal(rec) {
    const modal = document.getElementById("wine-modal");
    const body = document.getElementById("modal-body");
    const priceInfo = PRICE_CATEGORIES[rec.appellation.price];
    const typeClass = `wine-type-${rec.appellation.type}`;

    body.innerHTML = `
      <div class="modal-wine-header">
        <span class="modal-type ${typeClass}">${capitalize(rec.appellation.type)}</span>
        <h2>${rec.appellation.name}</h2>
        <p class="modal-origin">${rec.region}, ${rec.country}</p>
      </div>

      <div class="modal-price-section">
        <span class="modal-price-badge" style="background: ${priceInfo.color}">${priceInfo.label}</span>
        <span class="modal-price-range">${priceInfo.range}</span>
      </div>

      <p class="modal-description">${rec.appellation.description}</p>

      <div class="modal-section">
        <h3>Grape Varieties</h3>
        <div class="modal-grapes">
          ${rec.appellation.grapes.map(g => `<span class="grape-badge">${g}</span>`).join("")}
        </div>
      </div>

      <div class="modal-section">
        <h3>Wine Profile</h3>
        <div class="modal-scores">
          ${renderDetailedScores(rec.appellation.scores)}
        </div>
      </div>

      <div class="modal-section">
        <h3>Food Pairings</h3>
        <div class="modal-pairings">
          ${rec.appellation.pairings.map(p => `<span class="pairing-tag">${p}</span>`).join("")}
        </div>
      </div>
    `;

    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function renderDetailedScores(scores) {
    return Object.entries(scores).map(([key, val]) => {
      const info = SCORE_LABELS[key];
      if (!info) return "";
      const pct = (val / 5) * 100;
      const dots = Array.from({ length: 5 }, (_, i) =>
        `<span class="score-dot ${i < val ? "active" : ""}""></span>`
      ).join("");
      return `
        <div class="detail-score-row">
          <div class="detail-score-info">
            <span class="detail-score-name">${info.name}</span>
            <span class="detail-score-range">${info.low} → ${info.high}</span>
          </div>
          <div class="detail-score-dots">${dots}</div>
          <div class="detail-score-bar-wrapper">
            <div class="detail-score-bar">
              <div class="detail-score-fill" style="width: ${pct}%"></div>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  function closeModal() {
    document.getElementById("wine-modal").classList.add("hidden");
    document.body.style.overflow = "";
  }

  // ---- Utilities ----

  function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  // Initialize on DOM ready
  document.addEventListener("DOMContentLoaded", init);

  return {
    onCountryClick,
    onRegionClick,
    resetMap,
    closeModal,
    applyFilters
  };
})();
