/* =========================================================
   AabKhet - Main Shared JavaScript
   Handles:
   1. English / Urdu language toggle across all pages
   2. Shared Water Tracker Local Storage & Sample Data
   3. Helper functions for alerts and safe HTML rendering
   ========================================================= */

// Key names used in browser Local Storage
const STORAGE_KEY_RECORDS = "aabkhet_water_records";
const STORAGE_KEY_LANG = "aabkhet_language";

// Sample records shown initially on the Dashboard so the user can see how it works
const SAMPLE_WATER_RECORDS = [
  {
    id: "sample-1",
    fieldName: "North Wheat Plot (Sample)",
    cropName: "Wheat",
    date: "2026-11-28",
    waterLiters: 4200,
    durationMinutes: 90,
    isSample: true
  },
  {
    id: "sample-2",
    fieldName: "East Cotton Field (Sample)",
    cropName: "Cotton",
    date: "2026-11-30",
    waterLiters: 5500,
    durationMinutes: 120,
    isSample: true
  },
  {
    id: "sample-3",
    fieldName: "Canal Side Maize (Sample)",
    cropName: "Maize",
    date: "2026-12-02",
    waterLiters: 3800,
    durationMinutes: 75,
    isSample: true
  },
  {
    id: "sample-4",
    fieldName: "South Wheat Block (Sample)",
    cropName: "Wheat",
    date: "2026-12-04",
    waterLiters: 4000,
    durationMinutes: 85,
    isSample: true
  }
];

/* ---------------------------------------------------------
   1. Language Dictionary (English & Urdu)
   --------------------------------------------------------- */
