
# Atomity Cloud Optimization – Frontend Challenge

## Overview

This project implements a feature section inspired by Atomity’s cloud optimization UI.
It shows how different cloud providers connect to a dashboard that displays resource usage such as CPU, GPU, RAM, and Network.

The section includes animations, a responsive layout, and live data fetching.

---

## Tech Stack

* React (Vite)
* Tailwind CSS
* Framer Motion
* TanStack React Query

---

## What the Feature Does

The section has three main parts:

**Cloud Providers**
Displays AWS, Azure, and Google Cloud nodes.

**Connection Lines**
Animated SVG lines connect the providers to the dashboard to represent data flow.

**Resource Dashboard**
A card that shows system metrics with animated progress bars.

Metrics displayed:

* CPU
* GPU
* RAM
* Network

The data is fetched from a mock API using React Query.

---

## Animations

When the user scrolls to the section:

1. Cloud nodes appear with a staggered animation.
2. Connection lines draw from left to right.
3. The dashboard card slides in.
4. Progress bars animate and values count up.

---

## Responsive Behavior

**Desktop**

* Cloud nodes on the left
* Dashboard on the right
* Connection lines visible

**Mobile**

* Nodes stack vertically
* Dashboard appears below
* Connection lines are hidden

---

## Project Structure

```
src
 ├ components
 │   ├ AnimatedBar.jsx
 │   ├ CloudNode.jsx
 │   ├ ConnectionLines.jsx
 │   ├ FeatureSection.jsx
 │   └ MetricsCard.jsx
 │
 ├ hooks
 │   └ useMetrics.js
 │
 ├ tokens
 │   └ tokens.js
 │
 ├ App.jsx
 ├ main.jsx
 └ index.css
```

---

## Running the Project

Install dependencies:

```
npm install
```

Start the development server:

```
npm run dev
```

Build the project:

```
npm run build
```

---

## Notes

The focus of this implementation was to keep the code simple, readable, and component-based while adding smooth animations and a responsive layout.
=======
# Atomity-Forntend
>>>>>>> 2ba0290b1da5d22be74bd234e4182122b60e7e76
