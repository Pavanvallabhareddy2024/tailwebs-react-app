# Tailweb Landing Page (React)

A fully responsive landing page built with a focus on layout structure, spacing consistency, and reusable UI components using React and Vite.

🔗 **Live Demo:**  
https://tailwebs-react-app.vercel.app/

---

## 📖 Overview

This project demonstrates the implementation of a modern landing page with attention to responsive design, clean code structure, and scalable styling practices.

It is designed to simulate a real-world frontend task, focusing on layout precision and maintainability rather than just visual output.

---

## ✨ Key Highlights

- Responsive design across all screen sizes
- Structured and maintainable CSS architecture
- Component-based section design (hero, features, latest, etc.)
- Clean file organization
- Fast-loading static site deployment (Vite build)

---

## 🧱 Tech Stack

- React 18
- Vite 5
- CSS3
- JavaScript (ES modules)

---

## 📁 Project Structure

```text
tailwebs-react/
│
├── index.html
├── vite.config.js
├── package.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── products.js
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── StatsSection.jsx
        ├── FeaturesSection.jsx
        ├── AboutSection.jsx
        ├── CTASection.jsx
        ├── SearchFilterBar.jsx
        ├── LatestSection.jsx
        ├── ProductCard.jsx
        ├── SupportersSection.jsx
        └── Footer.jsx
```

---

## 🚀 Getting Started

### Run Locally

```bash
git clone https://github.com/Pavanvallabhareddy2024/tailwebs-react-app.git
cd tailwebs-react-app
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

### Production Build

```bash
npm run build
npm run preview
```

---

## ℹ️ Note on Image Assets

Demo imagery is loaded from **Unsplash** URLs in component and data files. This keeps the bundle small and matches common portfolio/demo patterns. If you need fully offline or stricter network policies, you can replace those URLs with local files under `public/` and update the `src` paths accordingly.
