// Rich realistic mock data for NetSense AI

export const INITIAL_NETWORK_STATE = {
  connected: true,
  isp: "Jio Fiber",
  connectionType: "Wi-Fi 6 (802.11ax)",
  networkName: "NetSense_5G_Home",
  ipAddress: "157.34.192.48",
  server: "Mumbai (Jio Server #4)",
  signalStrength: -58,
  ipv4: "Active",
  ipv6: "Active",
  latestTest: {
    id: "test-latest",
    timestamp: "2026-07-31T14:30:00Z",
    download: 82.4,
    upload: 28.1,
    ping: 19,
    jitter: 3.2,
    packetLoss: 1.0,
    signalStrength: -58,
    healthScore: 91,
    status: "Excellent",
    trend: {
      download: 8.4, // percentage change
      upload: 3.1,
      ping: -2.0,
      packetLoss: 0.0
    }
  }
};

export const ISP_COMPARISON_DATA = [
  {
    id: "isp-1",
    name: "Jio Fiber",
    logo: "⚡",
    score: 91,
    avgDownload: 86.4,
    avgUpload: 29.2,
    avgPing: 18,
    avgJitter: 3.1,
    avgPacketLoss: 0.8,
    stabilityScore: 94,
    totalTests: 247,
    confidence: "High",
    isCurrent: true,
    badge: "🏆 Best measured overall",
    badgeColor: "emerald"
  },
  {
    id: "isp-2",
    name: "Airtel Xstream",
    logo: "🔴",
    score: 87,
    avgDownload: 81.8,
    avgUpload: 26.5,
    avgPing: 21,
    avgJitter: 4.2,
    avgPacketLoss: 1.1,
    stabilityScore: 89,
    totalTests: 189,
    confidence: "High",
    isCurrent: false,
    badge: "⚡ Low Latency Runner-up",
    badgeColor: "blue"
  },
  {
    id: "isp-3",
    name: "Tata Play Fiber",
    logo: "🟣",
    score: 82,
    avgDownload: 74.2,
    avgUpload: 24.0,
    avgPing: 25,
    avgJitter: 5.0,
    avgPacketLoss: 1.4,
    stabilityScore: 85,
    totalTests: 64,
    confidence: "Medium",
    isCurrent: false,
    badge: "Consistent Performance",
    badgeColor: "indigo"
  },
  {
    id: "isp-4",
    name: "Vi GigaNet",
    logo: "🟡",
    score: 69,
    avgDownload: 48.6,
    avgUpload: 14.2,
    avgPing: 38,
    avgJitter: 8.4,
    avgPacketLoss: 2.8,
    stabilityScore: 71,
    totalTests: 42,
    confidence: "Medium",
    isCurrent: false,
    badge: "Variable Speeds",
    badgeColor: "amber"
  },
  {
    id: "isp-5",
    name: "BSNL FTTH",
    logo: "🔵",
    score: 54,
    avgDownload: 32.1,
    avgUpload: 9.8,
    avgPing: 52,
    avgJitter: 12.6,
    avgPacketLoss: 4.1,
    stabilityScore: 58,
    totalTests: 4,
    confidence: "Low",
    isCurrent: false,
    badge: "Insufficient Recent Data",
    badgeColor: "rose"
  }
];

export const HOME_ROOMS_DATA = [
  {
    id: "room-living",
    name: "Living Room",
    icon: "Sofa",
    signalStrength: -45,
    signalQuality: "Excellent",
    distanceFromRouter: "2 meters",
    results: {
      "Jio Fiber": { download: 90.2, upload: 31.4, ping: 17, loss: 0.2, score: 95 },
      "Airtel Xstream": { download: 76.5, upload: 25.1, ping: 22, loss: 1.0, score: 86 }
    },
    recommendation: "Optimal router placement location."
  },
  {
    id: "room-bedroom",
    name: "Master Bedroom",
    icon: "Bed",
    signalStrength: -68,
    signalQuality: "Fair",
    distanceFromRouter: "9 meters (2 interior walls)",
    results: {
      "Jio Fiber": { download: 61.4, upload: 18.2, ping: 24, loss: 1.8, score: 78 },
      "Airtel Xstream": { download: 85.0, upload: 28.4, ping: 19, loss: 0.5, score: 92 }
    },
    recommendation: "Airtel exhibits better wall-penetration here."
  },
  {
    id: "room-study",
    name: "Study Room / Office",
    icon: "Laptop",
    signalStrength: -54,
    signalQuality: "Good",
    distanceFromRouter: "4 meters",
    results: {
      "Jio Fiber": { download: 84.0, upload: 27.8, ping: 18, loss: 0.8, score: 90 },
      "Airtel Xstream": { download: 80.2, upload: 26.0, ping: 20, loss: 0.9, score: 88 }
    },
    recommendation: "Ideal for video calls and remote work."
  },
  {
    id: "room-kitchen",
    name: "Kitchen",
    icon: "Utensils",
    signalStrength: -78,
    signalQuality: "Weak",
    distanceFromRouter: "11 meters (Microwave interference)",
    results: {
      "Jio Fiber": { download: 38.5, upload: 11.2, ping: 34, loss: 3.5, score: 62 },
      "Airtel Xstream": { download: 42.1, upload: 14.0, ping: 31, loss: 2.8, score: 67 }
    },
    recommendation: "High interference from appliances."
  },
  {
    id: "room-balcony",
    name: "Balcony / Terrace",
    icon: "Sun",
    signalStrength: -82,
    signalQuality: "Weak",
    distanceFromRouter: "14 meters (Outdoor glass door)",
    results: {
      "Jio Fiber": { download: 24.1, upload: 6.8, ping: 45, loss: 5.2, score: 51 },
      "Airtel Xstream": { download: 29.4, upload: 8.2, ping: 41, loss: 4.1, score: 56 }
    },
    recommendation: "Consider a Wi-Fi range extender."
  }
];

