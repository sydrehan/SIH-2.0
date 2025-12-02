# Requirements Document

## Introduction

The Disaster-Preparedness Web Portal is a comprehensive front-end web application designed to enhance public safety and disaster readiness. The system provides two distinct interfaces: a User Panel for citizens to access training materials, participate in mock drills, view disaster information, and submit reports; and an Admin Panel for managing content, monitoring user activity, and moderating reports. Built with React (Vite) and Tailwind CSS, the application is architected with a Firebase-ready structure to facilitate future backend integration without requiring significant refactoring.

## Glossary

- **User Panel**: The citizen-facing interface providing access to training materials, mock drills, disaster maps, and reporting features
- **Admin Panel**: The administrative interface for content management, user monitoring, and report moderation
- **Mock Drill**: An interactive multiple-choice quiz containing 10 questions designed to test disaster preparedness knowledge
- **News Ticker**: A horizontally scrolling bar displaying latest disaster alerts and announcements
- **Disaster Marker**: A visual indicator on the map representing a specific disaster event or risk zone
- **User Report**: A citizen-submitted report containing an image, description, and location information about a disaster or safety concern
- **Firebase-Ready Structure**: An architectural pattern where components and services are organized to allow seamless Firebase integration by replacing mock data sources with actual Firebase calls
- **Training Video**: Educational video content categorized by disaster type (Cyclone, Earthquake, Flood, etc.)
- **Do's & Don'ts Section**: Categorized safety guidelines and best practices for different disaster scenarios
- **System**: The Disaster-Preparedness Web Portal application

## Requirements

### Requirement 1

**User Story:** As a user, I want to navigate through different sections of the portal using a collapsible sidebar menu, so that I can easily access training materials, mock drills, maps, and other resources.

#### Acceptance Criteria

1. WHEN the User Panel loads, THE System SHALL display a left sidebar containing menu entries for Dashboard, Training Videos, Mock Drills, Map of India, Do's & Don'ts, My Reports, and Help/About
2. WHEN a user clicks a sidebar menu item, THE System SHALL navigate to the corresponding page and highlight the active menu item
3. WHEN a user clicks the collapse toggle, THE System SHALL collapse or expand the sidebar while maintaining navigation functionality
4. WHEN the viewport width is below tablet breakpoint, THE System SHALL automatically collapse the sidebar and provide a hamburger menu toggle
5. THE System SHALL maintain sidebar state (collapsed or expanded) during navigation between pages

### Requirement 2

**User Story:** As a user, I want to see a scrolling news ticker with latest disaster alerts, so that I can stay informed about current emergencies and warnings.

#### Acceptance Criteria

1. WHEN any page in the User Panel loads, THE System SHALL display a horizontal news ticker bar below the header
2. THE System SHALL animate news ticker content from right to left continuously without interruption
3. WHEN the news ticker content reaches the left edge, THE System SHALL seamlessly loop the content from the right edge
4. WHEN multiple news items exist, THE System SHALL display them in a continuous scrolling sequence with visual separators
5. THE System SHALL load news ticker content from a mock data source structured for future Firebase integration

### Requirement 3

**User Story:** As a user, I want to browse and watch training videos organized by disaster category, so that I can learn proper safety procedures for different emergency scenarios.

#### Acceptance Criteria

1. WHEN a user navigates to Training Videos page, THE System SHALL display video thumbnails grouped by disaster categories (Cyclone, Earthquake, Flood, etc.)
2. WHEN a user clicks a video thumbnail, THE System SHALL navigate to a video player page displaying the selected video
3. WHEN the video player page loads, THE System SHALL display the video title, category, and description alongside the video player
4. THE System SHALL load video data from a mock data source structured with Firebase Storage-compatible paths
5. THE System SHALL display a placeholder message when no videos exist in a category

### Requirement 4

**User Story:** As a user, I want to take mock drill quizzes and see my performance results, so that I can assess and improve my disaster preparedness knowledge.

#### Acceptance Criteria

1. WHEN a user navigates to Mock Drills page, THE System SHALL display a list of available mock drills with titles and categories
2. WHEN a user starts a mock drill, THE System SHALL present 10 multiple-choice questions one at a time with radio button options
3. WHEN a user completes all questions and submits, THE System SHALL calculate the score as correct answers divided by total questions
4. WHEN the score is calculated, THE System SHALL display a pie chart showing the distribution of Correct, Wrong, and Skipped answers
5. WHEN a score is submitted, THE System SHALL store the result in local state using a Firebase-ready data structure

### Requirement 5

**User Story:** As a user, I want to interact with a map of India showing disaster information, so that I can understand regional risks and safety measures.

#### Acceptance Criteria

1. WHEN a user navigates to Map of India page, THE System SHALL display a large interactive map placeholder with disaster markers
2. WHEN a user searches for a location in the map search bar, THE System SHALL animate a zoom effect to the searched location
3. WHEN a user clicks a disaster marker, THE System SHALL open a right-side information panel displaying disaster type, basic info, best practices, and safe actions
4. THE System SHALL display disaster markers for different types (Cyclone, Flood, Landslide, Earthquake) with distinct visual indicators
5. THE System SHALL load disaster data from a mock data source structured for future Firestore integration

