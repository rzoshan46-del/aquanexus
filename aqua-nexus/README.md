# Aqua Nexus 💧

**AI-powered water intelligence platform for Bangalore**
Built for Aavishkar Pravah 2.0 — 24-Hour Generative AI Hackathon
Team #100 · Environment Domain

---

## 🚀 Deploy to Netlify in 60 seconds

1. Go to [netlify.com](https://netlify.com) and sign up (free)
2. Click **"Add new site" → "Deploy manually"**
3. Drag and drop the entire `aqua-nexus` folder onto the Netlify drop zone
4. Done — your site is live at a `.netlify.app` URL instantly

---

## 🤖 Enable Real AI (Chatbot)

1. Get an Anthropic API key at [console.anthropic.com](https://console.anthropic.com)
2. Open the chatbot page on your deployed site
3. Enter the API key in the yellow notice bar at the top of the chat
4. The key is stored locally in the browser — never sent to any server

---

## 📁 File Structure

```
aqua-nexus/
├── index.html          ← Homepage
├── dashboard.html      ← Live water data dashboard
├── map.html            ← Interactive Bangalore zone map
├── chatbot.html        ← AI Water Advisor
├── about.html          ← Problem statement, policy, data sources
├── netlify.toml        ← Netlify config (headers, redirects)
├── css/
│   └── main.css        ← All styles
└── js/
    ├── lang.js         ← English/Kannada toggle
    ├── alerts.js       ← Live alert ticker
    ├── data.js         ← Bangalore water zone data
    └── main.js         ← Nav, animations, counters
```

---

## 🌐 Features

- **Dashboard** — Real-time supply/demand/quality metrics for 8 BBMP zones
- **Zone Map** — Interactive Leaflet map with stress-level markers for all zones
- **AI Chatbot** — Powered by Claude (Anthropic), Bangalore water expert
- **Bilingual** — Full English + ಕನ್ನಡ toggle on every page
- **Live Alerts** — Rotating ticker with BWSSB-style alerts
- **Policy** — BWSSB tariffs, conservation mandates, emergency contacts

---

## 🔧 Customisation

- Update zone data in `js/data.js`
- Add more alert messages in `js/alerts.js`
- Change AI system prompt in `chatbot.html` → `SYSTEM_PROMPT` constant
- Colors and fonts in `css/main.css` → `:root` variables

---

## 📊 Data Sources

- BWSSB public records (bwssb.karnataka.gov.in)
- BBMP ward data
- KRS Dam / CWC reservoir data
- CPCB water quality reports
- OpenStreetMap (map tiles)

> Dashboard values are simulated from public records for the hackathon demo.
> Production: connect to BWSSB live API when available.

---

**Emergency: BWSSB Helpline 1916**