const TRANSLATIONS = {
  en: {
    // Navigation
    nav_home: "Home",
    nav_dashboard: "Dashboard",
    nav_irrigation: "Irrigation Calculator",
    nav_converter: "Unit Converter",
    nav_crops: "Crop Information",
    nav_quiz: "Agriculture Quiz",
    nav_tracker: "Water Tracker",

    // Hero & Homepage
    hero_badge: "Smart Agriculture for Punjab Farmers",
    hero_title: "Smarter Irrigation, Healthier Crops.",
    hero_tagline: "Smart Water Management for Better Farming.",
    hero_desc: "Manage your agricultural water resources intelligently with AabKhet. Explore useful farming tools, monitor water consumption, and make informed irrigation decisions.",
    btn_explore_dashboard: "Explore Dashboard",
    btn_calc_irrigation: "Calculate Irrigation",

    // Homepage Sections
    sec_stats_title: "Platform Overview",
    sec_features_title: "Smart Farming Features",
    sec_features_sub: "Practical tools built to support daily irrigation and farm measurement decisions.",
    sec_how_title: "How AabKhet Works",
    sec_how_sub: "Four simple steps to evaluate field irrigation needs.",
    sec_crops_title: "Supported Crops in Punjab",
    sec_about_title: "About AabKhet",

    // Page Headers
    page_dashboard_title: "Farm Water Dashboard",
    page_dashboard_sub: "Overview of water usage, crop distribution, and recent irrigation records.",
    page_irrigation_title: "Smart Irrigation Calculator",
    page_irrigation_sub: "Enter field, crop, soil, and weather details for an educational irrigation assessment.",
    page_converter_title: "Agricultural Unit Converter",
    page_converter_sub: "Convert Pakistani land units, length, water volume, and agricultural weights accurately.",
    page_crops_title: "Crop Information Guide",
    page_crops_sub: "Explore growing seasons, soil preferences, and water management tips for major Punjab crops.",
    page_quiz_title: "Agriculture & Water Quiz",
    page_quiz_sub: "Test your knowledge of Punjab crops, soil types, and water conservation.",
    page_tracker_title: "Water Usage Tracker",
    page_tracker_sub: "Record and monitor your irrigation activities. Data is saved locally in your browser.",

    // Common Labels
    lbl_crop_type: "Crop Type",
    lbl_soil_type: "Soil Type",
    lbl_field_area: "Field Area",
    lbl_temperature: "Temperature (°C)",
    lbl_humidity: "Humidity (%)",
    lbl_rainfall: "Recent Rainfall (mm)",
    lbl_soil_moisture: "Soil Moisture Level",
    lbl_last_irrigation: "Last Irrigation Date",
    btn_analyze_irrigation: "Analyze Irrigation Requirements",
    btn_save_record: "Save Record",
    btn_clear_form: "Clear Form",
    btn_convert: "Convert",
    btn_clear: "Clear",
    footer_tagline: "Smart Water Management for Better Farming.",
    footer_project_note: "First-Semester University ICT Project — Designed for small and medium-sized farmers in Punjab, Pakistan."
  },
  ur: {
    // Navigation
    nav_home: "ہوم",
    nav_dashboard: "ڈیش بورڈ",
    nav_irrigation: "آبپاشی کیلکولیٹر",
    nav_converter: "یونٹ کنورٹر",
    nav_crops: "فصلوں کی معلومات",
    nav_quiz: "زرعی کوئز",
    nav_tracker: "پانی ٹریکر",

    // Hero & Homepage
    hero_badge: "پنجاب کے کسانوں کے لیے اسمارٹ زراعت",
    hero_title: "سمارٹ آبپاشی، صحت مند فصلیں۔",
    hero_tagline: "بہتر کاشتکاری کے لیے پانی کا سمارٹ انتظام۔",
    hero_desc: "آب کھیت کے ساتھ اپنے زرعی آبی وسائل کا سمجھداری سے انتظام کریں۔ مفید زرعی ٹولز استعمال کریں، پانی کے استعمال کی نگرانی کریں اور آبپاشی کے بہتر فیصلے کریں۔",
    btn_explore_dashboard: "ڈیش بورڈ دیکھیں",
    btn_calc_irrigation: "آبپاشی کا حساب لگائیں",

    // Homepage Sections
    sec_stats_title: "پلیٹ فارم کا جائزہ",
    sec_features_title: "سمارٹ کاشتکاری کی خصوصیات",
    sec_features_sub: "روزمرہ آبپاشی اور زرعی پیمائش کے فیصلوں میں مدد کے لیے عملی ٹولز۔",
    sec_how_title: "آب کھیت کیسے کام کرتا ہے",
    sec_how_sub: "کھیت کی آبپاشی کی ضروریات جانچنے کے چار آسان مراحل۔",
    sec_crops_title: "پنجاب کی اہم فصلیں",
    sec_about_title: "آب کھیت کے بارے میں",

    // Page Headers
    page_dashboard_title: "فارم واٹر ڈیش بورڈ",
    page_dashboard_sub: "پانی کے استعمال، فصلوں کی تقسیم اور حالیہ آبپاشی ریکارڈز کا جائزہ۔",
    page_irrigation_title: "سمارٹ آبپاشی کیلکولیٹر",
    page_irrigation_sub: "آبپاشی کا تعلیمی جائزہ لینے کے لیے کھیت، فصل، مٹی اور موسم کی تفصیلات درج کریں۔",
    page_converter_title: "زرعی یونٹ کنورٹر",
    page_converter_sub: "پاکستانی زمین کے یونٹس، لمبائی، پانی کے حجم اور زرعی وزن کو درستگی سے تبدیل کریں۔",
    page_crops_title: "فصلوں کی معلومات کا گائیڈ",
    page_crops_sub: "پنجاب کی اہم فصلوں کے موسم، مٹی کی ضروریات اور پانی کے انتظام کے نکات جانیں۔",
    page_quiz_title: "زراعت اور پانی کا کوئز",
    page_quiz_sub: "پنجاب کی فصلوں، مٹی کی اقسام اور پانی کی بچت کے بارے میں اپنا علم آزمائیں۔",
    page_tracker_title: "پانی کے استعمال کا ٹریکر",
    page_tracker_sub: "اپنی آبپاشی کی سرگرمیاں محفوظ کریں۔ ڈیٹا آپ کے براؤزر میں محفوظ رہتا ہے۔",

    // Common Labels
    lbl_crop_type: "فصل کی قسم",
    lbl_soil_type: "مٹی کی قسم",
    lbl_field_area: "کھیت کا رقبہ",
    lbl_temperature: "درجہ حرارت (°C)",
    lbl_humidity: "نمی (%)",
    lbl_rainfall: "حالیہ بارش (ملی میٹر)",
    lbl_soil_moisture: "مٹی میں نمی کی سطح",
    lbl_last_irrigation: "آخری آبپاشی کی تاریخ",
    btn_analyze_irrigation: "آبپاشی کی ضروریات کا تجزیہ کریں",
    btn_save_record: "ریکارڈ محفوظ کریں",
    btn_clear_form: "فارم صاف کریں",
    btn_convert: "تبدیل کریں",
    btn_clear: "صاف کریں",
    footer_tagline: "بہتر کاشتکاری کے لیے پانی کا سمارٹ انتظام۔",
    footer_project_note: "فرسٹ سمسٹر یونیورسٹی آئی سی ٹی پروجیکٹ — پنجاب، پاکستان کے چھوٹے اور درمیانے کسانوں کے لیے تیار کردہ۔"
  }
};

