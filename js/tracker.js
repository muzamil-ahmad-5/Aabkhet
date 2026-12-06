/* =========================================================
   AabKhet - Water Usage Tracker (tracker.js)
   Manages adding, displaying, summarizing, and deleting
   irrigation records stored in browser Local Storage.
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("waterTrackerForm");
  const clearBtn = document.getElementById("clearTrackerFormBtn");

  // Pre-fill today's date as a helpful default
  const dateInput = document.getElementById("irrigationDate");
  if (dateInput && !dateInput.value) {
    dateInput.value = new Date().toISOString().split("T")[0];
  }

  if (form) {
    form.addEventListener("submit", handleAddRecord);
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", clearTrackerForm);
  }

  renderWaterTracker();
});

function handleAddRecord(event) {
  event.preventDefault();

  const fieldName = document.getElementById("fieldName").value.trim();
  const cropName = document.getElementById("trackerCropName").value;
  const date = document.getElementById("irrigationDate").value;
  const waterLiters = parseFloat(document.getElementById("waterQuantity").value);
  const durationMinutes = parseFloat(document.getElementById("irrigationDuration").value);

  // Validate form inputs
  if (!fieldName) {
    showMessage("trackerMessage", "Please enter a field name.", "error");
    return;
  }

  if (!cropName) {
    showMessage("trackerMessage", "Please select a crop name.", "error");
    return;
  }

  if (!date) {
    showMessage("trackerMessage", "Please select an irrigation date.", "error");
    return;
  }

  if (isNaN(waterLiters) || waterLiters <= 0) {
    showMessage("trackerMessage", "Please enter a valid water quantity greater than 0 liters.", "error");
    return;
  }

  if (isNaN(durationMinutes) || durationMinutes <= 0) {
    showMessage("trackerMessage", "Please enter a valid irrigation duration greater than 0 minutes.", "error");
    return;
  }

  // Create new record object
  const newRecord = {
    id: "rec-" + Date.now(),
    fieldName: fieldName,
    cropName: cropName,
    date: date,
    waterLiters: waterLiters,
    durationMinutes: durationMinutes,
    isSample: false
  };

  // Save using shared helper in main.js
  addUserWaterRecord(newRecord);
  renderWaterTracker();
  clearTrackerFormFieldsOnly();
  showMessage("trackerMessage", "Water usage record saved to Local Storage!", "success");
}

function renderWaterTracker() {
  const records = getUserWaterRecords();
  const tbody = document.getElementById("trackerTableBody");

  // Calculate summary stats
  let totalWater = 0;
  records.forEach(function (rec) {
    totalWater += Number(rec.waterLiters) || 0;
  });

  const totalCount = records.length;
  const avgWater = totalCount > 0 ? Math.round(totalWater / totalCount) : 0;

  document.getElementById("trackerTotalWater").textContent = totalWater.toLocaleString() + " L";
  document.getElementById("trackerTotalCount").textContent = totalCount;
  document.getElementById("trackerAvgWater").textContent = avgWater.toLocaleString() + " L";

  if (!tbody) return;

  if (records.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="6" class="text-center text-muted py-4">No irrigation records saved yet. Use the form on the left to add your first record.</td></tr>';
    return;
  }

  tbody.innerHTML = records
    .map(function (rec) {
      return (
        "<tr>" +
        "<td><strong>" + escapeHtml(rec.fieldName) + "</strong></td>" +
        "<td>" + escapeHtml(rec.cropName) + "</td>" +
        "<td>" + escapeHtml(rec.date) + "</td>" +
        "<td>" + Number(rec.waterLiters).toLocaleString() + " L</td>" +
        "<td>" + Number(rec.durationMinutes) + " min</td>" +
        '<td class="text-end">' +
        '<button type="button" class="btn btn-sm btn-outline-danger delete-record-btn" data-id="' +
        escapeHtml(rec.id) +
        '" title="Delete Record"><i class="fa-solid fa-trash"></i></button>' +
        "</td>" +
        "</tr>"
      );
    })
    .join("");

  // Attach delete click handlers
  document.querySelectorAll(".delete-record-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const id = btn.getAttribute("data-id");
      deleteUserWaterRecord(id);
      renderWaterTracker();
      showMessage("trackerMessage", "Record deleted successfully.", "success");
    });
  });
}

function clearTrackerFormFieldsOnly() {
  document.getElementById("fieldName").value = "";
  document.getElementById("trackerCropName").value = "";
  document.getElementById("waterQuantity").value = "";
  document.getElementById("irrigationDuration").value = "";
  document.getElementById("irrigationDate").value = new Date().toISOString().split("T")[0];
}

function clearTrackerForm() {
  clearTrackerFormFieldsOnly();
  document.getElementById("trackerMessage").innerHTML = "";
}
