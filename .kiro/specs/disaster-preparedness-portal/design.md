# Design Document

## Overview

The Disaster-Preparedness Web Portal is a React-based single-page application (SPA) built with Vite and styled with Tailwind CSS. The application implements a dual-interface architecture with distinct User and Admin panels, each providing role-specific functionality. The system is designed with a Firebase-ready architecture pattern, where all data access is abstracted through service layers and context providers, enabling seamless future integration with Firebase Realtime Database without requiring significant refactoring.

The application follows modern React patterns including functional components, hooks, React Router for navigation, and Context API for state management. All UI components are built with Tailwind CSS utility classes following a government-style design system with emphasis on clarity, accessibility, and trust.

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Application Layer                        │
│  ┌──────────────────────┐    ┌──────────────────────────┐  │
│  │    User Panel        │    │     Admin Panel          │  │
│  │  - Dashboard         │    │  - Dashboard (Stats)     │  │
│  │  - Training Videos   │    │  - Manage Users          │  │
│  │  - Mock Drills       │    │  - Manage Reports        │  │
│  │  - Map of India      │    │  - Upload Videos         │  │
│  │  - Do's & Don'ts     │    │  - Manage Mock Drills    │  │
│  │  - My Reports        │    │  - Manage Do's & Don'ts  │  │
│  │  - Help/About        │    │  - Manage News Ticker    │  │
│  └──────────────────────┘    └──────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Context Layer (State)                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ AuthContext  │  │AdminContext  │  │ReportsContext│     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Service Layer                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   auth.js    │  │ database.js  │  │  storage.js  │     │
│  │  (Firebase)  │  │  (Firebase)  │  │  (Firebase)  │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Data Layer                                │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         Mock Data (JSON files/Local State)           │  │
│  │  - users.json                                        │  │
│  │  - videos.json                                       │  │
│  │  - mockDrills.json                                   │  │
│  │  - disasters.json                                    │  │
│  │  - dosAndDonts.json                                  │  │
│  │  - newsTicker.json                                   │  │
│  │  - reports.json                                      │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### Technology Stack

- **Frontend Framework**: React 19.2.0 with Vite 7.2.4
- **Styling**: Tailwind CSS 3.x
- **Routing**: React Router DOM 6.x
- **State Management**: React Context API
- **Charts**: Recharts (for pie charts in mock drill results)
- **Icons**: Lucide React or React Icons
- **Future Backend**: Firebase Realtime Database
- **Build Tool**: Vite with React plugin

### Folder Structure

```
src/
├── components/
│   ├── common/
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   ├── NewsTicker.jsx
│   │   ├── StatCard.jsx
│   │   └── ProtectedRoute.jsx
│   ├── user/
│   │   ├── Dashboard.jsx
│   │   ├── TrainingVideos.jsx
│   │   ├── VideoPlayer.jsx
│   │   ├── MockDrills.jsx
│   │   ├── MockDrillQuiz.jsx
│   │   ├── MockDrillResults.jsx
│   │   ├── MapView.jsx
│   │   ├── DisasterInfoPanel.jsx
│   │   ├── DosAndDonts.jsx
│   │   ├── MyReports.jsx
│   │   └── HelpAbout.jsx
│   └── admin/
│       ├── AdminDashboard.jsx
│       ├── AdminMap.jsx
│       ├── ManageUsers.jsx
│       ├── ManageReports.jsx
│       ├── UploadVideos.jsx
│       ├── ManageMockDrills.jsx
│       ├── ManageDosAndDonts.jsx
│       └── ManageNewsTicker.jsx
├── contexts/
│   ├── AuthContext.jsx
│   ├── AdminContext.jsx
│   └── ReportsContext.jsx
├── services/
│   └── firebase/
│       ├── auth.js
│       ├── database.js
│       └── storage.js
├── data/
│   ├── users.json
│   ├── videos.json
│   ├── mockDrills.json
│   ├── disasters.json
│   ├── dosAndDonts.json
│   ├── newsTicker.json
│   └── reports.json
├── utils/
│   ├── constants.js
│   └── helpers.js
├── layouts/
│   ├── UserLayout.jsx
│   └── AdminLayout.jsx
├── firebase.js
├── App.jsx
└── main.jsx
```

## Components and Interfaces

### Core Components

#### 1. Layout Components

**UserLayout.jsx**
- Wraps all user panel pages
- Includes Header, Sidebar, and NewsTicker
- Provides consistent layout structure
- Props: `children` (React nodes)

**AdminLayout.jsx**
- Wraps all admin panel pages
- Includes admin-specific header and navigation
- No news ticker (admin-only interface)
- Props: `children` (React nodes)

#### 2. Common Components

**Header.jsx**
- Displays project title and search bar
- Search functionality for map location queries
- Responsive design with mobile menu toggle
- Props: `onSearch` (function), `showSearch` (boolean)

**Sidebar.jsx**
- Collapsible vertical navigation menu
- Highlights active route
- Responsive behavior (auto-collapse on mobile)
- Props: `menuItems` (array), `isCollapsed` (boolean), `onToggle` (function)

**NewsTicker.jsx**
- Horizontal scrolling news bar
- Continuous right-to-left animation
- Loads content from AdminContext
- Props: `items` (array of news objects)

**StatCard.jsx**
- Reusable dashboard statistic card
- Displays icon, label, and value
- Props: `icon` (component), `label` (string), `value` (number/string), `color` (string)

**ProtectedRoute.jsx**
- Route guard component
- Checks user role from AuthContext
- Redirects unauthoriz