/* ---------------------------------------------------------
   2. Language Toggle Functions
   --------------------------------------------------------- */
function getCurrentLanguage() {
  const saved = localStorage.getItem(STORAGE_KEY_LANG);
  return saved === "ur" ? "ur" : "en";
}

function setLanguage(lang) {
  const chosen = lang === "ur" ? "ur" : "en";
  localStorage.setItem(STORAGE_KEY_LANG, chosen);
  applyLanguage(chosen);
}

function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;

  // Update every element that has a data-i18n attribute
  const elements = document.querySelectorAll("[data-i18n]");
  elements.forEach(function (el) {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  // Update body class for Urdu font styling
  if (lang === "ur") {
    document.body.classList.add("urdu-mode");
  } else {
    document.body.classList.remove("urdu-mode");
  }

  // Highlight active button inside language toggle
  const enBtns = document.querySelectorAll(".lang-btn-en");
  const urBtns = document.querySelectorAll(".lang-btn-ur");
  enBtns.forEach(function (btn) {
    btn.classList.toggle("active", lang === "en");
  });
  urBtns.forEach(function (btn) {
    btn.classList.toggle("active", lang === "ur");
  });
}

/* ---------------------------------------------------------
   3. Shared Local Storage Helpers for Water Records
   --------------------------------------------------------- */
function getUserWaterRecords() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_RECORDS);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Could not read records from Local Storage:", error);
    return [];
  }
}

function saveUserWaterRecords(records) {
  localStorage.setItem(STORAGE_KEY_RECORDS, JSON.stringify(records));
}

function addUserWaterRecord(record) {
  const existing = getUserWaterRecords();
  existing.unshift(record); // Add newest record at the top
  saveUserWaterRecords(existing);
}

function deleteUserWaterRecord(recordId) {
  const existing = getUserWaterRecords();
  const updated = existing.filter(function (item) {
    return item.id !== recordId;
  });
  saveUserWaterRecords(updated);
}

/* ---------------------------------------------------------
   4. Small Utility Helpers
   --------------------------------------------------------- */
// Prevent accidental HTML injection when displaying user-typed text
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = String(text);
  return div.innerHTML;
}

// Show a clean Bootstrap alert inside a container element
function showMessage(containerId, message, type) {
  const box = document.getElementById(containerId);
  if (!box) return;

  const alertType = type === "error" ? "danger" : "success";
  const icon = type === "error" ? "fa-circle-exclamation" : "fa-circle-check";

  box.innerHTML =
    '<div class="alert alert-' +
    alertType +
    ' alert-dismissible fade show d-flex align-items-center" role="alert">' +
    '<i class="fa-solid ' +
    icon +
    ' me-2"></i>' +
    '<div>' +
    escapeHtml(message) +
    "</div>" +
    '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>' +
    "</div>";
}