export const AREA_ZONES_DATA = [
  {
    id: "zone-1",
    name: "Salt Lake Sector V",
    totalMeasurements: 327,
    topIsp: "Jio Fiber",
    avgScore: 91,
    avgDownload: 88.5,
    avgPing: 17,
    confidence: "High",
    isps: [
      { name: "Jio Fiber", score: 91, download: 88.5, ping: 17, share: "48%" },
      { name: "Airtel Xstream", score: 87, download: 82.1, ping: 20, share: "36%" },
      { name: "Vi GigaNet", score: 69, download: 47.2, ping: 36, share: "16%" }
    ],
    coordinates: { x: 35, y: 30 }
  },
  {
    id: "zone-2",
    name: "Park Street & Camac St",
    totalMeasurements: 215,
    topIsp: "Airtel Xstream",
    avgScore: 89,
    avgDownload: 85.0,
    avgPing: 19,
    confidence: "High",
    isps: [
      { name: "Airtel Xstream", score: 89, download: 85.0, ping: 19, share: "52%" },
      { name: "Jio Fiber", score: 86, download: 81.4, ping: 21, share: "38%" },
      { name: "Tata Play Fiber", score: 80, download: 71.0, ping: 26, share: "10%" }
    ],
    coordinates: { x: 55, y: 48 }
  },
  {
    id: "zone-3",
    name: "New Town Action Area I",
    totalMeasurements: 164,
    topIsp: "Jio Fiber",
    avgScore: 88,
    avgDownload: 83.2,
    avgPing: 21,
    confidence: "Medium",
    isps: [
      { name: "Jio Fiber", score: 88, download: 83.2, ping: 21, share: "55%" },
      { name: "Airtel Xstream", score: 85, download: 79.5, ping: 23, share: "35%" },
      { name: "BSNL FTTH", score: 58, download: 34.0, ping: 48, share: "10%" }
    ],
    coordinates: { x: 72, y: 25 }
  },
  {
    id: "zone-4",
    name: "Ballygunge & Gariahat",
    totalMeasurements: 142,
    topIsp: "Airtel Xstream",
    avgScore: 86,
    avgDownload: 79.8,
    avgPing: 22,
    confidence: "Medium",
    isps: [
      { name: "Airtel Xstream", score: 86, download: 79.8, ping: 22, share: "45%" },
      { name: "Jio Fiber", score: 84, download: 77.1, ping: 24, share: "41%" },
      { name: "Vi GigaNet", score: 64, download: 41.5, ping: 42, share: "14%" }
    ],
    coordinates: { x: 42, y: 65 }
  }
];

export const HISTORICAL_TESTS = [
  {
    id: "t-101",
    date: "2026-07-31T14:30:00Z",
    isp: "Jio Fiber",
    connection: "Wi-Fi 6 (5GHz)",
    download: 82.4,
    upload: 28.1,
    ping: 19,
    jitter: 3.2,
    packetLoss: 1.0,
    score: 91,
    location: "Living Room",
    status: "Excellent"
  },
  {
    id: "t-102",
    date: "2026-07-30T10:15:00Z",
    isp: "Jio Fiber",
    connection: "Wi-Fi 6 (5GHz)",
    download: 79.1,
    upload: 26.8,
    ping: 21,
    jitter: 4.0,
    packetLoss: 0.8,
    score: 89,
    location: "Study Room",
    status: "Excellent"
  },
  {
    id: "t-103",
    date: "2026-07-29T21:45:00Z",
    isp: "Jio Fiber",
    connection: "Wi-Fi 6 (5GHz)",
    download: 64.2,
    upload: 21.0,
    ping: 28,
    jitter: 6.5,
    packetLoss: 2.1,
    score: 79,
    location: "Bedroom",
    status: "Good"
  },
  {
    id: "t-104",
    date: "2026-07-28T16:00:00Z",
    isp: "Jio Fiber",
    connection: "Ethernet Gigabit",
    download: 94.5,
    upload: 34.2,
    ping: 14,
    jitter: 1.8,
    packetLoss: 0.0,
    score: 98,
    location: "Study Room",
    status: "Excellent"
  },
  {
    id: "t-105",
    date: "2026-07-27T08:20:00Z",
    isp: "Jio Fiber",
    connection: "Wi-Fi 6 (2.4GHz)",
    download: 42.0,
    upload: 15.4,
    ping: 32,
    jitter: 7.1,
    packetLoss: 1.5,
    score: 72,
    location: "Balcony",
    status: "Fair"
  },
  {
    id: "t-106",
    date: "2026-07-25T19:10:00Z",
    isp: "Airtel Xstream",
    connection: "Wi-Fi 5 (5GHz)",
    download: 85.2,
    upload: 27.9,
    ping: 18,
    jitter: 2.9,
    packetLoss: 0.5,
    score: 92,
    location: "Bedroom",
    status: "Excellent"
  }
];

