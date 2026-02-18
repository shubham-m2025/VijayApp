# Talk With Vijay - Project Requirements Document (PRD)

## Original Problem Statement
Build a website for "Talk With Vijay" - a YouTube channel focused on public opinions and street interviews. The website should showcase videos, allow users to submit their opinions, provide information about the channel, enable contact for collaborations, and offer support options.

## User Personas
1. **Viewers**: People interested in watching real public opinions and street interviews
2. **Contributors**: Users who want to share their opinions through the website
3. **Collaborators**: Brands, NGOs, and creators seeking partnerships
4. **Supporters**: Fans who want to financially support the channel

## Architecture
- **Frontend**: React with Tailwind CSS + Shadcn UI components
- **Backend**: FastAPI (Python)
- **Database**: MongoDB
- **Styling**: Modern, professional design with orange/coral color scheme

## Core Requirements (Static)
1. **6 Main Pages**:
   - Home: Hero section, latest videos, featured videos, stats, about section, CTA
   - Videos: All videos with category filtering (Job, Students, Funny, Social)
   - About: Channel story, mission, values, journey timeline
   - Contact: Contact form, social links, collaboration info
   - Submit Opinion: Form for users to submit their opinions
   - Support: QR code, UPI ID, support reasons

2. **Features**:
   - Responsive navigation header with sticky positioning
   - Category-based video filtering
   - Interactive video cards with hover effects
   - Form submissions with toast notifications
   - Social media integration
   - Footer with quick links

3. **Design System**:
   - Primary colors: Orange (#ff6347) to Coral (#ff8a70)
   - Font: Inter (Google Fonts)
   - Smooth animations and transitions
   - Shadcn UI components for consistency
   - Mobile-responsive design

## What's Been Implemented (December 2024)

### Phase 1: Frontend with Mock Data ✅
**Date**: December 2024

1. **Core Components Created**:
   - Header with navigation and sticky positioning
   - Footer with social links and quick navigation
   - VideoCard component with hover effects and category badges
   - Mock data file with 8 sample videos, categories, and testimonials

2. **All 6 Pages Implemented**:
   - ✅ Home page: Full hero section, stats, latest videos, featured videos, about preview, CTA sections
   - ✅ Videos page: Grid layout with category filtering tabs
   - ✅ About page: Mission, vision, values, journey timeline
   - ✅ Contact page: Contact form with email, YouTube, Instagram links
   - ✅ Submit Opinion page: Opinion submission form with guidelines
   - ✅ Support page: QR code placeholder, UPI ID with copy functionality

3. **UI/UX Features**:
   - Smooth scroll behavior
   - Hover animations on cards
   - Toast notifications (Sonner)
   - Active navigation indicators
   - Mobile-responsive hamburger menu
   - Category badges with contextual colors
   - Gradient CTAs with proper contrast

4. **Design Quality**:
   - Professional modern aesthetic
   - Orange/coral color scheme (avoiding prohibited color combinations)
   - Inter font family
   - Proper spacing and alignment
   - Shadow and depth effects
   - Accessible focus states

## API Contracts (For Backend Implementation)

### 1. Videos API
```
GET /api/videos
Response: [{ id, title, thumbnail, category, views, uploadDate, youtubeUrl }]

GET /api/videos?category=job
Response: Filtered videos by category
```

### 2. Opinion Submission API
```
POST /api/opinions
Body: { name, city, opinion }
Response: { success: true, message: "Opinion submitted" }
```

### 3. Contact Form API
```
POST /api/contact
Body: { name, email, message }
Response: { success: true, message: "Message sent" }
```

## Mocked Data (mock.js)
Currently, the following data is mocked:
- **mockVideos**: 8 video entries with thumbnails from Unsplash
- **categories**: 5 categories (All, Job, Students, Funny, Social)
- **testimonials**: 3 sample user opinions
- **stats**: Channel statistics (200+ videos, 50K+ subscribers, 5M+ views, 25+ cities)

## Prioritized Backlog

### P0 - Critical (Next Phase)
1. **Backend Development**:
   - Set up MongoDB collections (videos, opinions, contacts)
   - Create API endpoints for videos, opinions, and contact
   - Integrate real YouTube video data
   - Connect forms to backend APIs
   - Remove mock data and connect to live APIs

2. **Video Management**:
   - Admin panel for adding/editing videos
   - YouTube API integration for automatic video fetching
   - Video search functionality

### P1 - Important
1. Real QR code image upload for support page
2. Email notification system for form submissions
3. Opinion moderation system
4. Video analytics and tracking
5. SEO optimization (meta tags, Open Graph)
6. Performance optimization (lazy loading, image optimization)

### P2 - Nice to Have
1. User authentication for opinion tracking
2. Comments section on videos
3. Newsletter subscription
4. Social sharing buttons
5. Blog section for written content
6. Multi-language support
7. Dark mode toggle
8. Video playlist feature

## Next Tasks
1. ✅ Create all 6 pages with mock data
2. ⏳ Backend API development for videos
3. ⏳ Backend API for opinion submission
4. ⏳ Backend API for contact form
5. ⏳ Replace mock data with real data from backend
6. ⏳ Testing with real data flow
7. ⏳ Add real YouTube video links
8. ⏳ Upload real QR code image

## Notes
- Frontend is fully functional with mock data
- All interactions (form submissions, filtering, navigation) work
- Design follows modern web standards with smooth animations
- Ready for backend integration
- Mobile-responsive and accessible
