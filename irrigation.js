/* =========================================================
   AabKhet - Smart Irrigation Calculator (irrigation.js)
   Uses simple, transparent rule-based educational logic.
   Does NOT fabricate exact scientific water volume requirements.
   ========================================================= */

/* Future Weather API Integration Structure:
   In a future version, a function like fetchWeatherInsights(districtName)
   can fetch live temperature, humidity, and rainfall from a Weather API
   and populate the #temperature, #humidity, and #rainfall inputs. */

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("irrigationForm");
  const resetBtn = document.getElementById("resetIrrigationBtn");

  // Set default max date for Last Irrigation to today
  const lastIrrigationInput = document.getElementById("lastIrrigation");
  if (lastIrrigationInput) {
    const today = new Date().toISOString().split("T")[0];
    lastIrrigationInput.setAttribute("max", today);
  }

  if (form) {
    form.addEventListener("submit", handleIrrigationSubmit);
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", resetIrrigationForm);
  }
});

function handleIrrigationSubmit(event) {
  event.preventDefault();

  // 1. Read values from the form
  const crop = document.getElementById("cropType").value;
  const soil = document.getElementById("soilType").value;
  const area = parseFloat(document.getElementById("fieldArea").value);
  const areaUnit = document.getElementById("areaUnit").value;
  const moisture = document.getElementById("soilMoisture").value;
  const temperature = parseFloat(document.getElementById("temperature").value);
  const humidity = parseFloat(document.getElementById("humidity").value);
  const rainfall = parseFloat(document.getElementById("rainfall").value);
  const lastDate = document.getElementById("lastIrrigation").value;

  // 2. Validate inputs
  if (!crop || !soil || !moisture || !lastDate) {
    showMessage("irrigationMessage", "Please fill in all required selections and dates.", "error");
    return;
  }

  if (isNaN(area) || area <= 0) {
    showMessage("irrigationMessage", "Please enter a valid field area greater than 0.", "error");
    return;
  }

  if (isNaN(temperature) || temperature < -5 || temperature > 55) {
    showMessage("irrigationMessage", "Please enter a valid temperature between -5°C and 55°C.", "error");
    return;
  }

  if (isNaN(humidity) || humidity < 0 || humidity > 100) {
    showMessage("irrigationMessage", "Please enter a valid humidity percentage (0% to 100%).", "error");
    return;
  }

  if (isNaN(rainfall) || rainfall < 0) {
    showMessage("irrigationMessage", "Recent rainfall cannot be negative.", "error");
    return;
  }

  // Calculate days since last irrigation
  const todayDate = new Date();
  const prevDate = new Date(lastDate);
  const diffTime = todayDate.setHours(0, 0, 0, 0) - prevDate.setHours(0, 0, 0, 0);
  const daysSince = Math.max(0, Math.round(diffTime / (1000 * 60 * 60 * 24)));

  // 3. Apply transparent rule-based assessment
  const result = evaluateIrrigationRules({
    crop: crop,
    soil: soil,
    moisture: moisture,
    temperature: temperature,
    humidity: humidity,
    rainfall: rainfall,
    daysSince: daysSince
  });

  // 4. Display result card
  document.getElementById("resultPlaceholder").classList.add("d-none");
  document.getElementById("resultContent").classList.remove("d-none");

  document.getElementById("resAssessmentTitle").textContent = result.assessment;
  document.getElementById("resNextAction").textContent = "Suggested Action: " + result.nextAction;
  document.getElementById("resCrop").textContent = crop;
  document.getElementById("resArea").textContent = area + " " + areaUnit;
  document.getElementById("resSoil").textContent = soil + " Soil (" + moisture + " Moisture)";
  document.getElementById("resLastDate").textContent = lastDate + " (" + daysSince + " day(s) ago)";
  document.getElementById("resWeather").textContent =
    temperature + "°C | " + humidity + "% Humidity | " + rainfall + " mm Rainfall";
  document.getElementById("resExplanation").textContent = result.explanation;

  showMessage("irrigationMessage", "Irrigation analysis completed successfully.", "success");
}

function evaluateIrrigationRules(data) {
  let assessment = "";
  let nextAction = "";
  const reasons = [];

  // Rule 1: High soil moisture or significant recent rainfall -> delay irrigation
  if (data.moisture === "High") {
    assessment = "Delay Irrigation — Soil Moisture Is High";
    nextAction = "Avoid unnecessary irrigation right now and recheck the field in 2–3 days.";
    reasons.push("Soil moisture is already high, so adding water may cause waterlogging.");
  } else if (data.rainfall >= 20) {
    assessment = "Delay Irrigation — Significant Recent Rainfall";
    nextAction = "Hold off on irrigation and check top-soil moisture after 48 hours.";
    reasons.push("Recent rainfall (" + data.rainfall + " mm) has already supplied natural moisture.");
  } else if (data.moisture === "Low" && (data.temperature >= 30 || data.daysSince >= 7)) {
    assessment = "Irrigation Recommended Soon";
    nextAction = "Plan to irrigate this field soon, preferably during early morning or evening.";
    reasons.push("Low soil moisture combined with warm weather (" + data.temperature + "°C) or " + data.daysSince + " days since last watering increases crop water stress.");
  } else if (data.moisture === "Low") {
    assessment = "Irrigation May Be Needed Soon";
    nextAction = "Inspect crop leaves and soil depth; prepare for irrigation within 1–2 days.";
    reasons.push("Soil moisture is low, even though weather stress is moderate.");
  } else {
    // Medium soil moisture
    if (data.temperature >= 35 && data.humidity < 40 && data.rainfall < 5) {
      assessment = "Monitor Closely — Irrigation Likely Needed Soon";
      nextAction = "Check soil moisture again tomorrow; hot and dry air speeds up evaporation.";
      reasons.push("Medium moisture can drop quickly under high heat (" + data.temperature + "°C) and low humidity (" + data.humidity + "%).");
    } else {
      assessment = "Monitor Field Conditions";
      nextAction = "No immediate irrigation needed; continue checking moisture every 2 days.";
      reasons.push("Medium soil moisture and current weather conditions appear balanced for now.");
    }
  }

  // Rule 2: Soil type educational note
  if (data.soil === "Sandy") {
    reasons.push("Sandy soil drains water quickly and holds less moisture, so it needs closer monitoring.");
  } else if (data.soil === "Clay") {
    reasons.push("Clay soil retains moisture longer, so avoid over-watering to prevent root suffocation.");
  } else {
    reasons.push("Loamy soil provides good water retention and drainage balance.");
  }

  // Rule 3: Crop-specific educational note
  if (data.crop === "Wheat") {
    reasons.push("For Wheat, timely moisture is especially important during crown root initiation and grain filling.");
  } else if (data.crop === "Cotton") {
    reasons.push("For Cotton, avoid waterlogging while preventing drought stress during flowering and boll formation.");
  } else if (data.crop === "Maize") {
    reasons.push("For Maize, consistent moisture is critical around tasseling and silking stages.");
  }

  return {
    assessment: assessment,
    nextAction: nextAction,
    explanation: reasons.join(" ")
  };
}

function resetIrrigationForm() {
  document.getElementById("irrigationForm").reset();
  document.getElementById("resultContent").classList.add("d-none");
  document.getElementById("resultPlaceholder").classList.remove("d-none");
  document.getElementById("irrigationMessage").innerHTML = "";
}
