# Atmosphere — Premium Weather Intelligence Dashboard

Atmosphere is a production-grade, highly responsive Weather Intelligence Dashboard designed to feel like a modern SaaS product. Built with **React 19 + TypeScript + Vite + Zustand + Tailwind CSS + Framer Motion**, this project demonstrates clean architecture, robust state management, and high-fidelity UX/UI design.

---

## 🌟 Key Features

- 🌤️ **Real-time Weather Intelligence**: Comprehensive metrics including temperature, feels like, cloudiness, humidity, visibility, pressure, wind speed, and direction.
- 📆 **5-Day Grouped Forecast**: Aggregated predictive model showing average conditions, min/max temps, and humidity indicators for the next 5 days.
- ⏰ **12-Hour Micro-Forecast**: Scrollable horizontal hourly list depicting localized wind, condition icons, and precise temperature changes.
- 📈 **Visual Analytics**: Interactive temperature trends plotted with smooth gradients using **Recharts**.
- 📍 **Smart Geolocation**: One-click weather detection for current coordinates via the HTML5 Geolocation API.
- 🎤 **Voice Search**: Hands-free voice recognition support using the browser Web Speech API.
- ⭐ **Pinned Favorites & History**: Save up to 5 recent searches and pin favorite cities for quick navigation (saved in local storage).
- 🌓 **Dynamic Theme System**: Sleek Light Mode and Dark Mode support, complete with custom glassmorphism panels.
- 🎨 **Contextual Gradients**: Responsive background layers that slowly transition color palettes matching current weather conditions (e.g., Clear Sky, Rain, Mist, Thunderstorm).
- ⌛ **High Fidelity Skeletons**: Tailored loading shimmers (never a blank screen) with graceful transition timings.
- 🛡️ **Defensive Error Handling**: Comprehensive handlers for offline states, invalid input, timeout thresholds, and rate limits.

---

## 📁 Project Folder Structure

```
weather-app/
├── src/
│   ├── assets/              # Static media assets
│   ├── components/          # Reusable presentation and utility components
│   │   ├── SearchBar.tsx         # Search form with Speach API and GeoLocation
│   │   ├── WeatherCard.tsx       # Core current temperature card
│   │   ├── ForecastCard.tsx      # 5-day daily forecast summaries
│   │   ├── WeatherDetails.tsx    # Grid of weather metrics (wind, humidity, AQI)
│   │   ├── HourlyForecast.tsx    # Horizontally scrollable hourly items
│   │   ├── WeatherChart.tsx      # Recharts temperature trend area chart
│   │   ├── SunriseSunset.tsx     # Custom SVG solar cycle arc visualization
│   │   ├── RecentSearches.tsx    # Recently visited city chips
│   │   ├── FavoriteCities.tsx    # User's pinned city bookmarks
│   │   ├── Skeleton.tsx          # Shimmer loader screens
│   │   ├── ErrorState.tsx        # Styled error page with retry triggers
│   │   ├── EmptyState.tsx        # Welcome screen with suggestions
│   │   ├── ThemeToggle.tsx       # Animated theme switch
│   │   ├── UnitToggle.tsx        # Celsius/Fahrenheit toggle
│   │   ├── Navbar.tsx            # Sticky header containing site settings
│   │   └── Footer.tsx            # Technical info footer
│   ├── hooks/               # Custom React Hooks
│   │   ├── useWeather.ts         # Facade interfacing Zustand store
│   │   └── useGeolocation.ts     # HTML5 Geolocation coordinator
│   ├── layouts/             # Page layouts
│   │   └── MainLayout.tsx        # Responsive grid layout with header/footer
│   ├── pages/               # Routing pages
│   │   └── Home.tsx              # Main dashboard view orchestrator
│   ├── services/            # API Services
│   │   └── weatherApi.ts         # Axios client config with retry/error handlers
│   ├── store/               # Global State Management
│   │   └── weatherStore.ts       # Zustand store with storage sync
│   ├── styles/              # Global CSS & Tailwind configs
│   │   └── index.css             # Tailwind base styles and custom utilities
│   ├── types/               # TypeScript Definitions
│   │   └── weather.ts            # Type definitions for API & stores
│   ├── utils/               # Constants and helper modules
│   │   ├── constants.ts          # Default values, keys, and endpoints
│   │   ├── helpers.ts            # Unit converters, formatting, mapping
│   │   └── storage.ts            # LocalStorage wrapper functions
│   ├── App.tsx              # App Root setup
│   ├── main.tsx             # DOM bootloader
│   └── vite-env.d.ts        # Custom type references
├── .env.example             # Template for local environment configs
├── .eslintrc.json           # Linter rules configuration
├── prettier.config.js       # Prettier formatting configuration
├── tailwind.config.js       # Tailwind CSS properties
├── postcss.config.js        # PostCSS build configs
├── tsconfig.json            # TypeScript configurations
├── vite.config.ts           # Vite server parameters
└── package.json             # NPM dependencies & task runners
```

---

## 🛠️ Local Installation & Development

### 1. Prerequisites
- **Node.js** (v18.x or above recommended)
- **NPM** (v9.x or above)

### 2. Clone and Setup
Navigate to the project directory and install the packages:
```bash
# Install dependencies
npm install
```

### 3. OpenWeather API Setup
1. Visit [OpenWeatherMap API](https://openweathermap.org/api) and register for a free account.
2. Generate an API Key (Current weather + 5-day forecast plan).
3. Create a `.env` file in the root folder using `.env.example` as a reference:
```bash
cp .env.example .env
```
4. Paste your key:
```env
VITE_OPENWEATHER_API_KEY=your_actual_api_key_here
```

### 4. Running the Dev Server
Run the local dev compiler:
```bash
npm run dev
```
The application will launch on your default browser at `http://localhost:3000`.

### 5. Running Tests
Execute the unit testing suit powered by **Vitest**:
```bash
# Run once
npm run test

# Run in watch mode
npm run test:watch
```

---

## 🚀 Deployment Instructions

### Deploying to Vercel
Atmosphere is pre-configured for instant deployment on Vercel:
1. Install Vercel CLI globally or use the dashboard:
   ```bash
   npm i -g vercel
   vercel
   ```
2. Link the repository, select default settings, and ensure you add the environment variable `VITE_OPENWEATHER_API_KEY` under the Project Settings section in the Vercel dashboard.

### Deploying to Netlify
To deploy manually on Netlify:
1. Build the production build:
   ```bash
   npm run build
   ```
2. Deploy the `dist/` directory via the Netlify Drag-and-Drop builder or link your git provider.
3. In Netlify's **Environment Variables** settings, declare `VITE_OPENWEATHER_API_KEY`.

---

## 🤖 AI Usage Log

This project was built from scratch in pairing sessions with **Antigravity**, a coding assistant designed by Google DeepMind.
- Scaffolding planning, CSS utilities, and custom solar arc SVGs were designed with AI assistance to ensure strict SOLID compliance.
- Responsive tests and error tolerance logic were validated incrementally via the assistant.
