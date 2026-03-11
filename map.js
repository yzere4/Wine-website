// ============================================================
// Interactive SVG Europe Wine Map
// ============================================================

const MapModule = (() => {
  // Country SVG paths (simplified outlines for wine countries)
  const COUNTRY_PATHS = {
    france: {
      viewBox: "0 0 1000 1000",
      mainPath: `M 280,50 L 350,30 420,45 480,60 530,100 560,80 620,70 680,90
                 720,140 700,200 740,260 780,300 760,360 780,420
                 750,480 720,540 680,580 640,620 600,680 560,720
                 500,760 440,780 380,800 320,780 260,740 220,680
                 180,620 160,560 140,500 120,440 140,380 160,320
                 180,260 200,200 220,140 250,80 Z`,
      regionPoints: {
        bordeaux: { x: 220, y: 560, label: "Bordeaux" },
        burgundy: { x: 480, y: 380, label: "Burgundy" },
        champagne: { x: 440, y: 180, label: "Champagne" },
        rhone: { x: 520, y: 540, label: "Rhône" },
        loire: { x: 320, y: 380, label: "Loire" },
        alsace: { x: 620, y: 240, label: "Alsace" },
        provence: { x: 560, y: 680, label: "Provence" },
        languedoc: { x: 400, y: 700, label: "Languedoc" }
      }
    },
    italy: {
      viewBox: "0 0 1000 1000",
      mainPath: `M 300,60 L 380,40 460,50 540,80 580,60 620,80 640,140
                 620,200 600,260 580,320 560,380 540,440 520,500
                 540,540 560,580 580,620 560,660 520,700 500,740
                 520,780 540,820 520,860 480,900 440,920 400,900
                 420,860 440,820 420,780 380,740 360,700 380,660
                 400,620 420,580 400,540 380,500 360,440 340,380
                 320,320 300,260 280,200 260,140 280,80 Z`,
      regionPoints: {
        piedmont: { x: 320, y: 160, label: "Piedmont" },
        tuscany: { x: 420, y: 380, label: "Tuscany" },
        veneto: { x: 480, y: 140, label: "Veneto" },
        sicily: { x: 460, y: 880, label: "Sicily" },
        trentino: { x: 440, y: 60, label: "Trentino" }
      }
    },
    spain: {
      viewBox: "0 0 1000 1000",
      mainPath: `M 200,120 L 300,80 400,60 500,50 600,60 700,80 780,120
                 820,200 840,300 860,400 840,500 800,580 760,640
                 700,700 640,740 560,760 480,780 400,760 320,720
                 260,680 200,620 160,540 140,460 120,380 140,300
                 160,220 Z`,
      regionPoints: {
        rioja: { x: 480, y: 200, label: "Rioja" },
        ribera: { x: 420, y: 320, label: "Ribera del Duero" },
        priorat: { x: 680, y: 340, label: "Priorat" },
        galicia: { x: 200, y: 200, label: "Galicia" },
        jerez: { x: 340, y: 700, label: "Jerez" },
        cava: { x: 680, y: 280, label: "Cava" }
      }
    },
    portugal: {
      viewBox: "0 0 1000 1000",
      mainPath: `M 400,60 L 500,50 580,80 620,160 640,260 660,360
                 640,460 620,560 600,640 560,720 520,800 460,860
                 400,900 360,860 340,780 320,700 300,620 280,540
                 300,460 320,380 340,300 360,220 380,140 Z`,
      regionPoints: {
        douro: { x: 480, y: 200, label: "Douro" },
        vinhoverdi: { x: 400, y: 120, label: "Vinho Verde" },
        dao: { x: 440, y: 340, label: "Dão" },
        alentejo: { x: 440, y: 600, label: "Alentejo" },
        lisboa: { x: 360, y: 500, label: "Lisboa" },
        madeira: { x: 200, y: 850, label: "Madeira" }
      }
    },
    germany: {
      viewBox: "0 0 1000 1000",
      mainPath: `M 300,80 L 400,40 500,50 600,60 700,80 740,160
                 760,260 740,360 720,440 700,520 660,600 620,660
                 560,700 480,720 400,700 340,660 300,600 260,520
                 240,440 260,360 280,280 260,200 Z`,
      regionPoints: {
        mosel: { x: 320, y: 420, label: "Mosel" },
        rheingau: { x: 400, y: 460, label: "Rheingau" },
        pfalz: { x: 380, y: 560, label: "Pfalz" },
        rheinhessen: { x: 440, y: 500, label: "Rheinhessen" },
        baden: { x: 480, y: 620, label: "Baden" }
      }
    }
  };

  // Europe overview positions for each country
  const EUROPE_POSITIONS = {
    portugal: { x: 80, y: 370, scale: 0.18, labelX: 100, labelY: 540 },
    spain: { x: 100, y: 340, scale: 0.25, labelX: 220, labelY: 520 },
    france: { x: 220, y: 220, scale: 0.28, labelX: 320, labelY: 420 },
    italy: { x: 380, y: 260, scale: 0.26, labelX: 480, labelY: 480 },
    germany: { x: 340, y: 140, scale: 0.22, labelX: 430, labelY: 300 }
  };

  const COUNTRY_COLORS = {
    portugal: { fill: "#2E7D32", hover: "#388E3C", active: "#1B5E20" },
    spain: { fill: "#C62828", hover: "#D32F2F", active: "#B71C1C" },
    france: { fill: "#1565C0", hover: "#1976D2", active: "#0D47A1" },
    italy: { fill: "#E65100", hover: "#EF6C00", active: "#BF360C" },
    germany: { fill: "#4E342E", hover: "#5D4037", active: "#3E2723" }
  };

  let svgEl = null;
  let currentView = "europe"; // "europe" or country key
  let highlightedCountries = new Set();
  let highlightedRegions = new Set();

  function init(containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = "";

    svgEl = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svgEl.setAttribute("viewBox", "0 0 700 650");
    svgEl.setAttribute("class", "wine-map-svg");
    svgEl.setAttribute("preserveAspectRatio", "xMidYMid meet");
    container.appendChild(svgEl);

    // Add defs for gradients and filters
    const defs = createSVGElement("defs");

    // Glow filter for highlights
    const filter = createSVGElement("filter", { id: "glow" });
    const feGaussian = createSVGElement("feGaussianBlur", { stdDeviation: "3", result: "coloredBlur" });
    const feMerge = createSVGElement("feMerge");
    const feMergeNode1 = createSVGElement("feMergeNode", { in: "coloredBlur" });
    const feMergeNode2 = createSVGElement("feMergeNode", { in: "SourceGraphic" });
    feMerge.appendChild(feMergeNode1);
    feMerge.appendChild(feMergeNode2);
    filter.appendChild(feGaussian);
    filter.appendChild(feMerge);
    defs.appendChild(filter);

    // Drop shadow filter
    const shadow = createSVGElement("filter", { id: "shadow", x: "-20%", y: "-20%", width: "140%", height: "140%" });
    const feDropShadow = createSVGElement("feDropShadow", { dx: "2", dy: "3", stdDeviation: "3", "flood-opacity": "0.3" });
    shadow.appendChild(feDropShadow);
    defs.appendChild(shadow);

    svgEl.appendChild(defs);

    renderEurope();
  }

  function createSVGElement(tag, attrs = {}) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.entries(attrs).forEach(([key, val]) => el.setAttribute(key, val));
    return el;
  }

  function renderEurope() {
    currentView = "europe";
    // Clear everything except defs
    while (svgEl.children.length > 1) {
      svgEl.removeChild(svgEl.lastChild);
    }

    svgEl.setAttribute("viewBox", "0 0 700 650");

    // Background sea
    const bg = createSVGElement("rect", {
      x: "0", y: "0", width: "700", height: "650",
      fill: "#1a2332", rx: "12"
    });
    svgEl.appendChild(bg);

    // Decorative water pattern
    for (let i = 0; i < 8; i++) {
      const wave = createSVGElement("path", {
        d: `M 0,${100 + i * 80} Q 175,${80 + i * 80} 350,${100 + i * 80} T 700,${100 + i * 80}`,
        fill: "none", stroke: "rgba(255,255,255,0.03)", "stroke-width": "1"
      });
      svgEl.appendChild(wave);
    }

    // Title
    const title = createSVGElement("text", {
      x: "350", y: "40", "text-anchor": "middle",
      fill: "#d4a574", "font-family": "'Playfair Display', serif",
      "font-size": "22", "font-weight": "600", opacity: "0.9"
    });
    title.textContent = "Wine Regions of Europe";
    svgEl.appendChild(title);

    // Render each country
    Object.entries(EUROPE_POSITIONS).forEach(([countryKey, pos]) => {
      const countryData = COUNTRY_PATHS[countryKey];
      const colors = COUNTRY_COLORS[countryKey];
      const isHighlighted = highlightedCountries.size === 0 || highlightedCountries.has(countryKey);
      const opacity = highlightedCountries.size === 0 ? 1 : (isHighlighted ? 1 : 0.25);

      const group = createSVGElement("g", {
        transform: `translate(${pos.x}, ${pos.y}) scale(${pos.scale})`,
        class: "country-group",
        "data-country": countryKey,
        cursor: "pointer",
        opacity: String(opacity)
      });

      // Country shape
      const path = createSVGElement("path", {
        d: countryData.mainPath,
        fill: isHighlighted && highlightedCountries.size > 0 ? colors.active : colors.fill,
        stroke: isHighlighted && highlightedCountries.size > 0 ? "#FFD700" : "rgba(255,255,255,0.4)",
        "stroke-width": isHighlighted && highlightedCountries.size > 0 ? "6" : "2",
        filter: isHighlighted && highlightedCountries.size > 0 ? "url(#glow)" : "url(#shadow)",
        class: "country-path"
      });
      group.appendChild(path);

      // Hover and click handlers
      group.addEventListener("mouseenter", () => {
        path.setAttribute("fill", colors.hover);
        path.setAttribute("stroke", "#FFD700");
        path.setAttribute("stroke-width", "4");
        group.setAttribute("opacity", "1");
      });
      group.addEventListener("mouseleave", () => {
        const isHl = highlightedCountries.size === 0 || highlightedCountries.has(countryKey);
        path.setAttribute("fill", isHl && highlightedCountries.size > 0 ? colors.active : colors.fill);
        path.setAttribute("stroke", isHl && highlightedCountries.size > 0 ? "#FFD700" : "rgba(255,255,255,0.4)");
        path.setAttribute("stroke-width", isHl && highlightedCountries.size > 0 ? "6" : "2");
        group.setAttribute("opacity", String(highlightedCountries.size === 0 ? 1 : (isHl ? 1 : 0.25)));
      });
      group.addEventListener("click", () => {
        renderCountry(countryKey);
        if (typeof app !== "undefined") {
          app.onCountryClick(countryKey);
        }
      });

      svgEl.appendChild(group);

      // Country label
      const label = createSVGElement("text", {
        x: String(pos.labelX), y: String(pos.labelY),
        "text-anchor": "middle", fill: "#fff",
        "font-family": "'Playfair Display', serif",
        "font-size": "16", "font-weight": "600",
        cursor: "pointer", class: "country-label",
        opacity: String(opacity)
      });
      label.textContent = WINE_DATA[countryKey].name;
      label.addEventListener("click", () => {
        renderCountry(countryKey);
        if (typeof app !== "undefined") {
          app.onCountryClick(countryKey);
        }
      });
      svgEl.appendChild(label);
    });

    // Legend
    renderLegend();

    document.getElementById("country-back-btn").classList.add("hidden");
  }

  function renderCountry(countryKey) {
    currentView = countryKey;

    while (svgEl.children.length > 1) {
      svgEl.removeChild(svgEl.lastChild);
    }

    svgEl.setAttribute("viewBox", "0 0 1000 1000");

    const countryData = COUNTRY_PATHS[countryKey];
    const colors = COUNTRY_COLORS[countryKey];
    const wineCountry = WINE_DATA[countryKey];

    // Background
    const bg = createSVGElement("rect", {
      x: "0", y: "0", width: "1000", height: "1000",
      fill: "#1a2332", rx: "12"
    });
    svgEl.appendChild(bg);

    // Title
    const title = createSVGElement("text", {
      x: "500", y: "30", "text-anchor": "middle",
      fill: "#d4a574", "font-family": "'Playfair Display', serif",
      "font-size": "28", "font-weight": "700"
    });
    title.textContent = `Wine Regions of ${wineCountry.name}`;
    svgEl.appendChild(title);

    // Country outline
    const path = createSVGElement("path", {
      d: countryData.mainPath,
      fill: colors.fill, stroke: "rgba(255,255,255,0.3)",
      "stroke-width": "2", opacity: "0.4", filter: "url(#shadow)"
    });
    svgEl.appendChild(path);

    // Region dots and labels
    Object.entries(countryData.regionPoints).forEach(([regionKey, point]) => {
      const isHighlighted = highlightedRegions.size === 0 || highlightedRegions.has(`${countryKey}.${regionKey}`);
      const opacity = highlightedRegions.size === 0 ? 1 : (isHighlighted ? 1 : 0.2);

      const regionGroup = createSVGElement("g", {
        class: "region-point",
        cursor: "pointer",
        "data-region": regionKey,
        opacity: String(opacity)
      });

      // Pulse animation ring for highlighted
      if (isHighlighted && highlightedRegions.size > 0) {
        const pulseRing = createSVGElement("circle", {
          cx: String(point.x), cy: String(point.y), r: "20",
          fill: "none", stroke: "#FFD700", "stroke-width": "2",
          class: "pulse-ring"
        });
        regionGroup.appendChild(pulseRing);
      }

      // Outer glow
      const glow = createSVGElement("circle", {
        cx: String(point.x), cy: String(point.y), r: "18",
        fill: isHighlighted && highlightedRegions.size > 0 ? "rgba(255,215,0,0.3)" : "rgba(212,165,116,0.2)",
      });
      regionGroup.appendChild(glow);

      // Main dot
      const dot = createSVGElement("circle", {
        cx: String(point.x), cy: String(point.y), r: "10",
        fill: isHighlighted && highlightedRegions.size > 0 ? "#FFD700" : "#d4a574",
        stroke: "#fff", "stroke-width": "2",
        filter: isHighlighted && highlightedRegions.size > 0 ? "url(#glow)" : "none"
      });
      regionGroup.appendChild(dot);

      // Inner dot
      const innerDot = createSVGElement("circle", {
        cx: String(point.x), cy: String(point.y), r: "4",
        fill: "#1a2332"
      });
      regionGroup.appendChild(innerDot);

      // Label
      const label = createSVGElement("text", {
        x: String(point.x), y: String(point.y - 26),
        "text-anchor": "middle", fill: "#fff",
        "font-family": "'Lato', sans-serif",
        "font-size": "16", "font-weight": "600"
      });
      label.textContent = point.label;
      regionGroup.appendChild(label);

      // Hover effects
      regionGroup.addEventListener("mouseenter", () => {
        dot.setAttribute("r", "14");
        glow.setAttribute("r", "24");
        dot.setAttribute("fill", "#FFD700");
        regionGroup.setAttribute("opacity", "1");
      });
      regionGroup.addEventListener("mouseleave", () => {
        dot.setAttribute("r", "10");
        glow.setAttribute("r", "18");
        const isHl = highlightedRegions.size === 0 || highlightedRegions.has(`${countryKey}.${regionKey}`);
        dot.setAttribute("fill", isHl && highlightedRegions.size > 0 ? "#FFD700" : "#d4a574");
        regionGroup.setAttribute("opacity", String(highlightedRegions.size === 0 ? 1 : (isHl ? 1 : 0.2)));
      });
      regionGroup.addEventListener("click", () => {
        if (typeof app !== "undefined") {
          app.onRegionClick(countryKey, regionKey);
        }
      });

      svgEl.appendChild(regionGroup);
    });

    document.getElementById("country-back-btn").classList.remove("hidden");
  }

  function renderLegend() {
    const legendGroup = createSVGElement("g", { transform: "translate(20, 570)" });

    const bg = createSVGElement("rect", {
      x: "0", y: "0", width: "200", height: "65",
      fill: "rgba(0,0,0,0.4)", rx: "6"
    });
    legendGroup.appendChild(bg);

    const legendTitle = createSVGElement("text", {
      x: "10", y: "18", fill: "#d4a574",
      "font-family": "'Lato', sans-serif", "font-size": "11", "font-weight": "600"
    });
    legendTitle.textContent = "Click a country to explore";
    legendGroup.appendChild(legendTitle);

    const countries = Object.keys(COUNTRY_COLORS);
    countries.forEach((key, i) => {
      const dot = createSVGElement("circle", {
        cx: String(15 + (i % 3) * 65), cy: String(38 + Math.floor(i / 3) * 18), r: "5",
        fill: COUNTRY_COLORS[key].fill
      });
      legendGroup.appendChild(dot);

      const text = createSVGElement("text", {
        x: String(24 + (i % 3) * 65), y: String(42 + Math.floor(i / 3) * 18),
        fill: "#ccc", "font-family": "'Lato', sans-serif", "font-size": "10"
      });
      text.textContent = WINE_DATA[key].name;
      legendGroup.appendChild(text);
    });

    svgEl.appendChild(legendGroup);
  }

  function setHighlights(countries, regions) {
    highlightedCountries = new Set(countries);
    highlightedRegions = new Set(regions);

    if (currentView === "europe") {
      renderEurope();
    } else {
      renderCountry(currentView);
    }
  }

  function getCurrentView() {
    return currentView;
  }

  function resetToEurope() {
    renderEurope();
  }

  return { init, renderEurope, renderCountry, setHighlights, getCurrentView, resetToEurope };
})();
