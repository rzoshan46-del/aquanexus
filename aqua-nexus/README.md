# Aqua Nexus

A static, multi-page water sustainability prototype focused on Bengaluru. The site brings water-themed dashboards, a ward map, a household usage calculator, an advisory chatbot, complaints and account pages into one interface. Treat displayed metrics and advice as prototype content unless their data source is verified.

## Run locally

Open `aqua-nexus/index.html` in a browser. For deployment, publish the `aqua-nexus/` directory as a static site. There is no build command in this repository.

## Project structure

```text
aqua-nexus/
├── index.html          # Landing page
├── dashboard.html      # Water intelligence dashboard
├── map.html            # Ward map
├── calculator.html     # Water-use calculator
├── chatbot.html        # Water advisory interface
├── complaints.html     # Complaint pages
├── about.html
├── login.html
├── profile.html
├── notifications.html
├── css/
│   ├── main.css
│   └── features.css
├── js/
│   ├── main.js
│   ├── data.js
│   ├── auth.js
│   ├── alerts.js
│   └── lang.js
└── netlify.toml         # Static hosting configuration
```

## Notes

- The pages use HTML, CSS and browser-side JavaScript.
- Verify that any figures, sources or AI services shown by the interface are connected and current before relying on them.
- Keep API credentials out of public browser code and Git history.