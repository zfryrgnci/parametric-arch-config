

## 🔗 Explore the App

[**Click here to explore parametric-arch-config**](https://zfryrgnci.github.io/parametric-arch-config)

<div align="center">
  <img src="https://img.shields.io/badge/Status-Active-success.svg?style=for-the-badge" alt="Status" />
  <img src="https://img.shields.io/badge/Tech-React_Three_Fiber-blue.svg?style=for-the-badge" alt="Tech" />
  <h1>🏗️ Parametric Architecture Configurator</h1>
  <p>A real-time, browser-based 3D configurator for procedural architecture. Manipulate mathematical meshes via sliders and export production-ready CAD/OBJ geometry.</p>
</div>

## 🚀 Overview
The **Parametric Architecture Configurator** brings the power of Grasshopper and procedural node-based design directly to the web. Built entirely with `React Three Fiber` and `WebGL`, this tool allows designers, architects, and artists to generate complex structural shapes—such as futuristic stadiums, twisting skyscrapers, or geometric pavilions—in real-time.

By adjusting UI sliders (handling parameters like radius, height, twist, and subdivision counts), the underlying algorithms instantly recalculate the vertices and update the 3D mesh in the viewport.

## ⚙️ Key Features
- **Real-Time Parametric Math**: No pre-rendered models; everything is generated mathematically in the browser using custom BufferGeometries.
- **Responsive UI Controls**: Tweak architectural parameters instantly without dropping frame rates.
- **Studio Lighting Simulation**: Accurate environment mapping to visualize how sunlight hits the architectural curves.
- **Geometry Exporting**: Instantly export the generated mesh as a `.OBJ` file to bring into CAD software or 3D engines.

## 🛠️ Installation & Usage
This project is scaffolded with Vite and React.

1. Clone the repository:
   ```bash
   git clone https://github.com/zfryrgnci/parametric-arch-config.git
   cd parametric-arch-config
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:5173` in your browser.

## 🔮 Future Roadmap
- Implementation of physical wind simulations on the structure.
- Rhino Compute integration to utilize Grasshopper definitions as backend API servers.

## ⚖️ License
MIT License - Free for personal and commercial use.
