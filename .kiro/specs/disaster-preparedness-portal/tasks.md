# Implementation Plan

- [x] 1. Set up project dependencies and configuration


  - Install required npm packages: react-router-dom, recharts, lucide-react, and ensure Tailwind CSS is configured
  - Configure Tailwind CSS with custom color palette (blue, red, green, yellow variants)
  - Set up Vite configuration for optimal development experience
  - _Requirements: 19.1, 19.2, 19.3, 20.1, 20.2, 20.3, 20.4_






- [ ] 2. Create Firebase-ready service layer and mock data
  - [x] 2.1 Create Firebase configuration and placeholder service files


    - Create firebase.js with Firebase Realtime Database initialization using databaseURL: https://deepsightsih2025-default-rtdb.asia-southeast1.firebasedatabase.app
    - Create services/firebase/auth.js with placeholder authentication functions
    - Create services/firebase/database.js with placeholder database functions matching Firebase Realtime Database API
    - Create services/firebase/storage.js with placeholder storage functions


    - Add comments documenting Firebase methods that will replace mock implementations
    - _Requirements: 18.1, 18.2, 18.3, 18.4, 18.5_



  - [x] 2.2 Create mock data files with Firebase-compatible structure
    - Create data/users.json with sample user data (name, email, role, registrationDate, mockDrillScores)
    - Create data/videos.json with sample training videos (id, title, category, description, thumbnailUrl, videoUrl)




    - Create data/mockDrills.json with sample quizzes (id, title, category, questions array with 10 MCQs each)
    - Create data/disasters.json with sample disaster markers (id, type, location, lat, lng, info, bestPractices, safeActions)
    - Create data/dosAndDonts.json with sample safety guidelines (category, type, description, icon)
    - Create data/newsTicker.json with sample news items (id, text, priority, timestamp)
    - Create data/reports.json with sample user reports (id, userId, userName, image, description, location, status, timestamp)


    - _Requirements: 2.5, 3.4, 4.5, 5.5, 6.4, 7.2, 13.3_


- [x] 3. Implement Context providers for state management
  - [x] 3.1 Create AuthContext with mock authentication
    - Implement AuthContext with state for currentUser and role (User/Admin)
    - Create login/logout functions that set mock user data
    - Create role selection screen for mock authentication
    - Structure context to allow Firebase Authentication integration later
    - _Requirements: 16.1, 16.5, 17.1, 17.4_




  - [x] 3.2 Create AdminContext for admin-managed content
    - Implement AdminContext with state for videos, mockDrills, dosAndDonts, newsTicker, disasters
    - Create functions to add, update, delete videos
    - Create functions to add, update, delete mock drills
    - Create functions to add, update, delete do's & don'ts items


    - Create functions to add, update, delete news ticker items
    - Create functions to update disaster information




    - Load initial data from mock JSON files
    - Structure all functions to match Firebase Realtime Database API patterns

    - _Requirements: 17.2, 17.4, 10.2, 11.3, 12.3, 13.3, 14.4_



  - [x] 3.3 Create ReportsContext for user report management
    - Implement ReportsContext with state for all user reports
    - Create submitReport function that adds new report to state
    - Create approveReport and rejectReport functions for admin actions





    - Load initial reports from data/reports.json
    - Structure context for Firebase Realtime Database integration
    - _Requirements: 17.3, 17.4, 7.2, 9.2, 9.3_

  - [x] 3.4 Wrap application with context providers



    - Update main.jsx or App.jsx to wrap application with AuthContext, AdminContext, and ReportsContext
    - Ensure correct provider nesting order (Auth → Admin → Reports)
    - _Requirements: 17.5_

- [x] 4. Create routing structure and protected routes
  - [x] 4.1 Implement ProtectedRoute component
    - Create ProtectedRoute component that checks user role from AuthContext




    - Implement redirect logic for unauthorized access (User trying to access Admin routes and vice versa)
    - Handle unauthenticated state by redirecting to role selection screen
    - _Requirements: 16.2, 16.3, 16.4_

  - [x] 4.2 Set up React Router with role-based routes
    - Configure React Router in App.jsx with routes for User Panel and Admin Panel
    - Wrap User Panel routes with ProtectedRoute requiring User role



    - Wrap Admin Panel routes with ProtectedRoute requiring Admin role
    - Create route structure matching the design document
    - _Requirements: 16.1, 16.2, 16.3, 16.4_



