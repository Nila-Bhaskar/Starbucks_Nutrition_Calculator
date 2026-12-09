function calculateExtraShot(row, solo, shots) {
  if (!Number.isSafeInteger(shots) || shots < 0 || !solo) return null;
  const add = (base, perShot) => base === null || perShot === null ? null : base + perShot * shots;
  return {
    calories: add(row.calories, solo.calories),
    caffeine: add(row.caffeine, solo.caffeine),
    caffeineMax: add(row.caffeineMax, solo.caffeine),
  };
}

function caffeineText(row) {
  if (row.caffeine === null) return "Unavailable";
  if (row.caffeineMax !== null) return `≈ ${row.caffeine}–${row.caffeineMax} mg`;
  return row.caffeine === 0 ? "0 mg" : `≈ ${row.caffeine} mg`;
}

const productKey = row => `${row.id}/${row.form.toLowerCase()}`;
const sizeOrder = ["Kids", "Short", "Tall", "Grande", "Venti", "Trenta", "Solo", "Doppio", "Triple", "Quad"];
const orderOf = size => sizeOrder.includes(size) ? sizeOrder.indexOf(size) : sizeOrder.length;
const numberText = (value, unit) => value === null ? "Unavailable" : `${value} ${unit}`;

function drinkSection(row) {
  return row.form.toLowerCase() === "hot" ? "hot" : "cold";
}

function coldDrinkColor(row) {
  const name = row.name.toLowerCase();
  if (/matcha/.test(name)) return "matcha";
  if (/pink drink|pink protein|pink energy|paradise drink|dragon drink/.test(name)) {
    if (/paradise/.test(name)) return "pale-yellow";
    if (/dragon/.test(name)) return "berry";
    return "pink";
  }
  if (/mango dragonfruit|blackberry|hibiscus|passion tango/.test(name)) return "berry";
  if (/strawberry|raspberry|pomegranate/.test(name) &&
      /refresher|lemonade|juice|energy|iced tea/.test(name)) return "pink";
  if (/lemonade|pineapple|orange juice/.test(name)) return "pale-yellow";
  if (/green tea|peach tea/.test(name)) return "light-tea";
  if (/water/.test(name)) return "clear";
  if (/chai|milk|latte|macchiato|shaken espresso|frappuccino|cream cold brew|mocha/.test(name)) return "milky";
  if (/cold brew|americano|iced coffee|espresso/.test(name)) return "coffee";
  if (/black tea|iced tea/.test(name)) return "tea";
  return "neutral";
}

