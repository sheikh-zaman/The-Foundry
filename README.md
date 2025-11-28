# The Foundry - Single Page Landing

A modern, responsive single-page landing website for The Foundry, a manufacturing and fabrication service platform. This project demonstrates a clean, professional design with interactive features for tool discovery and cost estimation.

## 📋 Project Overview

The Foundry is a single-page landing website that showcases a distributed network of local workshops offering access to professional fabrication tools. The site features an interactive tool finder map, a cost estimation calculator, and highlights key services including 3D printing, CNC machining, and laser cutting capabilities.

The website is designed to be visually appealing with a modern industrial aesthetic, featuring animated SVG graphics, responsive design, and interactive elements that engage visitors and provide immediate value through the cost estimation tool.

## ✨ Features

- **Interactive Tool Finder Map**: Visual representation of workshop locations with clickable markers showing available tools (3D Printers, CNC Machines, Laser Cutters)
- **Project Cost Estimator**: Real-time cost calculation tool that estimates project costs based on:
  - Tool type selection
  - Material type
  - Quantity
  - Project complexity
- **Responsive Design**: Fully responsive layout that works seamlessly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, professional design with:
  - Animated SVG logo with rotating gear
  - Interactive feature cards with hover effects
  - Color-coded tool categories
  - Smooth transitions and animations
- **Key Service Highlights**:
  - Instant Job Quotes
  - Material Sourcing
  - Expert Operator Support

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Custom styling with CSS variables, animations, and responsive design
- **JavaScript (Vanilla)**: Interactive functionality for map rendering and cost calculations
- **Bootstrap 5.3.0**: Responsive grid system and utility classes (via CDN)
- **SVG**: Scalable vector graphics for logo and icons

## 📁 Project Structure

```
The Foundry/
│
├── index.html          # Main HTML file with all page content
├── styles.css          # Custom CSS styles and animations
├── script.js           # JavaScript for interactive features
├── favicon.svg         # Site favicon
└── README.md           # Project documentation
```

### File Descriptions

- **index.html**: Contains the complete page structure including header, hero section, cost estimator, features section, and footer
- **styles.css**: Custom stylesheet with color variables, responsive design, animations, and component styling
- **script.js**: JavaScript functionality for:
  - Tool map initialization and marker rendering
  - Network connection visualization
  - Cost estimation calculations
  - Interactive workshop details

## 🚀 Setup Instructions

### Prerequisites

No special prerequisites required. The project uses only standard web technologies and Bootstrap from CDN.

### Installation

1. **Clone or download** the project files to your local machine

2. **Navigate** to the project directory:
   ```bash
   cd "The Foundry"
   ```

3. **Open the project**:
   - **Option 1**: Open `index.html` directly in your web browser
   - **Option 2**: Use a local development server (recommended):
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server
     
     # Using PHP
     php -S localhost:8000
     ```
     Then navigate to `http://localhost:8000` in your browser

4. **No build process required** - The project is ready to use as-is!

### Customization

- **Colors**: Modify CSS variables in `styles.css` (lines 2-7):
  ```css
  :root {
      --workshop-concrete: #9E9E9E;
      --steel-blue: #455A64;
      --tool-orange: #FF9800;
      --maker-green: #4CAF50;
  }
  ```

- **Content**: Edit `index.html` to update text, add sections, or modify structure

- **Functionality**: Modify `script.js` to adjust cost calculations, add features, or customize map behavior

## 🎯 Intended Use

This project is designed for:

- **Demo Purposes**: Showcase design and functionality for potential clients or stakeholders
- **Instructional Use**: Learning resource for web development, demonstrating:
  - Responsive design principles
  - Interactive JavaScript features
  - Modern CSS techniques
  - Single-page application structure
- **Personal Projects**: Template or starting point for similar landing pages
- **Portfolio**: Example of modern web development skills

**Note**: For production use, commercial deployment, or advanced customizations, a Pro license from RiverTheme is required.

## 📄 License

**License for RiverTheme**

RiverTheme makes this project available for demo, instructional, and personal use. You can ask for or buy a license from [RiverTheme.com](https://RiverTheme.com) if you want a pro website, sophisticated features, or expert setup and assistance. A Pro license is needed for production deployments, customizations, and commercial use.

---

**Developed by [RiverTheme](https://rivertheme.com/)**