- [x] 5. Build common layout components
  - [x] 5.1 Create Header component



    - Build Header with project title "Disaster Preparedness Portal"
    - Add search bar with onSearch callback prop
    - Implement responsive design with mobile menu toggle
    - Style with Tailwind CSS using blue primary colors
    - _Requirements: 1.1, 19.1, 19.2, 19.3, 20.1_



  - [x] 5.2 Create Sidebar component
    - Build collapsible sidebar with menu items prop
    - Implement collapse/expand toggle functionality
    - Add active route highlighting using React Router's useLocation
    - Implement responsive behavior (auto-collapse below 768px with hamburger menu)
    - Maintain sidebar state during navigation
    - Style with Tailwind CSS


    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 19.1, 19.2, 19.3_

  - [x] 5.3 Create NewsTicker component
    - Build horizontal scrolling ticker bar


    - Implement continuous right-to-left CSS animation
    - Add seamless looping when content reaches left edge
    - Display multiple news items with visual separators
    - Load news items from AdminContext
    - Style with Tailwind CSS using appropriate alert colors
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_

  - [x] 5.4 Create StatCard component
    - Build reusable stat card with icon, label, and value props
    - Implement responsive grid layout support
    - Style with Tailwind CSS using color prop for theming
    - _Requirements: 8.2, 8.4_


  - [x] 5.5 Create UserLayout and AdminLayout components
    - Build UserLayout with Header, Sidebar, NewsTicker, and children
    - Build AdminLayout with admin-specific header, navigation, and children (no news ticker)
    - Ensure both layouts are fully responsive
    - _Requirements: 1.1, 2.1, 19.1, 19.2, 19.3_

- [x] 6. Implement User Panel pages

  - [x] 6.1 Create User Dashboard page

    - Build dashboard landing page with welcome message

    - Display quick access cards to main features
    - Style with Tailwind CSS in responsive grid layout
    - _Requirements: 1.1, 1.2, 19.1, 19.2, 19.3_



  - [x] 6.2 Create Training Videos page


    - Build video list page displaying thumbnails grouped by disaster category
    - Load video data from AdminContext
    - Implement category filtering/grouping UI
    - Add click handlers to navigate to video player page
    - Display placeholder message when no videos exist in category


    - Style with Tailwind CSS in responsive grid


    - _Requirements: 3.1, 3.2, 3.5, 19.1, 19.2, 19.3_

  - [x] 6.3 Create VideoPlayer page
    - Build video player page with video element

    - Display video title, category, and description
    - Load video data from route params and AdminContext
    - Implement back navigation to Training Videos page
    - Style with Tailwind CSS
    - _Requirements: 3.2, 3.3, 3.4_

  - [x] 6.4 Create Mock Drills list page
    - Build mock drills list displaying available quizzes with titles and categories
    - Load mock drill data from AdminContext
    - Add click handlers to start a mock drill (navigate to quiz page)
    - Style with Tailwind CSS in responsive card layout
    - _Requirements: 4.1, 19.1, 19.2, 19.3_

  - [x] 6.5 Create MockDrillQuiz component
    - Build quiz interface presenting 10 MCQs one at a time
    - Implement radio button options for each question
    - Add next/previous navigation between questions
    - Track user answers in component state
    - Implement submit functionality that calculates score
    - Navigate to results page on submission
    - _Requirements: 4.2, 4.3_


  - [x] 6.6 Create MockDrillResults component
    - Build results page displaying score (correct/total)
    - Implement pie chart using Recharts showing Correct, Wrong, and Skipped distribution
    - Store result in local state with Firebase-ready structure (userId, drillId, score, timestamp)
    - Add button to return to mock drills list
    - Style with Tailwind CSS
    - _Requirements: 4.3, 4.4, 4.5_


  - [x] 6.7 Create Map of India page

    - Build map page with large interactive map placeholder
    - Implement search bar for location queries with zoom animation effect
    - Display disaster markers with distinct icons for different types (Cyclone, Flood, Landslide, Earthquake)
    - Load disaster data from AdminContext
    - Add click handlers on markers to open DisasterInfoPanel
    - Style with Tailwind CSS
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 19.1, 19.2, 19.3_

  - [x] 6.8 Create DisasterInfoPanel component

    - Build right-side sliding panel component
    - Display disaster type, basic info, best practices, and safe actions
    - Implement close functionality
    - Style with Tailwind CSS using appropriate color coding
    - _Requirements: 5.3, 20.1, 20.2, 20.3_

  - [x] 6.9 Create Do's & Don'ts page


    - Build page displaying content organized by disaster type categories
    - Implement category selection/filtering UI
    - Display do's with green indicators and don'ts with red indicators
    - Use icon-based layout for clear visual distinction
    - Load content from AdminContext
    - Display placeholder message when no content exists for category
    - Style with Tailwind CSS
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 20.2, 20.3_

  - [x] 6.10 Create My Reports page


    - Build report submission form with image upload, description textarea, and location input fields
    - Implement form validation (all fields required)
    - Add submit handler that calls ReportsContext.submitReport
    - Display success confirmation and clear form on successful submission
    - Display validation error messages for incomplete submissions
    - Show list of user's previously submitted reports with status badges
    - Style with Tailwind CSS
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 19.4_


  - [x] 6.11 Create Help/About page

    - Build informational page with portal description and usage instructions
    - Add contact information and emergency numbers
    - Style with Tailwind CSS
    - _Requirements: 1.1_

