# Mall of America — Interactive Cinematic Sales Deck

An ultra-premium, interactive, and highly responsive digital pitch deck created to sell prospective tenants, corporate sponsors, and event partners on the unmatched opportunities at Mall of America.

---

## 🏬 What Mall Chosen & Why?

### **Mall of America (Bloomington, Minnesota)**
We selected the iconic **Mall of America (MOA)** because it is not just a shopping center; it is a global, cultural, and economic phenomenon. As the largest mall in the United States, it provides the perfect subject for a high-end, data-driven "cinematic pitch."

**Key Factors for Selection:**
- **Unrivaled Foot Traffic**: Drawing 40 million annual visitors—surpassing major world attractions—it represents a captive, massive, and diverse audience.
- **Entertainment Ecosystem**: Combining retail with Nickelodeon Universe, SEA LIFE Aquarium, and elite dining, it blurs the line between retail and adventure.
- **Year-Round Consistency**: Its climate-controlled environment solves seasonal drops, offering an ever-active marketing stage.
- **Direct Global Access**: Just 20 minutes away from Minneapolis–Saint Paul International Airport (MSP) with direct transit integrations, it draws regional, national, and international visitors.

---

## 🛠️ Tech Stack & Design System

- **Core Framework**: **React 19 + Vite** (optimized for extremely fast, component-driven modular builds).
- **Styling**: **Tailwind CSS 3** (used to implement the high-end luxury dark-mode palette and fully custom styling tokens).
- **Animations**: **Framer Motion** (handles staggered entrances, viewport scroll trigger reveals, and responsive spring transitions).
- **Icons**: **Lucide React** (high-quality, performant, inline SVG rendering).
- **Performance**: Integrated **React.lazy** and **Suspense** to defer loading sections below the fold, resulting in highly optimized first-load speeds.

---

## 🚀 How to Run Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v20.16.x or newer recommended).

### Steps
1. Navigate to the project directory:
   ```bash
   cd mall-pitch-deck
   ```
2. Install the optimized dependencies:
   ```bash
   npm install
   ```
3. Boot up the Vite dynamic development server:
   ```bash
   npm run dev
   ```
4. Open your browser and head to **`http://localhost:5173`**.

---

## 🤖 AI Tools & Collaborators Used

This project was built collaboratively with top-tier AI engineering and design models:
- **Google Gemini (3.1 Pro & Flash)** via the **Antigravity Coding Agent**:
  - Orchestrated the complete component architecture and state design.
  - Wrote robust, clean React code with performant custom hooks (`useScrollAnimation.js`).
  - Styled the luxury aesthetic (custom glow states, glassmorphism filters, and smooth layouts) using Tailwind CSS.
- **ChatGPT & Claude**: Drafted and refined the confident, persuasive, and data-backed marketing copy.
- **Midjourney Concepting**: Inspired the premium modern aesthetic (harmonious gold and deep grey tones, high contrast dark theme, and Apple/Tesla-style minimalist UI).

---

## 🔮 What I'd Improve with More Time

Given additional time, the following upgrades would elevate this sales deck into an industry-leading pitch asset:
1. **Cinematic Hero Video**: Replace the abstract CSS gradient background in the Hero section with a looping, high-definition, muted aerial drone shot of the Mall of America and its lively rotunda.
2. **Interactive 3D Map (WebGL / Three.js)**: Integrate an interactive 3D directory of the mall's districts (Luxury, Retail, Food, Entertainment) allowing prospective tenants to visually explore spaces.
3. **CRM Integration**: Connect the reusable Modal inquiry forms to a live backend endpoint (e.g., Salesforce, HubSpot, or a serverless function) to collect and instantly route hot leads to leasing agents.
4. **Live Traffic Dashboards**: Pull real-time foot traffic data, parking availability, or regional transit arrival numbers using live APIs to prove the mall's massive activity live during a pitch.
5. **Headless CMS integration**: Sync the deck's data structures with a headless CMS (like Sanity or Contentful) so marketing managers can tweak copy or swap featured attractions without code edits.
