# Available Scripts

In the project directory, you can run:

### `npm start`

In the project directory, you can run:

### `npm start`

# React Pizza App

A responsive, dynamic React application that allows users to browse a menu of pizzas, customize their selection with specific crusts, bases, and toppings, and view real-time price updates.

## Features

* **Dynamic Menu:** Fetches pizza data dynamically from an external API.
* **Responsive Grid:** Adapts layout seamlessly for Mobile (1 col), Tablet (2 cols), and Desktop (3-4 cols).
* **Customization Engine:**
    * Select Pizza Size (Small, Medium, Large, XL).
    * Choose Crust types (e.g., Pan, Gluten Free).
    * Select Special Bases (e.g., Garlic, BBQ).
    * Add Toppings (Supports "Count as One" and "Count as Two" pricing logic).
* **Live Price Calculation:** specific logic handles base price + extras + weighted toppings.
* **UI/UX:** Built with **Tailwind CSS** for a clean, modern aesthetic with hover effects and loading states.

## 🛠️ Tech Stack

* **Frontend Library:** [React.js](https://react.dev/)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)
* **Icons:** [Lucide React](https://lucide.dev/)
* **State Management:** React Hooks (`useState`, `useEffect`)

## 📂 Folder Structure

The project is organized for scalability and maintainability:

```text
src/
├── components/
│   ├── layout/
│   │   └── Navbar.jsx           # Top navigation bar
│   ├── pizza/
│   │   ├── PizzaCard.jsx        # Individual pizza grid item
│   │   └── CustomizeModal.jsx   # Modal for customization & pricing logic
│   └── ui/
│       └── LoadingSpinner.jsx   # Loading state component
├── pages/
│   └── Home.jsx                 # Main page controller (Data fetching)
├── utils/
│   └── constants.js             # API Endpoints configuration
├── App.jsx                      # Root component
└── main.jsx                     # Entry point