### Requirement 6

**User Story:** As a user, I want to access categorized do's and don'ts for different disasters, so that I can quickly reference appropriate safety actions during emergencies.

#### Acceptance Criteria

1. WHEN a user navigates to Do's & Don'ts page, THE System SHALL display content organized by disaster type categories
2. WHEN a disaster category is selected, THE System SHALL display do's and don'ts in a clean icon-based layout with clear visual distinction
3. THE System SHALL display do's with green indicators and don'ts with red indicators for immediate recognition
4. THE System SHALL load do's and don'ts content from a mock data source structured for future Firestore integration
5. WHEN no content exists for a category, THE System SHALL display a placeholder message

### Requirement 7

**User Story:** As a user, I want to submit disaster reports with images and location information, so that I can contribute to community safety awareness.

#### Acceptance Criteria

1. WHEN a user navigates to My Reports page, THE System SHALL display a form with fields for image upload, description, and location
2. WHEN a user submits a report with all required fields, THE System SHALL store the report data in local state using a Firebase-ready structure
3. WHEN a report is submitted, THE System SHALL display a success confirmation and clear the form fields
4. WHEN a user attempts to submit without required fields, THE System SHALL prevent submission and display validation error messages
5. THE System SHALL structure report data to include user identification for future Firebase Authentication integration

### Requirement 8

**User Story:** As an admin, I want to view dashboard statistics about user activity and system usage, so that I can monitor the portal's effectiveness.

#### Acceptance Criteria

1. WHEN an admin navigates to the Admin Panel dashboard, THE System SHALL display stat cards showing Registered Users, Average Preparation Score, Total Mock Drills Completed, and Active Alerts
2. THE System SHALL display each stat card with a numerical value, descriptive label, and relevant icon
3. THE System SHALL load statistics from mock data sources structured for future Firestore aggregation queries
4. THE System SHALL arrange stat cards in a responsive grid layout that adapts to different screen sizes
5. WHEN stat values change, THE System SHALL update the displayed values without requiring page refresh

### Requirement 9

**User Story:** As an admin, I want to view and manage user-submitted reports, so that I can moderate content and respond to safety concerns.

#### Acceptance Criteria

1. WHEN an admin navigates to Manage Reports page, THE System SHALL display all user-submitted reports with thumbnail images, descriptions, locations, and submitter names
2. WHEN an admin clicks Approve on a report, THE System SHALL update the report status to approved in local state
3. WHEN an admin clicks Reject on a report, THE System SHALL update the report status to rejected in local state
4. THE System SHALL display report status visually with color-coded badges (pending, approved, rejected)
5. THE System SHALL structure report management operations for future Firestore update integration

### Requirement 10

**User Story:** As an admin, I want to upload and manage training videos, so that I can provide up-to-date educational content to users.

#### Acceptance Criteria

1. WHEN an admin navigates to Upload Videos page, THE System SHALL display a form with fields for video file, title, category, and description
2. WHEN an admin submits a video with all required fields, THE System SHALL add the video to the mock data source with a Firebase Storage-compatible path structure
3. WHEN an admin views the video management list, THE System SHALL display all uploaded videos with edit and delete action buttons
4. WHEN an admin clicks delete on a video, THE System SHALL remove the video from the mock data source after confirmation
5. THE System SHALL validate video file types and display error messages for unsupported formats

### Requirement 11

**User Story:** As an admin, I want to create and manage mock drill quizzes, so that I can provide assessment tools for users to test their preparedness knowledge.

#### Acceptance Criteria

1. WHEN an admin navigates to Manage Mock Drills page, THE System SHALL display a form to create a new mock drill with title and 10 MCQ questions
2. WHEN creating a mock drill, THE System SHALL allow the admin to input question text, four answer options, and mark the correct answer for each of 10 questions
3. WHEN an admin submits a complete mock drill, THE System SHALL add it to the mock data source with a Firebase-ready structure
4. WHEN an admin views existing mock drills, THE System SHALL display a list with edit and delete action buttons
5. WHEN an admin edits a mock drill, THE System SHALL pre-populate the form with existing data and update the mock data source on submission

### Requirement 12

**User Story:** As an admin, I want to manage do's and don'ts content for different disaster types, so that I can provide accurate safety guidance to users.

#### Acceptance Criteria

