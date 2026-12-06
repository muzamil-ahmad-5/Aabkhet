# AabKhet – Smart Irrigation & Water Management System

**Tagline:** *"Smart Water Management for Better Farming."*

AabKhet is a beginner-friendly, web-based agricultural decision-support application designed for small and medium-sized farmers in Punjab, Pakistan. It was built as a first-semester university ICT project using clean **HTML5**, **CSS3**, **Bootstrap 5**, **Chart.js**, and **Vanilla JavaScript** with **Browser Local Storage**.

---

## Features Included

1. **Homepage (`index.html`)**: Project introduction, platform overview cards, features showcase, 4-step workflow, supported Punjab crops, and English / اردو language toggle.
2. **Farm Water Dashboard (`pages/dashboard.html`)**: Summary cards, interactive Chart.js charts (Water Consumption & Crop Distribution), recent activities, and recent records. Clearly distinguishes initial sample demo data from user-saved Local Storage records.
3. **Smart Irrigation Calculator (`pages/irrigation.html`)**: Rule-based educational irrigation assessment considering crop type (Wheat, Cotton, Maize), soil type (Sandy, Clay, Loamy), field area, soil moisture, last irrigation date, and manual weather inputs (API-ready structure).
4. **Agricultural Unit Converter (`pages/converter.html`)**: Converts Land (Acres, Hectares, Kanal, Marla using `1 Acre = 8 Kanal`, `1 Kanal = 20 Marla`), Length, Water Volume, and Weight with Swap and Clear actions.
5. **Crop Information (`pages/crops.html`)**: Detailed cards for Wheat, Cotton, and Maize with expandable **Read More** growth-stage irrigation tips.
6. **Agriculture Quiz (`pages/quiz.html`)**: 10 interactive multiple-choice questions with instant explanations, progress tracking, score calculation, and restart option.
7. **Water Usage Tracker (`pages/water-tracker.html`)**: Add and delete irrigation logs saved in Browser Local Storage, automatically calculating total consumption, activity count, average water per activity, and updating the Dashboard.

---

## Project Structure

```text
AabKhet/
├── index.html
├── README.md
├── pages/
│   ├── dashboard.html
│   ├── irrigation.html
│   ├── converter.html
│   ├── crops.html
│   ├── quiz.html
│   └── water-tracker.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── irrigation.js
│   ├── converter.js
│   ├── quiz.js
│   └── tracker.js
└── assets/
    └── images/
        ├── hero-farm.jpg
        ├── wheat.jpg
        ├── cotton.jpg
        └── maize.jpg
```

---

## How to Run with VS Code & Live Server

1. Open **Visual Studio Code**.
2. Click **File > Open Folder...** and select the `AabKhet` folder.
3. Install the **Live Server** extension (by Ritwick Dey) from the VS Code Extensions marketplace if it is not already installed.
4. Open `index.html` in VS Code.
5. Click **Go Live** at the bottom-right status bar (or right-click `index.html` and select **Open with Live Server**).
6. Your default web browser will open the site automatically (for example at `http://127.0.0.1:5500/index.html`).

> **Note:** An active internet connection is recommended so CDN libraries (Bootstrap 5, Font Awesome, Google Fonts, and Chart.js) load properly.
