# BiteDash - Premium Food Delivery Web Application UI (Day 20)

Welcome to **BiteDash**, a high-fidelity, modern, and visually stunning Food Delivery web application UI. This project represents **Day 20** of the **30 Days of Web Development Challenge**. 

BiteDash is built on top of **React** and **Vite** using a custom **Vanilla CSS** design system. It features rich glassmorphism styling, clean category filters, modular menus, interactive cart additions, and a live simulated delivery tracking dashboard.

---

## ✨ Features

- **🍔 Interactive Cuisines Filtering:** Horizontal scroll category capsule navigation matching specific cuisine classes (Burgers, Pizza, Asian, Healthy, Desserts, Indian).
- **⭐ Smart Search & Sort:** Dynamically search for dishes, cuisines, or restaurant tags, and sort places by rating, speed, or distance.
- **🏷️ Vegetarian Filter Mode:** Fast veg/non-veg toggle button featuring custom HSL animations.
- **⚙️ Custom Portion Options & Toppings:** Fully customizable menu modifiers (portion sizes, extra toppings/sauces) with automatic price calculators.
- **🛍️ Glassmorphic Slide-Out Cart:** Side drawer detailing shopping basket products, dynamic quantities, and price summaries (subtotal, delivery fee, GST tax). Integrates modern CSS `@starting-style` transitions.
- **💳 Multi-Column Checkout Form:** Full billing validation form supporting credit card numbers, Apple Pay, and Cash on Delivery mock configurations.
- **📍 Live Order tracking & Driver GPS Simulation:** Visual order timeline status (Placed ➔ Cooking ➔ Transit ➔ Arrived) alongside a customized SVG map showing the delivery bike moving in real-time.
- **🌓 Adaptive Theme Modes:** Seamless light/dark mode toggling matching system settings.

---

## 🛠️ Technology Stack

- **Core Library:** [React 19](https://react.dev/)
- **Bundler / Tooling:** [Vite 8](https://vite.dev/)
- **Icons Library:** [Lucide React](https://lucide.dev/)
- **Styling:** Custom Vanilla CSS utilizing:
  - HSL custom color tokens
  - Backdrop blur filters (Glassmorphism)
  - CSS `@starting-style` and `transition-behavior: allow-discrete` for modern entry-exit animations
  - Responsive Grid and Flexbox layouts
  - Custom scrollbars

---

## 📂 Project Structure

```text
DAY20 -- FOOD APP/
├── index.html            # Main entry template with custom SEO tags & Fonts
├── package.json          # Node dependencies & Vite compilation scripts
├── vite.config.js        # React plugin configs
├── README.md             # Project documentation
└── src/
    ├── main.jsx          # Mounts React strict-mode wrapper
    ├── App.jsx           # CONDITIONAL view router shell & footer
    ├── App.css           # App layout constraints & footer styles
    ├── index.css         # Foundational design system, typography, & HSL tokens
    ├── context/
    │   └── AppContext.jsx # Global Provider (Cart actions, order state, & driver GPS)
    ├── components/
    │   ├── Header.jsx         # Search, location selectors, theme toggler, & cart badge
    │   ├── Header.css         # Sticky navigation navbar styling
    │   ├── CategoryFilters.jsx# Horizontal category filters slider
    │   ├── CategoryFilters.css# Custom scrollbar-free active filters styling
    │   ├── RestaurantCard.jsx # Premium grids restaurant items layout
    │   ├── RestaurantCard.css # Media zoom transformations & ratings badges
    │   ├── CartOverlay.jsx    # Slide-out basket panel
    │   └── CartOverlay.css    # Discrete animation slide-drawer transitions
    └── views/
        ├── Dashboard.jsx      # Promo banner, grids listing & search controllers
        ├── Dashboard.css      # Floating bubble styling & veg checkbox toggles
        ├── RestaurantDetail.jsx# Detailed categorised menus & customisation popups
        ├── RestaurantDetail.css# Modal overlays & radio portion layouts
        ├── Checkout.jsx       # Address fields validations & payment choices
        ├── Checkout.css       # Layout cards split column displays
        ├── OrderStatus.jsx    # Live progress checklists & custom SVG canvas map
        └── OrderStatus.css    # Pulsing marker rings & rider profiles
```

---

## 🚀 Getting Started

To launch the project locally, follow these steps:

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Navigate to the project directory:
   ```bash
   cd "DAY20 -- FOOD APP"
   ```

2. Install the package dependencies:
   ```bash
   npm install
   ```

3. Start the local development server:
   ```bash
   npm run dev
   ```

4. Open the displayed local address in your browser (usually `http://localhost:5173` or `http://localhost:5174`).

---

## 🧑‍💻 Usage Guide

1. **Browse:** On the home dashboard, use the search bar or tap category tags (e.g. *Pizza*) to filter available places.
2. **Add & Customize:** Tap any restaurant card to view its menu. Select a dish, choose portion sizes/extras in the customization modal, and add it to your basket.
3. **Review Cart:** Tap the cart bag icon at the top right to verify your items and pricing breakdown.
4. **Checkout:** Click "Proceed to Checkout", fill in delivery details, choose a payment method, and place the order.
5. **Track:** Watch the Order Status screen update automatically as the rider (simulated on the SVG map) delivers your hot meal!
