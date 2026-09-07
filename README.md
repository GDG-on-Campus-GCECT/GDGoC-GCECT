<div align="center">

  <img src="src/assets/images/home/logo.png" alt="GDGoC GCECT Logo" width="120" />

  # Google Developer Groups on Campus
  ### Government College of Engineering and Ceramic Technology, Kolkata

  <p align="center">
    Empowering students to build, innovate, and grow together through Google technologies.
  </p>

  <p align="center">
    <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19.x-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" /></a>
    <a href="https://vite.dev/"><img src="https://img.shields.io/badge/Vite-7.x-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 7" /></a>
    <a href="https://getbootstrap.com/"><img src="https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white" alt="Bootstrap 5" /></a>
    <a href="https://firebase.google.com/"><img src="https://img.shields.io/badge/Firebase-Hosting-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase Hosting" /></a>
    <a href="https://github.com/GDG-on-Campus-GCECT/GDGoC-GCECT/actions"><img src="https://img.shields.io/badge/CI%2FCD-GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white" alt="CI/CD" /></a>
  </p>

  <p align="center">
    <a href="#about">About</a> •
    <a href="#features">Features</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#project-structure">Project Structure</a> •
    <a href="#contributing">Contributing</a> •
    <a href="#connect-with-us">Connect</a>
  </p>

</div>

---

## 📌 About

**Google Developer Groups on Campus (GDGoC) - GCECT** is the official student developer community at the **Government College of Engineering and Ceramic Technology**, Kolkata. 

Our mission is to bridge the gap between academic theory and industry practice. We foster peer-to-peer learning through workshops, hackathons, open-source projects, and hands-on study jams covering Cloud, Web, Android, AI/ML, and DevOps.

---

## ✨ Features

- **⚡ Blazing Fast Single Page App**: Built with React 19 and Vite 7 for near-instant page loads and seamless route transitions via React Router v7.
- **🎮 Interactive Physics-Based Animations**: Minecraft-themed draggable and floating interactive tools on the home page with physics-like momentum and collision limits.
- **📅 Events Hub**: Detailed listings of upcoming and past tech sessions, hackathons, and study jams with rich Markdown-rendered descriptions and registration links.
- **📊 Live Campaign Progressboard**: Interactive leaderboard tracking participant milestones, tier progression, and badges during community campaigns (e.g., Cloud Study Jams).
- **👥 Core Team Showcase**: Complete directory of the chapter's leads, organizers, and domain heads with links to their social and GitHub profiles.
- **📱 Fully Responsive**: Thoughtfully engineered for desktops, tablets, and smartphones using React Bootstrap and custom CSS.
- **🚀 Automated CI/CD**: Automatic build and deployment to Firebase Hosting triggered on every commit to `main`.

---