// Initialize language toggle buttons and dashboard (if on dashboard page)
document.addEventListener("DOMContentLoaded", function () {
  applyLanguage(getCurrentLanguage());

  document.querySelectorAll(".lang-btn-en").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLanguage("en");
    });
  });

  document.querySelectorAll(".lang-btn-ur").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLanguage("ur");
    });
  });

  if (document.getElementById("dashboardRoot")) {
    initDashboard();
  }
});

/* ---------------------------------------------------------
   5. Dashboard Logic & Chart.js Rendering
   --------------------------------------------------------- */
let waterChartInstance = null;
let cropChartInstance = null;

function initDashboard() {
  const toggleSample = document.getElementById("toggleSampleData");
  if (toggleSample) {
    toggleSample.addEventListener("change", renderDashboard);
  }
  renderDashboard();
}

function renderDashboard() {
  const userRecords = getUserWaterRecords();
  const toggleSample = document.getElementById("toggleSampleData");
  const includeSample = toggleSample ? toggleSample.checked : true;

  // Combine user records with sample data if toggled on
  const combinedRecords = includeSample
    ? userRecords.concat(SAMPLE_WATER_RECORDS)
    : userRecords;

  // Update status banner clearly explaining sample vs user data
  const statusText = document.getElementById("dataStatusText");
  if (statusText) {
    if (userRecords.length === 0 && includeSample) {
      statusText.textContent =
        "Showing Sample Demonstration Data (4 sample records). Add your own records in the Water Tracker to see live personal data.";
    } else if (userRecords.length > 0 && includeSample) {
      statusText.textContent =
        "Showing " +
        userRecords.length +
        " of your saved record(s) alongside " +
        SAMPLE_WATER_RECORDS.length +
        " sample demo records.";
    } else if (userRecords.length > 0 && !includeSample) {
      statusText.textContent =
        "Showing only your " + userRecords.length + " saved record(s) from Local Storage.";
    } else {
      statusText.textContent =
        "No user records saved yet. Enable sample data or add records in the Water Tracker.";
    }
  }

  // Calculate summary totals
  const uniqueFields = new Set();
  const uniqueCrops = new Set();
  let totalWater = 0;

  combinedRecords.forEach(function (rec) {
    uniqueFields.add(rec.fieldName.trim().toLowerCase());
    uniqueCrops.add(rec.cropName.trim());
    totalWater += Number(rec.waterLiters) || 0;
  });

  // Update summary cards
  document.getElementById("statTotalFields").textContent = uniqueFields.size;
  document.getElementById("statTotalWater").textContent =
    totalWater.toLocaleString() + " L";
  document.getElementById("statRegisteredCrops").textContent = uniqueCrops.size;
  document.getElementById("statTotalActivities").textContent = combinedRecords.length;

  document.getElementById("statActivitiesNote").textContent =
    "User: " +
    userRecords.length +
    " | Sample: " +
    (includeSample ? SAMPLE_WATER_RECORDS.length : 0);

  // Sort records by date (newest first) for display
  const sortedRecords = combinedRecords.slice().sort(function (a, b) {
    return String(b.date).localeCompare(String(a.date));
  });

  renderDashboardActivities(sortedRecords);
  renderDashboardTable(sortedRecords);
  renderDashboardCharts(sortedRecords);
}