function initialize(data) {
  const $ = id => document.getElementById(id);
  const status = $("status");
  const menu = $("menu");
  const product = $("product");
  const size = $("size");
  const shots = $("shots");
  const solo = data.drinks.find(row => productKey(row) === "410/hot" && row.size === "Solo");
  if (solo) $("shot-source").href = solo.source;
  let selectedRows = [];
  let rememberedSize = "Grande";

  function showMobileNutrition(row, estimate = null) {
    $("mobile-nutrition").hidden = !row;
    if (!row) return;
    $("mobile-calories").textContent = estimate
      ? `Est. ${$("calorie-value").textContent}`
      : numberText(row.calories, "kcal");
    $("mobile-caffeine").textContent = `Caffeine ${caffeineText(estimate ?? row)}`;
  }

  function showEstimate(row) {
    const amount = shots.valueAsNumber;
    $("calorie-label").textContent = "Standard recipe";
    $("calorie-value").textContent = numberText(row.calories, "kcal");
    $("preview").style.removeProperty("--espresso-tint");
    $("preview-caption").textContent = "Illustrative preview";
    showMobileNutrition(row);
    if (shots.value === "" || amount === 0) {
      $("estimate").textContent = "";
      return;
    }
    const estimate = calculateExtraShot(row, solo, amount);
    if (!estimate) {
      $("estimate").textContent = "Enter a whole number of extra shots.";
      return;
    }
    const shotText = `${amount} extra ${amount === 1 ? "shot" : "shots"}`;
    $("calorie-label").textContent = `Estimated with ${shotText}`;
    $("calorie-value").textContent = estimate.calories === null ? "Unavailable" : `≈ ${estimate.calories} kcal`;
    $("estimate").textContent = `Caffeine ${caffeineText(estimate)}. Calories assume the milk quantity stays the same.`;
    showMobileNutrition(row, estimate);
    $("preview-caption").textContent = `Illustrative preview with ${shotText}`;
    $("preview").style.setProperty("--espresso-tint", String(Math.min(amount * 0.13, 0.6)));
  }

  function showRow() {
    const row = selectedRows[Number(size.value)];
    $("result-title").textContent = row?.name ?? "Nutrition";
    $("serving").textContent = row ? [row.size, row.serving !== row.size ? row.serving : null].filter(Boolean).join(" · ") : "";
    $("unavailable").hidden = !row || row.calories !== null;
    $("unavailable").textContent = "Nutrition is unavailable for this serving.";
    const isDrink = menu.querySelector(":checked").value !== "food";
    $("preview").hidden = !row || !isDrink;
    if (row && isDrink) {
      $("preview").dataset.temperature = drinkSection(row);
      $("preview").dataset.size = row.size.toLowerCase().replaceAll(" ", "-");
      $("preview").dataset.color = coldDrinkColor(row);
    }
    const photo = $("food-photo");
    const image = $("food-image");
    const imageUrl = !isDrink && row?.image;
    photo.hidden = !imageUrl;
    if (imageUrl) {
      image.alt = row.name;
      if (image.getAttribute("src") !== imageUrl) image.src = imageUrl;
    } else {
      image.removeAttribute("src");
    }
    $("calorie-summary").hidden = !row;
    $("metrics").hidden = !row;
    $("nutrition-panel").hidden = !row;
    const metrics = $("metrics");
    metrics.replaceChildren();
    const moreMetrics = $("more-metrics");
    moreMetrics.replaceChildren();
    showMobileNutrition(row);
    if (row) {
      const facts = [
        ["Total sugar", numberText(row.sugar, "g")],
        ["Protein", numberText(row.protein, "g")],
        ["Caffeine", caffeineText(row)],
        ["Carbohydrates", numberText(row.carbs, "g")],
        ["Total fat", numberText(row.fat, "g")],
        ["Sodium", numberText(row.sodium, "mg")],
      ];
      for (const [index, [label, value]] of facts.entries()) {
        const group = document.createElement("div");
        const term = document.createElement("dt");
        const detail = document.createElement("dd");
        term.textContent = label;
        detail.textContent = value;
        group.append(term, detail);
        (index < 3 ? metrics : moreMetrics).append(group);
      }
    }
    $("customize").hidden = !row || productKey(row) !== "407/hot" || !solo;
    if (row && !$("customize").hidden) {
      showEstimate(row);
    } else if (row) {
      $("calorie-label").textContent = "Standard recipe";
      $("calorie-value").textContent = numberText(row.calories, "kcal");
      $("estimate").textContent = "";
      $("preview-caption").textContent = "Illustrative preview";
      $("preview").style.removeProperty("--espresso-tint");
    }
    $("ingredients-panel").hidden = !row || !(row.ingredients || row.allergens);
    $("ingredients").textContent = row?.ingredients ?? "";
    $("allergens").textContent = row?.allergens ? `Listed allergens: ${row.allergens}` : "";
    $("source").hidden = !row;
    $("date").textContent = row ? ` · Menu collected ${data.collectedOn}` : "";
    if (row) $("source").href = row.source;
  }

  let groups;
  function showSizes() {
    selectedRows = groups.get(product.value) ?? [];
    selectedRows.sort((a, b) => orderOf(a.size) - orderOf(b.size));
    size.replaceChildren(...selectedRows.map((row, index) => new Option(row.size, index)));
    size.disabled = selectedRows.length === 0;
    const preferred = selectedRows.findIndex(row => row.size === rememberedSize);
    if (preferred !== -1) size.value = String(preferred);
    showRow();
  }

  function refresh() {
    const section = menu.querySelector(":checked").value;
    const drinks = section !== "food";
    const query = $("search").value.trim().toLowerCase();
    const previous = product.value || (drinks ? "407/hot" : "");
    groups = new Map();
    for (const row of data[drinks ? "drinks" : "food"]) {
      if (drinks && drinkSection(row) !== section) continue;
      if (!row.name.toLowerCase().includes(query)) continue;
      const key = productKey(row);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(row);
    }
    const options = [...groups].sort((a, b) => a[1][0].name.localeCompare(b[1][0].name));
    product.replaceChildren(...options.map(([key, rows]) => new Option(rows[0].name, key)));
    if (groups.has(previous)) product.value = previous;
    product.disabled = groups.size === 0;
    status.hidden = groups.size > 0;
    status.textContent = "No items match your search.";
    showSizes();
  }

  $("search").addEventListener("input", refresh);
  menu.addEventListener("change", refresh);
  product.addEventListener("change", showSizes);
  size.addEventListener("change", () => {
    rememberedSize = selectedRows[Number(size.value)].size;
    showRow();
  });
  shots.addEventListener("input", () => {
    const row = selectedRows[Number(size.value)];
    if (row) showEstimate(row);
  });
  $("food-image").addEventListener("error", () => { $("food-photo").hidden = true; });
  refresh();
  $("workspace").hidden = false;
}

if (typeof document !== "undefined") {
  try {
    initialize(window.cafeMenuData);
  } catch {
    document.getElementById("status").textContent = "The menu could not be loaded. Keep menu-data.js beside this page and refresh.";
  }
}

if (typeof module !== "undefined") {
  module.exports = {calculateExtraShot, drinkSection, coldDrinkColor};
}