## 🛠️ Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Framework & Core** | [React 19](https://react.dev/), [Vite 7](https://vite.dev/) |
| **Routing** | [React Router v7](https://reactrouter.com/) |
| **Styling & UI** | [Bootstrap 5.3](https://getbootstrap.com/), [React-Bootstrap](https://react-bootstrap.netlify.app/), Vanilla CSS |
| **Icons & Media** | [React Icons](https://react-icons.github.io/react-icons/), [Lottie React](https://github.com/Gamote/lottie-react) |
| **Content Formatting** | [React Markdown](https://github.com/remarkjs/react-markdown) |
| **Code Quality** | [ESLint 9](https://eslint.org/) with Flat Config |
| **Deployment & Hosting** | [Firebase Hosting](https://firebase.google.com/docs/hosting), [GitHub Actions](https://github.com/features/actions) |

---

## 📁 Project Structure

```text
GDGoC-GCECT/
├── .github/
│   └── workflows/
│       └── deploy.yaml         # CI/CD deployment pipeline to Firebase Hosting
├── public/                     # Static assets served directly
├── src/
│   ├── assets/                 # SVGs, images, GIFs, and icons
│   │   ├── gifs/               # Minecraft tools and floating animations
│   │   ├── icons/              # Chapter favicons and badges
│   │   └── images/             # Team headshots, event banners, and graphics
│   ├── components/             # Modular reusable UI components
│   │   ├── common/             # EventCard, Header, Footer, navigation
│   │   ├── home/               # FloatingTool, ToolManager, hero components
│   │   └── layout/             # Master Layout wrapper with header/footer
│   ├── data/                   # Centralized JSON / JS mock and event datasets
│   │   ├── eventsData.js       # Upcoming & past events metadata
│   │   ├── progressboardData.js# Campaign tracking & tiers
│   │   └── teamData.js         # Core team member directory
│   ├── pages/                  # Top-level route pages
│   │   ├── home/               # Landing Page
│   │   ├── events/             # Events Page
│   │   ├── progressboard/      # Leaderboard / Progress Tracker
│   │   ├── team/               # Team Showcase Page
│   │   └── contactUs/          # Contact & community links
│   ├── App.jsx                 # Application entry root
│   ├── Router.jsx              # React Router v7 route definitions
│   ├── main.jsx                # DOM mount point
│   └── index.css               # Global base styling & resets
├── firebase.json               # Firebase Hosting configuration & SPA rewrites
├── .firebaserc                 # Firebase project mapping
├── index.html                  # HTML entry point
├── package.json                # Project dependencies & scripts
└── vite.config.js              # Vite bundler configuration
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js and npm installed on your system:
- **Node.js**: `v20.19.0+` or `v22.12.0+` *(recommended: Node 22)*
- **npm**: `v10+` or `v11+`

Check versions:
```bash
node -v
npm -v
```

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/GDG-on-Campus-GCECT/GDGoC-GCECT.git
   cd GDGoC-GCECT
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser to see the live application.

---

## 📜 Available Scripts

In the project directory, you can run:

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with Hot Module Replacement (HMR). |
| `npm run build` | Compiles and bundles production-ready assets into the `dist/` directory. |
| `npm run preview` | Locally serves the built `dist/` bundle for pre-deployment verification. |
| `npm run lint` | Runs ESLint across the codebase to check for errors and style violations. |

---

## 🚢 Deployment

The website is set up with continuous deployment via **GitHub Actions** and **Firebase Hosting**.

- Every push to the `main` branch automatically triggers [.github/workflows/deploy.yaml](.github/workflows/deploy.yaml).
- The workflow checks out the code, installs dependencies with `npm ci`, runs `npm run build`, and deploys the contents of `dist/` to Firebase Hosting.

To deploy manually via the Firebase CLI:
```bash
# 1. Build the production assets
npm run build

# 2. Deploy to Firebase
firebase deploy --only hosting
```

---

## 🤝 Contributing

Contributions are always welcome! Whether you are fixing a bug, adding new events, improving the design, or adding features:

1. **Fork** the repository.
2. Create your feature branch:
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. Commit your changes with clear messages:
   ```bash
   git commit -m "Add: Amazing new community feature"
   ```
4. Push to your branch:
   ```bash
   git push origin feature/amazing-feature
   ```
5. Open a **Pull Request** targeting the `main` branch.

Please ensure that `npm run lint` and `npm run build` pass before submitting your PR.

---

## 🌐 Connect With Us

- **Community Page**: [GDG on Campus GCECT](https://gdg.community.dev/gdg-on-campus-government-college-of-engineering-and-ceramic-technology-kolkata-india/)
- **College**: [Government College of Engineering and Ceramic Technology (GCECT)](https://gcect.ac.in/), Kolkata
- **GitHub**: [@GDG-on-Campus-GCECT](https://github.com/GDG-on-Campus-GCECT)

---

<div align="center">
  <sub>Built with ❤️ by the <b>GDGoC GCECT</b> Team.</sub>
</div>
