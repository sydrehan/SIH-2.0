# Disaster Preparedness Portal

A comprehensive web application designed to enhance public safety and disaster readiness through education, training, and community reporting.

## 🌟 Features

### User Panel
- **Training Videos**: Browse educational videos organized by disaster categories (Cyclone, Earthquake, Flood, etc.)
- **Mock Drills**: Interactive quizzes to test disaster preparedness knowledge with detailed results
- **Interactive Map**: View disaster information across India with detailed safety guidelines
- **Do's & Don'ts**: Quick reference safety guidelines for different disaster scenarios
- **Report Submission**: Submit disaster reports with images and location information
- **News Ticker**: Real-time disaster alerts and announcements

### Admin Panel
- **Dashboard**: View statistics on user activity and system usage
- **User Management**: Monitor user engagement and mock drill performance
- **Report Moderation**: Review and approve/reject user-submitted reports
- **Content Management**: Upload videos, create mock drills, manage safety guidelines
- **News Management**: Create and manage news ticker alerts
- **Disaster Data**: Update disaster information and safety recommendations

## 🛠️ Technology Stack

- **Frontend Framework**: React 19.2.0
- **Build Tool**: Vite 7.2.4
- **Styling**: Tailwind CSS 3.x
- **Routing**: React Router DOM 6.x
- **State Management**: React Context API
- **Charts**: Recharts
- **Icons**: Lucide React
- **Future Backend**: Firebase Realtime Database (ready for integration)

## 📁 Project Structure

```
src/
├── components/
│   ├── common/              # Shared components
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   ├── NewsTicker.jsx
│   │   ├── StatCard.jsx
│   │   └── ProtectedRoute.jsx
│   ├── user/                # User panel components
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
│   └── admin/               # Admin panel components
│       ├── AdminDashboard.jsx
│       ├── ManageUsers.jsx
│       ├── ManageReports.jsx
│       ├── UploadVideos.jsx
│       ├── ManageMockDrills.jsx
│       ├── ManageDosAndDonts.jsx
│       ├── ManageNewsTicker.jsx
│       └── AdminMap.jsx
├── contexts/                # React Context providers
│   ├── AuthContext.jsx      # Authentication state
│   ├── AdminContext.jsx     # Admin content management
│   └── ReportsContext.jsx   # User reports management
├── layouts/                 # Layout wrappers
│   ├── UserLayout.jsx
│   └── AdminLayout.jsx
├── data/                    # Mock data (JSON files)
│   ├── users.json
│   ├── videos.json
│   ├── mockDrills.json
│   ├── disasters.json
│   ├── dosAndDonts.json
│   ├── newsTicker.json
│   └── reports.json
├── services/                # Service layer (Firebase ready)
│   └── firebase/
│       ├── auth.js
│       ├── database.js
│       └── storage.js
├── firebase.js              # Firebase configuration
├── App.jsx                  # Main app component
└── main.jsx                 # Entry point
```

## 🚀 Installation and Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd disaster-preparedness-portal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🔥 Firebase Integration Guide

The application is architected with a Firebase-ready structure. All data operations are abstracted through Context providers, making backend integration seamless.

### Firebase Configuration

The project includes a pre-configured Firebase Realtime Database URL:
```
https://deepsightsih2025-default-rtdb.asia-southeast1.firebasedatabase.app
```

### Integration Steps

1. **Update `src/firebase.js`**
   ```javascript
   import { initializeApp } from 'firebase/app';
   import { getDatabase } from 'firebase/database';
   import { getAuth } from 'firebase/auth';
   import { getStorage } from 'firebase/storage';

   const firebaseConfig = {
     databaseURL: "https://deepsightsih2025-default-rtdb.asia-southeast1.firebasedatabase.app",
     apiKey: "YOUR_API_KEY",
     authDomain: "YOUR_AUTH_DOMAIN",
     projectId: "YOUR_PROJECT_ID",
     storageBucket: "YOUR_STORAGE_BUCKET",
     messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
     appId: "YOUR_APP_ID"
   };

   const app = initializeApp(firebaseConfig);
   export const database = getDatabase(app);
   export const auth = getAuth(app);
   export const storage = getStorage(app);
   ```

