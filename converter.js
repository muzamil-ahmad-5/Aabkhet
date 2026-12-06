/* =========================================================
   AabKhet - Agricultural Unit Converter (converter.js)
   Supports Land, Length, Water, and Weight conversions.
   Pakistani Land Standard: 1 Acre = 8 Kanal, 1 Kanal = 20 Marla.
   ========================================================= */

// Each unit stores its value relative to a base unit in its category
const UNIT_CATEGORIES = {
  land: {
    baseName: "Acre",
    units: {
      acre: { label: "Acres", toBase: 1 },
      hectare: { label: "Hectares", toBase: 1 / 0.40468564224 },
      kanal: { label: "Kanal", toBase: 1 / 8 },
      marla: { label: "Marla", toBase: 1 / 160 }
    },
    defaultFrom: "acre",
    defaultTo: "kanal"
  },
  length: {
    baseName: "Meter",
    units: {
      meter: { label: "Meter (m)", toBase: 1 },
      centimeter: { label: "Centimeter (cm)", toBase: 0.01 },
      kilometer: { label: "Kilometer (km)", toBase: 1000 }
    },
    defaultFrom: "kilometer",
    defaultTo: "meter"
  },
  water: {
    baseName: "Liter",
    units: {
      liter: { label: "Liter (L)", toBase: 1 },
      milliliter: { label: "Milliliter (mL)", toBase: 0.001 },
      cubic_meter: { label: "Cubic Meter (m³)", toBase: 1000 }
    },
    defaultFrom: "cubic_meter",
    defaultTo: "liter"
  },
  weight: {
    baseName: "Kilogram",
    units: {
      kilogram: { label: "Kilogram (kg)", toBase: 1 },
      gram: { label: "Gram (g)", toBase: 0.001 },
      ton: { label: "Metric Ton (t)", toBase: 1000 }
    },
    defaultFrom: "ton",
    defaultTo: "kilogram"
  }
};

let currentCategory = "land";

document.addEventListener("DOMContentLoaded", function () {
  const categoryTabs = document.querySelectorAll(".category-tab");
  const form = document.getElementById("converterForm");
  const swapBtn = document.getElementById("swapUnitsBtn");
  const clearBtn = document.getElementById("clearConverterBtn");

  // Load initial category units
  populateUnitDropdowns(currentCategory);

  // Category button clicks
  categoryTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      currentCategory = tab.getAttribute("data-category");

      // Update active button style
      categoryTabs.forEach(function (btn) {
        btn.classList.remove("btn-aabkhet-primary", "active");
        btn.classList.add("btn-aabkhet-outline");
      });
      tab.classList.remove("btn-aabkhet-outline");
      tab.classList.add("btn-aabkhet-primary", "active");

      populateUnitDropdowns(currentCategory);
      clearConverterOutput();
    });
  });

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      performConversion();
    });
  }

  if (swapBtn) {
    swapBtn.addEventListener("click", swapSelectedUnits);
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", clearConverterAll);
  }
});

function populateUnitDropdowns(categoryKey) {
  const category = UNIT_CATEGORIES[categoryKey];
  const fromSelect = document.getElementById("fromUnit");
  const toSelect = document.getElementById("toUnit");

  if (!category || !fromSelect || !toSelect) return;

  fromSelect.innerHTML = "";
  toSelect.innerHTML = "";

  Object.keys(category.units).forEach(function (unitKey) {
    const unitLabel = category.units[unitKey].label;

    const opt1 = document.createElement("option");
    opt1.value = unitKey;
    opt1.textContent = unitLabel;
    fromSelect.appendChild(opt1);

    const opt2 = document.createElement("option");
    opt2.value = unitKey;
    opt2.textContent = unitLabel;
    toSelect.appendChild(opt2);
  });

  fromSelect.value = category.defaultFrom;
  toSelect.value = category.defaultTo;
}

function performConversion() {
  const inputVal = parseFloat(document.getElementById("inputValue").value);
  const fromKey = document.getElementById("fromUnit").value;
  const toKey = document.getElementById("toUnit").value;

  if (isNaN(inputVal)) {
    showMessage("converterMessage", "Please enter a valid number to convert.", "error");
    return;
  }

  if (inputVal < 0) {
    showMessage("converterMessage", "Please enter a non-negative measurement value.", "error");
    return;
  }

  const category = UNIT_CATEGORIES[currentCategory];
  const fromUnit = category.units[fromKey];
  const toUnit = category.units[toKey];

  // Convert input -> base unit -> target unit
  const valueInBase = inputVal * fromUnit.toBase;
  const convertedValue = valueInBase / toUnit.toBase;

  // Format cleanly (up to 6 decimal places without trailing zeros)
  const formattedResult = Number(convertedValue.toFixed(6)).toString();
  const unitFactor = Number((fromUnit.toBase / toUnit.toBase).toFixed(6)).toString();

  document.getElementById("converterMessage").innerHTML = "";
  document.getElementById("converterResultBox").classList.remove("d-none");
  document.getElementById("converterResultText").textContent =
    inputVal + " " + fromUnit.label + " = " + formattedResult + " " + toUnit.label;
  document.getElementById("converterFormulaText").textContent =
    "Conversion factor: 1 " + fromUnit.label + " = " + unitFactor + " " + toUnit.label;
}

function swapSelectedUnits() {
  const fromSelect = document.getElementById("fromUnit");
  const toSelect = document.getElementById("toUnit");
  const temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;

  // Automatically recalculate if user already typed a number
  const inputField = document.getElementById("inputValue");
  if (inputField.value.trim() !== "") {
    performConversion();
  }
}

function clearConverterOutput() {
  document.getElementById("converterMessage").innerHTML = "";
  document.getElementById("converterResultBox").classList.add("d-none");
}

function clearConverterAll() {
  document.getElementById("inputValue").value = "";
  clearConverterOutput();
}
