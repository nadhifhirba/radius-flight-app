# Radius — Flight Discovery for the Modern Traveler ✈️
© 2024 NHADesign. All Rights Reserved.

Radius is a "Reverse Search" flight discovery engine designed to help travelers find their next destination based on budget and vibes, rather than just dates and destination names.

![Radius Header](https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop)

## ✨ Features

- **Budget-First Discovery**: Specify your maximum budget and see every possible destination you can fly to.
- **Real Live Fares**: the API reads Google Flights shopping results through the `flights` Python package, caches them in Redis, and labels the rest as samples.
- **Interactive Budget Map**: Explore destinations globally on an interactive map with color-coded price markers.
- **Smart Math Badges**:
  - **Deal Meter**: compares this search's prices with each other; it is not a historical-price claim.
  - **Trip Est**: shows the returned fare plus a hotel estimate; round-trip prices are marked as estimates.
- **Hidden Gem Alerts**: Highlights under-the-radar destinations that offer incredible value.
- **Night Flight (Dark Mode)**: Refined dark theme for nocturnal travelers with high-contrast accessibility.
- **Search Persistence**: Automatically remembers your recent journeys for quick re-entry.
- **Google Sign-In Ready**: Integrated authentication flow for personalized experiences.
- **Domestic Toggle**: One-click filtering for travelers wanting to explore their own backyard.

## 🛠 Tech Stack

- **Frontend**: Vanilla JavaScript (ES6+), HTML5, CSS3.
- **UI Architecture**: Tailwind CSS
- **Maps**: Leaflet.js
- **Icons**: Lucide Icons
- **Backend API**: Google Flights shopping results scraped by a Vercel Python function (`flights`), with Upstash Redis caching
- **Deployment**: Vercel (the Netlify config is not the live target)


## 📖 Documentation

- [Deployment Guide](./docs/DEPLOYMENT_GUIDE.md): legacy Netlify/Amadeus notes; the live app runs on Vercel with a Python function.
- [Update Guide](./docs/UPDATE_GUIDE.md): How to keep the app and its data fresh.

## 📄 License


This project is proprietary. All rights are reserved by **NHADesign (Nadhif Hirba)**. Unauthorized use, reproduction, or distribution of this code, design, or brand is strictly prohibited. See the [LICENSE](./LICENSE) file for more details.

---

Consciously Designed by NHADesign.
Live search runs on Vercel and Google Flights data. No Amadeus key is used.
