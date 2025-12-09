# 🚀 Portfolio — Personal Developer Portfolio  
Live Demo: https://anandmali.vercel.app/  
GitHub Repo: https://github.com/MaliAnand01/Portfolio

A modern, fully responsive portfolio website built using **React**, **Tailwind CSS v4**, **Lucide React Icons**, **Context API for Dark/Light Theme**, smooth **scroll animations**, and optimized for fast performance using **lazy loading** + production optimization.

---

## 🖼️ Screenshots

Here’s a preview of the portfolio website in action:

| Desktop                    | Dark Mode                  | Mobile                     |
|----------------------------|----------------------------|----------------------------|
| ![Desktop Screenshot](public/screenshots/desktop.png) | ![Dark Mode Screenshot](public/screenshots/dark.png) | ![Mobile Screenshot](public/screenshots/mobile.png) |


---

## 🌟 Features

### 🖥️ Core Sections
- **About Me** — Introduction, career goals, and profile image  
- **Projects** — Featured projects with links  
- **Skills** — Tech stack with categorized skills  
- **Resume Section** — Includes a **Download Resume** button  
- **Contact Form** — Email form with social links  

### 🎨 UI / UX Features
- 📱 **Fully Responsive** (Mobile, Tablet, Desktop)  
- 🌗 **Dark / Light Mode** using React Context  
- 🎞️ **Fade-in animations on scroll**  
- ⚡ **Lucide React Icons**  
- ✨ **Smooth scrolling and modern layout**  

### ⚙️ Technical Features
- **React Functional Components**  
- **Tailwind CSS v4 (No config file needed)**  
- **Lazy loaded components** → Faster initial load  
- **Lazy loaded images** → Optimized rendering  
- **Production Ready Build** (`npm run build`)  
- Deployed on **Vercel** with custom domain support  

---

## 🛠️ Tech Stack

| Category | Tools |
|---------|-------|
| Frontend | React, Vite |
| Styling | Tailwind CSS v4 |
| Icons | Lucide React |
| Animations
| State | React Context API |
| Deployment | Vercel |
| Optimization | Lazy loading + code splitting |

---

## ⚡ Performance Optimizations Implemented

- ✔ Lazy-loaded React components  
- ✔ Lazy-loaded images  
- ✔ Minified CSS & JavaScript using production build  
- ✔ Tree-shaking enabled via Vite  
- ✔ Removed unused imports  
- ✔ Optimized image sizes  

---

## 🧪 Local Setup Instructions

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/MaliAnand01/Portfolio.git
cd Portfolio

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Start the Development Server
```bash
npm run dev
```

> The app will typically run at [http://localhost:5173](http://localhost:5173)

---

## 🚀 Build & Deploy

To create a production build:
```bash
npm run build
```
This outputs static assets in the `dist/` directory.

You can deploy the contents of `dist/` with any static site host. This project is optimized for [Vercel](https://vercel.com/).

---

## 📁 Directory Structure

```
Portfolio/
├── public/                 # Static assets (images, favicons)
├── src/
│   ├── assets/             # Logo images, other asset files
│   ├── components/         # Navbar, SectionShell, ThemeToggle (reusable)
│   ├── context/            # ThemeContext (global state)
│   ├── hooks/              # useInView (custom hook)
│   ├── sections/           # Hero, About, Projects, Skills, Resume, Contact
│   ├── App.jsx             # App entry component
│   ├── App.css             # Global stylesheet
│   ├── index.css           # Tailwind & base styles
│   └── main.jsx            # Entry point
├── index.html              # Root HTML file
├── package.json            # NPM project metadata
├── vite.config.js          # Vite configuration
└── ...
```

---

## 🧩 Challenges & Solutions

### Challenge 1: Responsive Design

**Problem:**  
Making sure the portfolio website looks great on all devices and screen sizes.

**Solution:**  
Used [Tailwind CSS](https://tailwindcss.com/) utility classes extensively to create a fully responsive layout. All sections and components use grid and flexbox utilities, ensuring smooth adaptation from mobile to desktop.

---

### Challenge 2: Smooth Animations on Scroll

**Problem:**  
Implementing subtle reveal animations when sections enter the viewport, boosting interactivity and user experience.

**Solution:**  
Developed a custom `useInView` React hook (see `src/hooks/useInView.jsx`) that leverages the Intersection Observer API. This enables elements (like projects or skills) to animate in only when scrolled into view, with easy configuration per section.

---

### Challenge 3: Theme Switching (Light/Dark)

**Problem:**  
Allow users to toggle between light and dark modes and persist this choice across sessions.

**Solution:**  
Implemented a global ThemeContext (`src/context/ThemeContext.jsx`) that manages the UI theme. The `ThemeToggle` component lets users switch modes instantly, and the choice is saved to `localStorage` for persistence.

---

### Challenge 4: Easily Replaceable Project Data

**Problem:**  
Letting users quickly swap demo projects with their own, without deeply editing component logic.

**Solution:**  
All project data is maintained in the `projects` array inside `src/sections/Projects.jsx`. To update the portfolio, simply replace or edit these entries—no code changes are required elsewhere.

---

### Challenge 5: Fast Production Builds

**Problem:**  
Optimizing for fast loads and a small bundle size for hosting on static platforms.

**Solution:**  
Used [Vite](https://vitejs.dev/) for lightning-fast development and build tooling. The deployed site loads quickly due to efficient bundling and [tree-shaking](https://vitejs.dev/guide/features.html#tree-shaking).


---

## 👤 Author

**Anand Mali**  
[Portfolio](https://anandmali.vercel.app/) • [GitHub](https://github.com/MaliAnand01)

---

