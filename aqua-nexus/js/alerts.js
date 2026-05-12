/* =============================================
   AQUA NEXUS — Live Alerts Ticker
   ============================================= */

const alerts = {
  en: [
    "Water supply disruption in Koramangala Ward 68 — restoration expected by 18:00 hrs today.",
    "BWSSB advisory: Cauvery Stage 5 Phase 2 supply reduced by 12% due to low reservoir levels at KRS Dam.",
    "Residents of Whitefield and Hoodi: Water tanker booking now available on the BWSSB portal.",
    "Quality alert: Elevated turbidity detected in supply zones HSR Layout, BTM Layout — boil water advisory in effect.",
    "Rainwater harvesting mandate: All buildings above 1,200 sq ft in Bangalore must comply by Dec 2025. Penalty: ₹500/month.",
    "KRS reservoir at 52.4 ft against full capacity of 124.8 ft — 42% of storage.",
    "New water ATMs installed at Shivajinagar, Rajajinagar and Vijayanagar — operational 24 hrs.",
    "BBMP Ward 83 (Jayanagar): Scheduled maintenance shutdown from 06:00–14:00 on Thursday.",
  ],
  kn: [
    "ಕೋರಮಂಗಲ ವಾರ್ಡ್ 68 ರಲ್ಲಿ ನೀರು ಸರಬರಾಜು ಅಡಚಣೆ — ಇಂದು 18:00 ಗಂಟೆಗೆ ಪುನಃಸ್ಥಾಪಿಸಲಾಗುವುದು.",
    "BWSSB ಸೂಚನೆ: KRS ಜಲಾಶಯದ ಕಡಿಮೆ ಮಟ್ಟದಿಂದ ಕಾವೇರಿ ಹಂತ 5 ಹಂತ 2 ಪೂರೈಕೆ 12% ಕಡಿಮೆಯಾಗಿದೆ.",
    "ವೈಟ್‌ಫೀಲ್ಡ್ ಮತ್ತು ಹೂಡಿ ನಿವಾಸಿಗಳು: BWSSB ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಟ್ಯಾಂಕರ್ ಬುಕ್ಕಿಂಗ್ ಲಭ್ಯ.",
    "ಗುಣಮಟ್ಟ ಎಚ್ಚರಿಕೆ: HSR ಲೇಔಟ್, BTM ಲೇಔಟ್ ನಲ್ಲಿ ಕಲುಷಿತ ನೀರು — ಕುದಿಸಿ ಬಳಸುವ ಸೂಚನೆ.",
    "KRS ಜಲಾಶಯ 124.8 ಅಡಿ ಸಂಪೂರ್ಣ ಸಾಮರ್ಥ್ಯಕ್ಕೆ ವಿರುದ್ಧ 52.4 ಅಡಿ — 42% ಸಂಗ್ರಹ.",
    "ಶಿವಾಜಿನಗರ, ರಾಜಾಜಿನಗರ ಮತ್ತು ವಿಜಯನಗರದಲ್ಲಿ ಹೊಸ ವಾಟರ್ ATM ಗಳು ಸ್ಥಾಪಿಸಲಾಗಿದೆ — 24 ಗಂಟೆ ಕಾರ್ಯಾಚರಣೆ.",
  ]
};

let alertIndex = 0;

function updateTicker() {
  const lang = localStorage.getItem('aq_lang') || 'en';
  const list = alerts[lang] || alerts.en;
  const ticker = document.getElementById('alertTicker');
  if (!ticker) return;
  ticker.style.opacity = 0;
  setTimeout(() => {
    ticker.textContent = list[alertIndex % list.length];
    ticker.style.opacity = 1;
    alertIndex++;
  }, 400);
}

document.addEventListener('DOMContentLoaded', () => {
  updateTicker();
  setInterval(updateTicker, 6000);
});