- [x] 7. Implement Admin Panel pages
  - [x] 7.1 Create Admin Dashboard page


    - Build dashboard with stat cards for Registered Users, Average Preparation Score, Total Mock Drills Completed, and Active Alerts
    - Calculate statistics from mock data (users count, average of all drill scores, total drills completed, active news ticker count)
    - Use StatCard component for each metric
    - Implement responsive grid layout
    - Load data from AdminContext and calculate stats
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 19.1, 19.2, 19.3_

  - [x] 7.2 Create Manage Users page
    - Build user management table listing all users with name, email, and registration date
    - Load user data from mock data/users.json
    - Implement row click to display user details modal/panel
    - Display user's mock drill history with drill name, score, and completion date in chronological order
    - Calculate and display average mock drill score for each user
    - Style with Tailwind CSS in responsive table layout
    - _Requirements: 15.1, 15.2, 15.3, 15.4, 15.5, 19.1, 19.2_

  - [x] 7.3 Create Manage Reports page
    - Build reports management interface displaying all user-submitted reports
    - Display thumbnail images, descriptions, locations, and submitter names
    - Implement Approve and Reject buttons for each report
    - Update report status in ReportsContext on approve/reject actions
    - Display status with color-coded badges (pending: yellow, approved: green, rejected: red)
    - Load reports from ReportsContext
    - Style with Tailwind CSS in responsive card/grid layout
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 20.2, 20.3, 20.4_

  - [x] 7.4 Create Upload Videos page
    - Build video upload form with fields for video file, title, category dropdown, and description
    - Implement form validation (all fields required)
    - Add submit handler that calls AdminContext function to add video with Firebase Storage-compatible path structure
    - Display list of uploaded videos with edit and delete buttons
    - Implement delete functionality with confirmation dialog
    - Validate video file types (mp4, webm, ogg) and display error for unsupported formats
    - Style with Tailwind CSS
    - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5, 19.4_

  - [x] 7.5 Create Manage Mock Drills page
    - Build mock drill creation form with title input and 10 MCQ question fields
    - For each question, provide inputs for question text, four answer options, and correct answer selection
    - Implement form validation ensuring all 10 questions are complete
    - Add submit handler that calls AdminContext function to add mock drill
    - Display list of existing mock drills with edit and delete buttons
    - Implement edit functionality that pre-populates form with existing drill data
    - Implement delete functionality with confirmation dialog
    - Style with Tailwind CSS
    - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.5_

  - [x] 7.6 Create Manage Do's & Don'ts page
    - Build form to add new do's and don'ts items with disaster type dropdown, item type selection (do/don't), and description textarea
    - Implement form validation (all fields required)
    - Add submit handler that calls AdminContext function to add item
    - Display existing items grouped by disaster category
    - Implement edit and delete buttons for each item
    - Implement delete functionality with confirmation dialog
    - Style with Tailwind CSS using green for do's and red for don'ts
    - _Requirements: 12.1, 12.2, 12.3, 12.4, 12.5, 20.2, 20.3_

  - [x] 7.7 Create Manage News Ticker page
    - Build form to add news ticker items with alert text input and priority level dropdown
    - Implement form validation (text required)
    - Add submit handler that calls AdminContext function to add ticker item
    - Display list of current ticker items with their text and priority
    - Implement delete functionality with confirmation dialog
    - Ensure ticker items are ordered by priority and timestamp
    - Style with Tailwind CSS
    - _Requirements: 13.1, 13.2, 13.3, 13.4, 13.5_

  - [x] 7.8 Create Admin Map page
    - Build large detailed map page with disaster markers
    - Implement disaster type filter dropdown
    - Filter displayed markers based on selected disaster type
    - Add click handlers on markers to open editable disaster details panel
    - Build right-side panel with form to edit disaster information
    - Implement save functionality that calls AdminContext to update disaster data
    - Display map with larger dimensions than User Panel map
    - Style with Tailwind CSS
    - _Requirements: 14.1, 14.2, 14.3, 14.4, 14.5, 19.1, 19.2, 19.3_

- [x] 8. Implement responsive design and accessibility
  - [x] 8.1 Test and refine mobile responsiveness (below 768px)
    - Test all User Panel pages on mobile viewport
    - Test all Admin Panel pages on mobile viewport
    - Ensure sidebar collapses and hamburger menu works
    - Verify single-column layouts render correctly
    - Ensure touch-friendly button sizes (minimum 44x44px)
    - _Requirements: 19.1, 19.4_

  - [x] 8.2 Test and refine tablet responsiveness (768px - 1024px)
    - Test all pages on tablet viewport
    - Verify adjusted spacing and multi-column layouts
    - Ensure navigation remains functional
    - _Requirements: 19.2_

  - [x] 8.3 Test and refine desktop layout (above 1024px)
    - Test all pages on desktop viewport
    - Verify full sidebar and multi-column content display correctly
    - Ensure optimal use of screen space
    - _Requirements: 19.3_

  - [x] 8.4 Verify color contrast and accessibility
    - Test all text and interactive elements for WCAG AA contrast ratios
    - Ensure color-coded elements (do's/don'ts, status badges) have sufficient contrast
    - Verify alert colors (red, yellow, green) are distinguishable
    - _Requirements: 20.1, 20.2, 20.3, 20.4, 20.5_

- [x] 9. Create documentation
  - [x] 9.1 Update README with project overview
    - Document project purpose and features
    - List technology stack
    - Provide installation and setup instructions
    - _Requirements: All_

  - [x] 9.2 Document folder structure in README
    - Explain organization of components, contexts, services, data, and layouts
    - Describe purpose of each major directory
    - _Requirements: All_

  - [x] 9.3 Document Firebase integration guide in README
    - Explain how to replace mock data with Firebase Realtime Database calls
    - Provide examples of updating context providers
    - Document Firebase configuration steps
    - Reference the databaseURL: https://deepsightsih2025-default-rtdb.asia-southeast1.firebasedatabase.app
    - _Requirements: 18.1, 18.2, 18.3, 18.4, 18.5_

  - [x] 9.4 Document future enhancements in README
    - Explain how to integrate real map data (Mapbox/Leaflet)
    - Describe process for adding admin authentication
    - Document deployment considerations
    - _Requirements: All_

- [x] 10. Final testing and polish
  - Ensure all navigation links work correctly
  - Verify all forms submit and validate properly
  - Test role-based routing and protected routes
  - Verify news ticker animation is smooth
  - Test mock drill quiz flow end-to-end
  - Verify pie chart renders correctly in drill results
  - Test report submission and admin approval workflow
  - Verify all admin CRUD operations work correctly
  - Check console for errors and warnings
  - Verify responsive design on multiple screen sizes
  - _Requirements: All_