1. WHEN an admin navigates to Manage Do's & Don'ts page, THE System SHALL display a form to add new do's and don'ts items by disaster category
2. WHEN an admin submits a new item, THE System SHALL require selection of disaster type, item type (do or don't), and description text
3. WHEN an admin submits a valid item, THE System SHALL add it to the mock data source structured for Firestore integration
4. WHEN an admin views existing items, THE System SHALL display them grouped by disaster category with edit and delete actions
5. WHEN an admin deletes an item, THE System SHALL remove it from the mock data source after confirmation

### Requirement 13

**User Story:** As an admin, I want to manage news ticker content, so that I can keep users informed about current alerts and announcements.

#### Acceptance Criteria

1. WHEN an admin navigates to Manage News Ticker page, THE System SHALL display a list of current news ticker items with their text content
2. WHEN an admin adds a new ticker item, THE System SHALL require input of alert text and priority level
3. WHEN an admin submits a new ticker item, THE System SHALL add it to the mock data source and display it in the User Panel news ticker
4. WHEN an admin deletes a ticker item, THE System SHALL remove it from the mock data source and stop displaying it in the User Panel
5. THE System SHALL order ticker items by priority level and creation timestamp

### Requirement 14

**User Story:** As an admin, I want to view and filter disaster information on a detailed map, so that I can manage disaster data and monitor regional risks.

#### Acceptance Criteria

1. WHEN an admin navigates to the Admin Panel map page, THE System SHALL display a large map with all disaster markers visible
2. WHEN an admin applies a disaster type filter, THE System SHALL show only markers matching the selected disaster type
3. WHEN an admin clicks a disaster marker, THE System SHALL open a right-side panel with editable disaster details
4. WHEN an admin updates disaster information, THE System SHALL save changes to the mock data source structured for Firestore integration
5. THE System SHALL display the map with larger dimensions and additional controls compared to the User Panel map

### Requirement 15

**User Story:** As an admin, I want to view user information and their mock drill performance, so that I can understand user engagement and preparedness levels.

#### Acceptance Criteria

1. WHEN an admin navigates to Manage Users page, THE System SHALL display a table listing all users with name, email, and registration date
2. WHEN an admin clicks on a user row, THE System SHALL display detailed information including all completed mock drill scores
3. THE System SHALL calculate and display the user's average mock drill score across all completed drills
4. THE System SHALL load user data from a mock data source structured for future Firebase Authentication integration
5. THE System SHALL display user mock drill history in chronological order with drill name, score, and completion date

### Requirement 16

**User Story:** As a developer, I want the application to use role-based routing, so that users and admins access appropriate interfaces based on their roles.

#### Acceptance Criteria

1. WHEN the application initializes, THE System SHALL load user role from a mock authentication context structured for Firebase Authentication integration
2. WHEN a user with User role attempts to access an admin route, THE System SHALL redirect to the User Panel dashboard
3. WHEN a user with Admin role attempts to access a user route, THE System SHALL redirect to the Admin Panel dashboard
4. THE System SHALL implement route protection using React Router with role-checking logic in a reusable component
5. WHEN no authenticated user exists, THE System SHALL display a role selection screen for mock authentication purposes

### Requirement 17

**User Story:** As a developer, I want the application to use React Context for state management, so that authentication, admin data, and reports can be accessed throughout the component tree.

#### Acceptance Criteria

1. THE System SHALL implement an AuthContext providing mock user authentication state and role information
2. THE System SHALL implement an AdminContext providing access to admin-managed content (videos, drills, do's & don'ts, news ticker)
3. THE System SHALL implement a ReportsContext providing access to user-submitted reports and report management functions
4. THE System SHALL structure all context providers with methods that can be replaced with Firebase calls without changing component implementations
5. THE System SHALL wrap the application root with all context providers in the correct dependency order

### Requirement 18

**User Story:** As a developer, I want Firebase service configuration and placeholders prepared, so that backend integration can be added later with minimal code changes.

#### Acceptance Criteria

1. THE System SHALL include a firebase.js configuration file with Firebase Realtime Database initialization using the provided databaseURL (https://deepsightsih2025-default-rtdb.asia-southeast1.firebasedatabase.app)
2. THE System SHALL include a services/firebase/ directory containing placeholder files for auth.js, database.js, and storage.js
3. WHEN mock data functions are called, THE System SHALL use a consistent API pattern that matches Firebase Realtime Database SDK method signatures
4. THE System SHALL structure all data models to match Firebase Realtime Database JSON structures with proper field naming conventions
5. THE System SHALL include comments in placeholder files documenting the Firebase methods that will replace mock implementations

### Requirement 19

**User Story:** As a user or admin, I want the application to be fully responsive, so that I can access all features on desktop, tablet, and mobile devices.

#### Acceptance Criteria

1. WHEN the viewport width is below 768px, THE System SHALL adapt the layout to mobile-optimized single-column designs
2. WHEN the viewport width is between 768px and 1024px, THE System SHALL adapt the layout to tablet-optimized designs with adjusted spacing
3. WHEN the viewport width is above 1024px, THE System SHALL display the full desktop layout with sidebar and multi-column content
4. THE System SHALL ensure all interactive elements have touch-friendly sizes (minimum 44x44px) on mobile devices
5. THE System SHALL test and verify responsive behavior for all pages in User Panel and Admin Panel

### Requirement 20

**User Story:** As a user or admin, I want the application to use a professional color scheme appropriate for a government safety portal, so that the interface conveys trust and clarity.

#### Acceptance Criteria

1. THE System SHALL use blue color variants for primary UI elements and safe status indicators
2. THE System SHALL use red color variants for alert messages, danger warnings, and don't items
3. THE System SHALL use green color variants for success messages, safe status, and do items
4. THE System SHALL use yellow color variants for warning messages and caution indicators
5. THE System SHALL maintain sufficient color contrast ratios (WCAG AA standard) for all text and interactive elements
