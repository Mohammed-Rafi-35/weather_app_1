# Weather App

A production-grade, full-stack weather application built with Next.js. It fetches real-time weather data and 5-day forecasts from the OpenWeather API, processes everything on the backend, and delivers a clean, responsive, and dynamic UI to the user.

---

## What Is This Project?

This is a full-stack weather dashboard that allows users to search for any city in the world and instantly view comprehensive weather information — current conditions, atmospheric metrics, wind data, solar times, and a 5-day forecast — all presented in a modern, responsive interface.

The application is engineered with a backend-first philosophy. The Next.js API route acts as a data intelligence layer: it fetches raw data from OpenWeather, transforms and normalises it, and delivers a clean, structured JSON response to the frontend. The frontend is purely responsible for rendering — it performs no raw data processing.

---

## What Does It Do?

- Displays real-time current weather for any city worldwide
- Shows a 5-day / 3-hour interval forecast as scrollable cards
- Detects the user's location via the browser Geolocation API (opt-in, button-triggered)
- Supports temperature unit toggle between °C and °F
- Switches between dark and light themes, persisted across sessions
- Adapts the background gradient dynamically based on the current weather condition
- Shows skeleton loading placeholders while data is being fetched
- Caches the last successful response in localStorage for offline resilience
- Prevents redundant API calls for duplicate city searches
- Displays structured error messages with a retry action

---

## How the Project Works

### Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                     User's Browser                      │
│                                                         │
│   ┌─────────────┐        ┌──────────────────────────┐   │
│   │  React UI   │◄──────►│  Next.js Frontend Pages  │   │
│   │ (Components)│        │     /pages/index.js      │   │
│   └─────────────┘        └────────────┬─────────────┘   │
└────────────────────────────────────── │ ────────────────┘
                                        │ fetch /api/weather?city=...
                                        ▼
┌─────────────────────────────────────────────────────────┐
│               Next.js API Route (Backend)               │
│                  /pages/api/weather.js                  │
│                                                         │
│   1. Validate input (city name or lat/lon)              │
│   2. Call OpenWeather in parallel (Promise.all)         │
│   3. Transform + normalise raw response                 │
│   4. Return structured JSON                             │
└──────────────┬──────────────────────────────────────────┘
               │
               │  Two parallel HTTPS requests
               ▼
┌─────────────────────────────────────────────────────────┐
│                   OpenWeather API                       │
│                                                         │
│   GET /data/2.5/weather   →  Current weather           │
│   GET /data/2.5/forecast  →  5-day / 3-hour forecast   │
└─────────────────────────────────────────────────────────┘
```

### Data Flow — Step by Step

```
User types city / clicks "My Location"
            │
            ▼
    SearchBar triggers onSearch / onGeolocate
            │
            ▼
    index.js calls /api/weather?city=... or ?lat=&lon=
            │
            ▼
    API Route validates parameters
            │
            ▼
    weatherService.js fires Promise.all([
        fetchCurrentWeather(),
        fetchForecast()
    ])
            │
            ▼
    transformData() extracts, normalises, converts units
            │
            ▼
    Structured JSON returned to frontend
            │
            ▼
    React state updated → Components re-render
            │
            ▼
    Weather dashboard displayed to user
```

### Backend Design Pattern

```
Controller Layer   →   /pages/api/weather.js
      │
Service Layer      →   /services/weatherService.js
      │
Transformation     →   transformData() inside weather.js
      │
Utility Layer      →   /utils/converters.js
                       /utils/formatters.js
```

### Frontend Component Tree

```
pages/index.js  (state owner)
├── Header
│   ├── UnitToggle
│   └── ThemeToggle
├── SearchBar
├── SkeletonLoader          (shown while loading)
├── ErrorMessage            (shown on error)
└── [weather data]
    ├── WeatherCard         (temperature, icon, condition)
    ├── InfoCard × 3        (feels like, humidity, pressure, visibility, cloudiness)
    ├── WindCard            (speed + animated direction arrow)
    ├── SunCard             (sunrise / sunset)
    └── ForecastSection
        └── ForecastCard × n
```

---

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| Framework | Next.js 14 | Full-stack React framework — handles both frontend pages and backend API routes |
| UI Library | React 18 | Component-based UI with hooks for state and side effects |
| Styling | Tailwind CSS 3 | Utility-first CSS with custom design tokens, dark mode, and responsive breakpoints |
| Backend | Next.js API Routes | Serverless functions acting as a secure middleware layer |
| External API | OpenWeather API | Provides current weather and 5-day forecast data |
| Environment | `.env.local` | Securely stores the API key — never exposed to the client |
| Deployment | Vercel | Zero-config deployment for Next.js applications |

---

## API Workflow

### Endpoints Used

| OpenWeather Endpoint | Purpose |
|---|---|
| `GET /data/2.5/weather?q={city}` | Current weather by city name |
| `GET /data/2.5/weather?lat={lat}&lon={lon}` | Current weather by coordinates |
| `GET /data/2.5/forecast?q={city}` | 5-day forecast by city name |
| `GET /data/2.5/forecast?lat={lat}&lon={lon}` | 5-day forecast by coordinates |

### Internal API Route

```
GET /api/weather?city={city_name}
GET /api/weather?lat={latitude}&lon={longitude}
```

### Request → Response Flow

```
Frontend Request
GET /api/weather?city=London
        │
        ▼
┌───────────────────────────────────────────┐
│  Validation                               │
│  • city present OR lat+lon present?       │
│  • If neither → 400 Bad Request           │
└───────────────────┬───────────────────────┘
                    │
                    ▼
