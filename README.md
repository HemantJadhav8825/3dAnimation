# 🎬 Cinematic 3D Scene Engine

[![Next.js 15](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React Three Fiber](https://img.shields.io/badge/R3F-Latest-blue?style=for-the-badge&logo=react)](https://docs.pmnd.rs/react-three-fiber)
[![Three.js](https://img.shields.io/badge/Three.js-Latest-white?style=for-the-badge&logo=three.js)](https://threejs.org/)
[![GSAP](https://img.shields.io/badge/GSAP-3.14-green?style=for-the-badge&logo=greensock)](https://greensock.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

A high-performance, scroll-driven interactive visual experience that bridges the gap between cinematic storytelling and modern web engineering. This project features a modular orchestration engine capable of managing complex 3D scene transitions, procedural geometry, and real-time animation pipelines.

---

## 🚀 Vision & Engineering

Traditional web experiences are static. **Cinematic 3D Scene Engine** transforms the browser into a canvas for spatial narratives. By decoupling scroll-velocity from frame-rate and leveraging hardware-accelerated 3D rendering, we achieve a consistent 60+ FPS experience even during heavy geometry transformations.

### Key Architectural Pillars

- **Modular Scene Orchestration**: A scalable architecture featuring 12+ unique procedural scenes, each encapsulated as a React component with its own internal state and animation logic.
- **Cinematic Camera Utility**: A custom-built camera rig that dynamically adjusts Field of View (FOV), Focal Length, and Spatial Positioning based on scroll delta and velocity.
- **High-Fidelity Interaction**: Integration of **Lenis Smooth Scroll** to normalize high-frequency input across devices, ensuring buttery-smooth transitions.
- **Hybrid Animation Engine**: Utilizes **GSAP** for precision timeline-based sequences and **Framer Motion** for reactive UI state management.

---

## 🛠 Tech Stack & Dependencies

| Category         | Technology              | Purpose                                   |
| :--------------- | :---------------------- | :---------------------------------------- |
| **Framework**    | Next.js 15 (App Router) | Reactive state & optimized build pipeline |
| **3D Engine**    | Three.js / R3F          | Canvas management & WebGL rendering       |
| **Animation**    | GSAP & Framer Motion    | Scene transitions & procedural motion     |
| **Math & Utils** | @react-three/drei       | Advanced geometry & shader abstractions   |
| **UX**           | Lenis                   | Scroll smoothing & velocity calculation   |

---

## 🎨 Scene Gallery

1.  **Typogunnel**: A high-speed typographic tunnel exploration.
2.  **GridPulse**: Real-time reactive grid deformation.
3.  **StackedChaos**: Physics-inspired geometry stacking.
4.  **The Drop**: A cinematic climax with high-contrast lighting.
5.  _...and 8 more procedurally generated environments._

---

## 📂 Project Anatomy

```bash
src/
├── app/                  # Next.js App Router (Layouts & Pages)
├── components/
│   ├── canvas/           # R3F Canvas & Camera Rig configurations
│   ├── motion/           # Animation providers & Client-side wrappers
│   └── scenes/           # 12+ Modular 3D Scene implementations
├── hooks/
│   └── useCinematicScroll # CORE: Scroll-to-Scene orchestration logic
└── styles/               # Global CSS & Tailwind configuration
```

---

## 🏁 Getting Started

### Prerequisites

- **Node.js**: v18.0.0 or higher
- **NPM / Yarn / PNPM**: Latest stable version

### Installation

1.  **Clone the Repository**

    ```bash
    git clone https://github.com/your-username/3dAnimation.git
    cd 3dAnimation
    ```

2.  **Install Dependencies**

    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Launch the Development Server**

    ```bash
    npm run dev
    ```

4.  **Build for Production**
    ```bash
    npm run build
    npm start
    ```

---

## 🔭 Future Roadmap (Q3 2026)

- [ ] **GPU-Accelerated Post-Processing**: Implementing custom bloom and chromatic aberration passes.
- [ ] **Dynamic Asset Streaming**: On-demand GLTF loading for infinite scroll expansion.
- [ ] **WebAudio API Integration**: Spatial audio layers synced with scene transitions.
- [ ] **Cross-Platform VR Support**: Bringing the experience to Quest 3 / Vision Pro via WebXR.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

Developed with ❤️ by [Hemant Jadhav](https://github.com/your-username)