function renderDashboardActivities(records) {
  const list = document.getElementById("recentActivitiesList");
  if (!list) return;

  if (records.length === 0) {
    list.innerHTML =
      '<li class="list-group-item text-muted text-center py-4">No irrigation activities to display yet.</li>';
    return;
  }

  const latest = records.slice(0, 5);
  list.innerHTML = latest
    .map(function (rec) {
      const badge = rec.isSample
        ? '<span class="badge badge-sample ms-2">Sample</span>'
        : '<span class="badge badge-user ms-2">Your Record</span>';

      return (
        '<li class="list-group-item px-0 py-3">' +
        '<div class="d-flex justify-content-between align-items-start">' +
        '<div>' +
        '<strong>' + escapeHtml(rec.fieldName) + "</strong>" + badge +
        '<div class="small text-muted">' +
        escapeHtml(rec.cropName) + " &bull; " + Number(rec.durationMinutes) + " mins" +
        "</div>" +
        "</div>" +
        '<div class="text-end">' +
        '<span class="fw-semibold text-success">' + Number(rec.waterLiters).toLocaleString() + " L</span>" +
        '<div class="small text-muted">' + escapeHtml(rec.date) + "</div>" +
        "</div>" +
        "</div>" +
        "</li>"
      );
    })
    .join("");
}

function renderDashboardTable(records) {
  const tbody = document.getElementById("dashboardRecordsBody");
  if (!tbody) return;

  if (records.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="5" class="text-center text-muted py-4">No records found. Visit the Water Tracker to add your first record.</td></tr>';
    return;
  }

  const latest = records.slice(0, 6);
  tbody.innerHTML = latest
    .map(function (rec) {
      const sourceBadge = rec.isSample
        ? '<span class="badge badge-sample">Sample</span>'
        : '<span class="badge badge-user">Your Record</span>';

      return (
        "<tr>" +
        "<td>" + escapeHtml(rec.fieldName) + "</td>" +
        "<td>" + escapeHtml(rec.cropName) + "</td>" +
        "<td>" + escapeHtml(rec.date) + "</td>" +
        "<td><strong>" + Number(rec.waterLiters).toLocaleString() + "</strong></td>" +
        "<td>" + sourceBadge + "</td>" +
        "</tr>"
      );
    })
    .join("");
}

function renderDashboardCharts(records) {
  // Check that Chart.js is loaded
  if (typeof Chart === "undefined") {
    return;
  }

  const waterCanvas = document.getElementById("waterConsumptionChart");
  const cropCanvas = document.getElementById("cropDistributionChart");
  if (!waterCanvas || !cropCanvas) return;

  // Destroy old chart instances before re-drawing
  if (waterChartInstance) waterChartInstance.destroy();
  if (cropChartInstance) cropChartInstance.destroy();

  // Prepare data for Water Consumption Bar Chart (oldest to newest, up to 8 logs)
  const chartSlice = records.slice(0, 8).reverse();
  const labels = chartSlice.map(function (r) {
    return r.date + " (" + r.cropName + ")";
  });
  const waterValues = chartSlice.map(function (r) {
    return Number(r.waterLiters) || 0;
  });
  const barColors = chartSlice.map(function (r) {
    return r.isSample ? "#86EFAC" : "#14532D";
  });

  waterChartInstance = new Chart(waterCanvas, {
    type: "bar",
    data: {
      labels: labels.length ? labels : ["No Data"],
      datasets: [
        {
          label: "Water Used (Liters)",
          data: waterValues.length ? waterValues : [0],
          backgroundColor: barColors.length ? barColors : ["#E5E7EB"],
          borderRadius: 8
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          title: { display: true, text: "Liters" }
        }
      }
    }
  });

  // Prepare data for Crop Distribution Doughnut Chart
  const cropTotals = {};
  records.forEach(function (r) {
    const crop = r.cropName || "Other";
    cropTotals[crop] = (cropTotals[crop] || 0) + (Number(r.waterLiters) || 0);
  });

  const cropLabels = Object.keys(cropTotals);
  const cropData = Object.values(cropTotals);

  cropChartInstance = new Chart(cropCanvas, {
    type: "doughnut",
    data: {
      labels: cropLabels.length ? cropLabels : ["No Data"],
      datasets: [
        {
          data: cropData.length ? cropData : [1],
          backgroundColor: cropLabels.length
            ? ["#14532D", "#22C55E", "#86EFAC", "#F59E0B", "#0EA5E9"]
            : ["#E5E7EB"],
          borderWidth: 2,
          borderColor: "#FFFFFF"
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom"
        }
      }
    }
  });
}