export const TREND_SERIES_DATA = [
  { time: "Jul 25", download: 85.2, upload: 27.9, ping: 18, packetLoss: 0.5, score: 92 },
  { time: "Jul 26", download: 78.4, upload: 25.1, ping: 22, packetLoss: 1.2, score: 86 },
  { time: "Jul 27", download: 72.0, upload: 22.4, ping: 25, packetLoss: 1.5, score: 81 },
  { time: "Jul 28", download: 94.5, upload: 34.2, ping: 14, packetLoss: 0.0, score: 98 },
  { time: "Jul 29", download: 64.2, upload: 21.0, ping: 28, packetLoss: 2.1, score: 79 },
  { time: "Jul 30", download: 79.1, upload: 26.8, ping: 21, packetLoss: 0.8, score: 89 },
  { time: "Jul 31", download: 82.4, upload: 28.1, ping: 19, packetLoss: 1.0, score: 91 }
];

export const USE_CASE_SUITABILITY = [
  {
    title: "Web Browsing & Email",
    status: "Excellent",
    rating: 5,
    badge: "Optimal",
    color: "emerald",
    icon: "Globe",
    description: "Instant loading of media-heavy web pages and web applications."
  },
  {
    title: "HD & 4K Streaming",
    status: "Excellent",
    rating: 5,
    badge: "Optimal",
    color: "emerald",
    icon: "Tv",
    description: "Supports multiple simultaneous 4K HDR streams without buffering."
  },
  {
    title: "HD Video Calls (Zoom/Teams)",
    status: "Excellent",
    rating: 5,
    badge: "Optimal",
    color: "emerald",
    icon: "Video",
    description: "Crisp audio and video sync with minimal delay or jitter."
  },
  {
    title: "Competitive Gaming",
    status: "Good",
    rating: 4,
    badge: "Very Good",
    color: "blue",
    icon: "Gamepad2",
    description: "19ms latency provides smooth gameplay. Minor 1% packet loss may rarely cause minor stutter."
  },
  {
    title: "Large File Uploads & Backups",
    status: "Good",
    rating: 4,
    badge: "Good",
    color: "blue",
    icon: "UploadCloud",
    description: "28 Mbps upload speed allows a 1GB file upload in approx 4.8 minutes."
  }
];

export const RECOMMENDATIONS = [
  {
    id: "rec-1",
    type: "positive",
    title: "High Download Velocity",
    category: "Performance",
    description: "Your measured 82.4 Mbps download bandwidth easily handles multi-device households and high-bitrate streaming.",
    actionable: "No action required."
  },
  {
    id: "rec-2",
    type: "warning",
    title: "Minor Packet Loss (1.0%) Detected",
    category: "Stability",
    description: "Test detected a 1% packet drop during sustained load. This usually stems from Wi-Fi channel congestion or router heat.",
    actionable: "Try restarting your Wi-Fi router or switching to 5GHz Wi-Fi band."
  },
  {
    id: "rec-3",
    type: "opportunity",
    title: "Bedroom Signal Drop",
    category: "Coverage",
    description: "Measurements show Bedroom speeds are 25% lower than Living Room due to wall attenuation.",
    actionable: "Airtel Xstream showed stronger performance in your Bedroom tests (+24 Mbps)."
  },
  {
    id: "rec-4",
    type: "info",
    title: "Ethernet Boost Available",
    category: "Optimization",
    description: "Switching from Wi-Fi to Ethernet in your Study Room increases speeds by up to 14.6 Mbps and reduces ping to 14ms.",
    actionable: "Plug directly via Cat6 cable for critical gaming or work sessions."
  }
];

export const USER_PROFILE = {
  name: "Alex Morgan",
  email: "alex.morgan@example.com",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
  plan: "Pro Plan",
  location: "Kolkata, WB",
  privacy: {
    anonymousSharing: true,
    locationSharing: true,
    autoTests: false
  },
  notifications: {
    degradationAlerts: true,
    weeklyReport: true,
    ispChanges: true
  }
};