2. **Update Context Providers**

   Replace mock data operations with Firebase calls:

   **AuthContext.jsx**
   ```javascript
   import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
   import { auth } from '../firebase';

   const login = async (email, password) => {
     const userCredential = await signInWithEmailAndPassword(auth, email, password);
     return userCredential.user;
   };
   ```

   **AdminContext.jsx**
   ```javascript
   import { ref, set, get, remove, update } from 'firebase/database';
   import { database } from '../firebase';

   const addVideo = async (videoData) => {
     const videoRef = ref(database, `videos/${videoData.id}`);
     await set(videoRef, videoData);
   };
   ```

   **ReportsContext.jsx**
   ```javascript
   import { ref, push, update } from 'firebase/database';
   import { database } from '../firebase';

   const submitReport = async (reportData) => {
     const reportsRef = ref(database, 'reports');
     await push(reportsRef, reportData);
   };
   ```

3. **Update Storage for Images/Videos**
   ```javascript
   import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
   import { storage } from '../firebase';

   const uploadFile = async (file, path) => {
     const storageRef = ref(storage, path);
     await uploadBytes(storageRef, file);
     return await getDownloadURL(storageRef);
   };
   ```

### Data Structure

The mock data is already structured to match Firebase Realtime Database format:

```json
{
  "users": {
    "userId1": { "name": "...", "email": "...", "role": "..." }
  },
  "videos": {
    "videoId1": { "title": "...", "category": "...", "videoUrl": "..." }
  },
  "mockDrills": {
    "drillId1": { "title": "...", "questions": [...] }
  },
  "disasters": {
    "disasterId1": { "type": "...", "location": "...", "info": "..." }
  },
  "reports": {
    "reportId1": { "userId": "...", "description": "...", "status": "..." }
  }
}
```

## 🎨 Design System

### Color Palette
- **Primary (Blue)**: Safe status, primary UI elements
- **Success (Green)**: Approvals, do's, safe actions
- **Danger (Red)**: Alerts, don'ts, rejections
- **Warning (Yellow)**: Cautions, pending status
- **Gray**: Neutral elements, backgrounds

### Responsive Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Accessibility
- WCAG AA compliant color contrast ratios
- Touch-friendly button sizes (minimum 44x44px)
- Keyboard navigation support
- Screen reader friendly

## 🔐 Authentication

Currently uses mock authentication with role selection. Users can choose between:
- **User Role**: Access to training materials, drills, maps, and reporting
- **Admin Role**: Full content management and moderation capabilities

## 📱 Features in Detail

### Mock Drills
- 10 multiple-choice questions per drill
- Real-time score calculation
- Visual results with pie charts
- Performance tracking

### Report System
- Image upload with preview
- Location tagging
- Status tracking (Pending, Approved, Rejected)
- Admin moderation workflow

### News Ticker
- Priority-based ordering
- Continuous scrolling animation
- Real-time updates
- Admin management

### Interactive Map
- Disaster markers by type
- Detailed information panels
- Search functionality
- Admin editing capabilities

## 🚧 Future Enhancements

1. **Real Map Integration**
   - Integrate Mapbox or Leaflet for actual map rendering
   - GPS-based location services
   - Real-time disaster tracking

2. **Advanced Authentication**
   - Email/password authentication
   - Social login (Google, Facebook)
   - Two-factor authentication
   - Role-based permissions

3. **Push Notifications**
   - Real-time disaster alerts
   - Report status updates
   - Emergency notifications

4. **Analytics Dashboard**
   - User engagement metrics
   - Drill performance analytics
   - Report statistics
   - Geographic insights

5. **Multilingual Support**
   - Hindi, English, and regional languages
   - Dynamic language switching
   - Localized content

6. **Offline Support**
   - Progressive Web App (PWA)
   - Offline data caching
   - Background sync

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 📞 Emergency Contacts

- **National Emergency**: 112
- **Disaster Management**: 1078
- **Ambulance**: 102
- **Fire Services**: 101

## 👥 Support

For support and queries:
- Email: support@disaster-portal.gov.in
- Phone: 1800-XXX-XXXX (Toll Free)

---

**Built with ❤️ for public safety and disaster preparedness**
