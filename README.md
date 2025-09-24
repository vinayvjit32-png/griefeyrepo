# Grievance Mobile App

A React Native mobile application for submitting and tracking grievances to various government departments.

## Features

### 1. Login Screen
- Simple mobile number-based authentication
- Mobile number validation (10-digit Indian mobile numbers)
- Stores user session locally

### 2. Dashboard Screen
- Status overview with three boxes: Submitted, Pending, Closed
- List of all grievances with:
  - Token ID for each grievance
  - Likes and upvotes functionality
  - View details button
  - Status indicators
- Pull-to-refresh functionality
- Submit new grievance button

### 3. Submit Grievance Screen
- Form with title and description fields
- Department selection dropdown with options:
  - Water Supply, Electricity, Roads & Infrastructure
  - Waste Management, Street Lighting, Drainage & Sewerage
  - Parks & Gardens, Public Transport, Traffic Management
  - Building Permissions, Health & Sanitation, Education, Others
- Image upload functionality (multiple images supported)
- Auto token ID generation upon submission
- Data saved to local storage

### 4. Ticket Details Screen
- Complete grievance information display
- Image gallery for attached photos
- Interactive likes and upvotes
- Status and timestamp information

## Technical Stack

- **Framework**: React Native 0.72.6
- **Navigation**: React Navigation 6
- **Storage**: AsyncStorage for local data persistence
- **Image Handling**: react-native-image-picker
- **UI Components**: Custom styled components
- **TypeScript**: Full TypeScript support

## Installation

1. Install dependencies:
```bash
npm install
```

2. For iOS (macOS only):
```bash
cd ios && pod install && cd ..
```

3. Run the application:

For Android:
```bash
npm run android
```

For iOS:
```bash
npm run ios
```

## Data Structure

The app uses local storage to maintain:
- User authentication state
- Grievance records with unique token IDs
- Status tracking (submitted/pending/closed)
- Community interactions (likes/upvotes)
- Image attachments

## App Flow

1. **Login**: User enters 10-digit mobile number
2. **Dashboard**: View all grievances and status overview
3. **Submit**: Create new grievance with department selection and images
4. **Details**: View complete grievance information and interact with likes/upvotes

## Directory Structure

```
src/
├── screens/          # All screen components
├── components/       # Reusable UI components
├── utils/           # Utility functions and database service
├── styles/          # Styling and theme definitions
└── types/           # TypeScript type definitions
```

## Key Features

- **Offline-first**: All data stored locally with AsyncStorage
- **Image Support**: Multiple image attachments per grievance
- **Token Generation**: Unique token IDs for tracking
- **Status Management**: Three-tier status system
- **Community Features**: Likes and upvotes for community engagement
- **Responsive Design**: Optimized for mobile devices
- **TypeScript**: Full type safety and better development experience

## Future Enhancements

- Backend API integration
- Push notifications for status updates
- Advanced search and filtering
- Multi-language support
- User profiles and authentication improvements