┌───────────────────────────────────────────┐
│  Parallel API Calls (Promise.all)         │
│                                           │
│  weatherService.fetchCurrentWeather()     │
│  weatherService.fetchForecast()           │
└───────────────────┬───────────────────────┘
                    │
                    ▼
┌───────────────────────────────────────────┐
│  transformData()                          │
│                                           │
│  • Extract relevant fields only           │
│  • m/s  → km/h   (wind speed)            │
│  • meters → km   (visibility)            │
│  • degrees → N/NE/E... (wind direction)  │
│  • Unix timestamp → HH:MM (sunrise/set)  │
│  • Unix timestamp → readable (forecast)  │
└───────────────────┬───────────────────────┘
                    │
                    ▼
┌───────────────────────────────────────────┐
│  Structured JSON Response                 │
│                                           │
│  {                                        │
│    location: { city, country, ... }       │
│    current:  { temperature, humidity, … } │
│    atmosphere: { condition, icon, … }     │
│    wind:     { speed, direction, … }      │
│    sun:      { sunrise, sunset }          │
│    forecast: [ { dateTime, temp, … } ]    │
│  }                                        │
└───────────────────────────────────────────┘
                    │
                    ▼
        200 OK → Frontend renders
        404    → City not found
        400    → Missing parameters
        500    → API or server error
```

### API Key Security

The `OPENWEATHER_API_KEY` is stored in `.env.local` and accessed exclusively inside the Next.js API route (server-side). It is never bundled into the client-side JavaScript and is never exposed to the browser.

---

## Project Structure

```
weather_app/
├── pages/
│   ├── index.js              # Main page — state management and layout
│   ├── _app.js               # Global CSS entry point
│   └── api/
│       └── weather.js        # Backend API route — controller + transformer
│
├── components/
│   ├── Header.js             # App title, location display
│   ├── SearchBar.js          # City input, search button, geolocation button
│   ├── WeatherCard.js        # Primary temperature and condition display
│   ├── InfoCard.js           # Reusable metric card (humidity, pressure, etc.)
│   ├── WindCard.js           # Wind speed and animated direction arrow
│   ├── SunCard.js            # Sunrise and sunset times
│   ├── ForecastCard.js       # Single forecast time-slot card
│   ├── ForecastSection.js    # Scrollable / grid forecast container
│   ├── SkeletonLoader.js     # Animated skeleton placeholders
│   ├── ErrorMessage.js       # Error display with retry button
│   ├── ThemeToggle.js        # Dark / light mode toggle button
│   └── UnitToggle.js         # °C / °F toggle button
│
├── services/
│   └── weatherService.js     # OpenWeather API fetch functions
│
├── utils/
│   ├── converters.js         # Unit conversion functions
│   └── formatters.js         # Timestamp and number formatting
│
├── styles/
│   └── globals.css           # Tailwind directives + .card component class
│
├── documentation/            # Architecture and planning documents
├── .env.local                # API key (not committed)
├── .env.local.example        # Template for environment setup
├── tailwind.config.js        # Tailwind theme, dark mode, animations
├── postcss.config.js         # PostCSS configuration
└── package.json              # Dependencies and scripts
```

---

## Requirements

- **Node.js** v18 or higher
- **npm** v9 or higher
- An **OpenWeather API key** — free tier is sufficient

### Getting an OpenWeather API Key

1. Go to [https://openweathermap.org](https://openweathermap.org)
2. Create a free account
3. Navigate to **API Keys** in your account dashboard
4. Copy your default key or generate a new one
5. The free tier includes access to both the Current Weather and Forecast endpoints used by this application

---

## Setup and Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/weather-app.git
cd weather-app
```

### 2. Install Dependencies

```bash
npm install
```

This installs:
- `next` — the full-stack framework
- `react` and `react-dom` — UI library
- `tailwindcss`, `postcss`, `autoprefixer` — styling toolchain

### 3. Configure Environment Variables

Create a `.env.local` file in the project root:

```bash
cp .env.local.example .env.local
```

Open `.env.local` and add your OpenWeather API key:

```
OPENWEATHER_API_KEY=your_actual_api_key_here
```

> This file is listed in `.gitignore` and will never be committed to version control.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for Production

```bash
npm run build
npm start
```

---

## Deployment on Vercel

1. Push the repository to GitHub
2. Go to [https://vercel.com](https://vercel.com) and import the repository
3. In the Vercel project settings, add the environment variable:
   - Key: `OPENWEATHER_API_KEY`
   - Value: your API key
4. Deploy — Vercel handles everything automatically for Next.js projects

---

## Features at a Glance

| Feature | Description |
|---|---|
| City Search | Search any city worldwide by name |
| Geolocation | Optional "My Location" button uses browser GPS |
| Current Weather | Temperature, condition, high/low, weather icon |
| Atmospheric Data | Humidity, pressure, visibility, cloudiness, feels like |
| Wind Data | Speed in km/h with animated compass direction arrow |
| Solar Data | Local sunrise and sunset times |
| 5-Day Forecast | 3-hour interval cards, horizontally scrollable |
| Unit Toggle | Switch between °C and °F instantly |
| Dark / Light Mode | Theme toggle with localStorage persistence |
| Dynamic Background | Gradient changes based on weather condition |
| Skeleton Loading | Layout-matched placeholders during data fetch |
| Offline Cache | Last successful response shown if API fails |
| Error Handling | Descriptive messages with one-click retry |
| Rate Control | Prevents duplicate API calls for the same city |

---

## Environment Variables Reference

| Variable | Required | Description |
|---|---|---|
| `OPENWEATHER_API_KEY` | Yes | Your OpenWeather API key — server-side only |
| `NEXT_PUBLIC_OW_BASE_URL` | No | Override the OpenWeather base URL (defaults to `https://api.openweathermap.org/data/2.5`) |
