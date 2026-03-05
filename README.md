# Fertilizer Spreader Control — Farming Machine Simulator

A web-based interface that simulates controlling a farming machine (fertilizer spreader). Features a sage-themed UI with gauges, charts, and interactive controls.

## Features

- **Machine Status Panel** — Speed, application rate (kg/ha), tank level, GPS status
- **Controls** — Increase/decrease application rate, start/stop spreading, auto/manual mode
- **Warnings** — Low tank level, sensor error, GPS lost
- **Application Rate Chart** — Live line chart showing rate over time

## Tech Stack

- React 19 + Vite
- Recharts for charts
- Simulated JSON API (no backend required)

## Development

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. Push the project to GitHub
2. Import the repo in [Vercel](https://vercel.com)
3. Vercel auto-detects Vite — no config needed
4. Deploy

Or use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## Project Structure

```
src/
├── api/machineApi.js    # Simulated API
├── components/
│   ├── StatusPanel.jsx  # Gauges for speed, rate, tank
│   ├── Controls.jsx     # Buttons and toggles
│   ├── Warnings.jsx     # Alert messages
│   └── ApplicationChart.jsx  # Line chart
└── App.jsx
```
