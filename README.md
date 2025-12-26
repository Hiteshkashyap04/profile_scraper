# Multi-Platform Profile Scraper (Chrome Extension + Node.js)

This project implements a "HTML Handoff" architecture to scrape LinkedIn and Instagram profiles. It adheres to Manifest V3 guidelines by decoupling the scraping logic from the extension.

## 🚀 Architecture: "Dumb Client, Smart Server"

### 1. Chrome Extension (The Courier)
- **Responsibility:** Strictly limited to capturing the `document.documentElement.outerHTML` and the current tab URL.
- **Why?** This ensures the extension is lightweight and compliant with Chrome Web Store policies (no dynamic code execution). It acts only as a bridge.

### 2. Node.js Backend (The Processor)
- **Responsibility:** Receives the HTML payload, identifies the platform, and executes the specific scraping logic.
- **Why?** - **Maintainability:** Scraping selectors break often. Fixing them in the backend requires a simple server restart, whereas fixing them in the extension would require a new Web Store release.
    - **Power:** The backend uses `Cheerio` for robust, high-performance parsing without the overhead of a headless browser.

## 🛠 Tech Stack

- **Extension:** JavaScript (ES6), Manifest V3
- **Backend:** Node.js, Express
- **Parser:** Cheerio (Server-side jQuery implementation)

## 📂 Project Structure

```text
/multi-platform-scraper
├── /extension                # Chrome Extension (Manifest V3)
│   ├── manifest.json
│   ├── popup.html
│   ├── popup.js              # Captures HTML & POSTs to server
│   └── styles.css
│
└── /backend                  # Node.js API
    ├── server.js             # Entry point (CORS & Body Parser)
    ├── /controllers          # Scrape Controller (Routing Logic)
    └── /scrapers             # Cheerio Logic
        ├── instagram.scraper.js
        └── linkedin.scraper.js
⚙️ Setup & Installation
1. Backend Setup

cd backend
npm install
npm run dev
# Server starts on http://localhost:3000

2. Extension Setup
Open Chrome and navigate to chrome://extensions/.

Toggle Developer Mode (top right).

Click Load unpacked.

Select the extension folder from this project.

🧪 How to Test
Instagram
Navigate to any Instagram profile (e.g., https://www.instagram.com/therock/).

Wait for the page to fully load.

Open the extension popup and click "Send Page to Backend".

Logic: Uses Open Graph (OG) Meta tags to extract follower counts reliably, bypassing obfuscated class names.

LinkedIn
Navigate to a user profile (e.g., https://www.linkedin.com/in/williamhgates/).

Ensure you are logged in.

Open the extension popup and click "Send Page to Backend".

Logic: targeted CSS selectors (h1, aria-label, specific container IDs) to extract Name, Headline, and Location.

⚠️ Limitations
The user must be logged in to the respective platform.

Rate limiting is determined by the client's (browser's) access to the page, not the server.


---

### Final Project Checklist

Before you zip this up or push to GitHub, double-check your folder structure looks like this:

```text
multi-platform-scraper/
│
├── extension/          # Contains manifest.json, popup.html, popup.js, styles.css
├── backend/            # Contains package.json, server.js, controllers/, scrapers/
└── README.md           # The file we just created