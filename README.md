# NetSense AI — Intelligent ISP & Network Performance Analyzer

NetSense AI is a premium SaaS network-intelligence platform designed to help users understand their internet connection health, compare ISP performance scientifically, analyze room-by-room Wi-Fi coverage, and discover neighborhood ISP reliability.

---

## 📐 Application Architecture & Flowchart

```mermaid
flowchart TD
    User([User Device]) -->|Navigates| AppShell[Application Shell]
    
    subgraph UI Layout & Navigation
        AppShell --> Header[Top Header & Network Pill]
        AppShell --> Sidebar[Desktop Sidebar / Mobile Drawer]
        Header --> Status[Live Connection State & Notifications]
    end

    subgraph Pages & Intelligence Views
        Sidebar --> Dash[Dashboard View]
        Sidebar --> TestPage[Multi-Stage Speed Test]
        Sidebar --> MyNet[My Network & Trend Graphs]
        Sidebar --> ISPComp[ISP Comparison & Confidence System]
        Sidebar --> HomeHeatmap[Home Analysis & Room Heatmap]
        Sidebar --> AreaMap[Area Intelligence & Spatial Map]
        Sidebar --> History[Test History & Export]
        Sidebar --> Reports[Diagnostic Report Builder]
    end

    subgraph Diagnostic Execution Flow
        TestPage -->|Stage 1| Latency[Latency & Jitter Check]
        Latency -->|Stage 2| Download[Download Bandwidth]
        Download -->|Stage 3| Upload[Upload Bandwidth]
        Upload -->|Stage 4| Loss[Packet Loss & Stability]
        Loss --> Result[Diagnostic Report: What Does This Mean?]
    end

    subgraph Service & API Architecture
        Dash & ISPComp & HomeHeatmap & AreaMap --> ServiceLayer[Frontend Service Layer /src/services/]
        ServiceLayer -->|Mock REST Client / API Ready| MockData[(Mock Dataset / Fast-API Ready)]
        ServiceLayer -.->|Future Integration| FastAPI[FastAPI / Python Backend]
    end
```

---

## ✨ Key Features

- **⚡ 5-Second Network Health Score**: Central circular health ring display (`ScoreRing`), metrics grid with status badges, and plain-English tooltips for technical terms (ping, jitter, packet loss, dBm).
- **⏱️ Multi-Stage Live Speed Test**: Real-time simulated test stepping through edge server connection, latency/jitter checks, download/upload throughput, and stability analysis.
- **🏆 ISP Comparison & Confidence System**: Side-by-side provider benchmark matrix backed by a statistical confidence scoring model (**High**, **Medium**, **Low** based on test sample counts).
- **🏠 Home Analysis & Floorplan Heatmap**: Room-by-room signal testing (Living Room, Bedrooms, Study, Kitchen, Balcony) with non-color-only visual heat indicators and overall home ISP recommendations.
- **📍 Area Intelligence Map**: Privacy-aware spatial neighborhood leaderboards without exposing exact home addresses.
- **📊 Interactive Analytics**: Multi-metric trend line & bar graphs powered by Recharts with range selectors (`24 Hours`, `7 Days`, `30 Days`, `90 Days`).
- **📑 Report Generator**: Printable PDF diagnostic report generator.
- **🔒 Privacy First**: Granular user controls for anonymous telemetry sharing, location precision, and local data export.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Charts**: [Recharts](https://recharts.org/)
- **Routing**: [React Router v7](https://reactrouter.com/)

---

## 📁 Project Structure

```text
src/
├── components/
│   └── ui/
│       ├── MetricCard.jsx       # Metric cards with tooltips & status badges
│       ├── ScoreRing.jsx        # Health gauge ring visualization
│       ├── Tooltip.jsx          # Plain-language technical term explainer
│       ├── StatusBadge.jsx      # Semantic status badges
│       ├── ConfidenceBadge.jsx  # High/Medium/Low sample confidence tags
│       ├── ChartCard.jsx        # Recharts container wrapper with filters
│       ├── DataTable.jsx        # Sortable, paginated data table
│       ├── RoomHeatmap.jsx      # Interactive 2D floorplan signal heatmap
│       ├── LoadingSkeleton.jsx  # Loading state skeletons
│       ├── EmptyState.jsx       # Empty state placeholder
│       ├── ErrorState.jsx       # User-friendly error card
│       └── Modal.jsx            # Accessible dialog overlays
├── data/
│   └── mockData.js              # Comprehensive mock datasets (ISPs, rooms, zones)
├── layouts/
│   ├── AppShell.jsx             # Main responsive layout container
│   ├── Header.jsx               # Top header with notifications & live connection pill
│   ├── Sidebar.jsx              # Desktop sidebar navigation
│   └── BottomNav.jsx            # Mobile bottom nav bar & drawer
├── pages/
│   ├── LandingPage.jsx          # Public SaaS marketing landing page
│   ├── LoginPage.jsx            # Authentication login screen
│   ├── SignupPage.jsx           # User registration screen
│   ├── Dashboard.jsx            # Main 5-second health dashboard
│   ├── SpeedTestPage.jsx        # Live multi-stage speed test runner
│   ├── TestResultPage.jsx       # Diagnostic report (What does this mean?)
│   ├── MyNetworkPage.jsx        # Connection metadata & trend charts
│   ├── IspComparePage.jsx       # ISP comparison matrix & confidence system
│   ├── HomeAnalysisPage.jsx     # Room-by-room ISP benchmarks & heatmap
│   ├── AreaAnalysisPage.jsx     # Neighborhood intelligence & spatial map
│   ├── HistoryPage.jsx          # Test history log & CSV export
│   ├── AnalyticsPage.jsx        # Deep-dive analytics graphs
│   ├── RecommendationsPage.jsx  # Data-driven optimization engine
│   ├── ReportsPage.jsx          # Executive report generator
│   └── SettingsPage.jsx         # User profile, privacy & telemetry toggles
├── services/
│   ├── apiService.js            # Base REST client wrapper
│   ├── networkService.js        # GET /api/network/current, POST /api/tests
│   ├── ispService.js            # GET /api/isps/compare
│   ├── homeService.js           # GET /api/home/analysis
│   └── areaService.js           # GET /api/area/analysis
├── utils/
│   └── formatters.js            # Metric formatting & tooltip definitions
├── App.jsx                      # Router definition
└── index.css                    # Tailwind CSS v4 imports & custom styles
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18.0 or higher)
- **npm** or **yarn**

### Installation

1. **Clone repository:**
   ```bash
   git clone https://github.com/your-username/net_analyzer.git
   cd Netwok_anlz
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run local development server:**
   ```bash
   npm run dev
   ```
   > Open [http://localhost:5173](http://localhost:5173) in your browser.

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview production build:**
   ```bash
   npm run preview
   ```

---

## 🔗 Backend REST API Integration

The frontend uses a clean service abstraction layer in `src/services/`. To connect a **FastAPI / Python** backend, simply update the HTTP requests in `src/services/apiService.js` to point to your live REST API endpoints:

- `POST /api/tests` — Save new speed test run
- `GET /api/network/current` — Current connection status
- `GET /api/network/history` — Performance trend data
- `GET /api/isps/compare` — Regional ISP comparison benchmarks
- `GET /api/home/analysis` — Home room signal measurements
- `GET /api/area/analysis` — Area intelligence zone leaderboards

---

## 📄 License

This project is licensed under the MIT License.
