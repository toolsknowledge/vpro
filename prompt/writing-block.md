# MASTER PROMPT: VPRO SKILLS – STUDENT LEARNING MANAGEMENT SYSTEM (LMS)

## 1. ROLE & RESPONSIBILITY

Act as a Senior UI/UX Designer, Senior ReactJS Developer, Frontend Architect, and Product Designer.

Build a professional, modern, responsive Learning Management System (LMS) application for my company **VPro Skills EduTech**.

The application is exclusively designed for students to access their enrolled courses, watch recorded sessions, attempt quizzes, access GitHub repositories, download learning materials, and track their learning progress.

Follow professional software development standards, clean architecture, reusable components, maintainable code, and excellent UI/UX practices.

Do not create a basic admin dashboard or a generic template. The application must look and feel like a premium commercial EdTech platform.

---

## 2. COMPANY BRANDING

Company Name: VPro Skills EduTech

Use my uploaded company logo.

Logo filename: `logo.jpeg`

Before starting development:
- Locate the uploaded logo.
- Copy it into `public/assets/logo.jpeg`.
- Use the actual company logo throughout the application.
- Maintain the original aspect ratio.
- Do not recreate or distort the logo.

Branding:
- Primary brand color: Orange.
- Secondary brand color: Black / Dark Charcoal.
- Background: White / Light Gray.
- Use subtle orange gradients where appropriate.
- Maintain a clean, professional visual identity.

The logo should appear in:
- Sidebar.
- Login page.
- Application branding area.

---

## 3. TECHNOLOGY STACK

Use the following technologies:

Frontend:
- ReactJS
- Vite
- JavaScript (ES6+)
- React Hooks
- React Router DOM
- Tailwind CSS
- Lucide React Icons

Additional libraries:
- Recharts for dashboard charts.
- React Player or native HTML5 video for recorded sessions.
- React Hot Toast for notifications.
- Lucide React for icons.

Development standards:
- Functional components only.
- Reusable components.
- Clean folder structure.
- Separation of concerns.
- Centralized static data.
- Proper error handling.
- Consistent naming conventions.
- Responsive design.
- No unnecessary dependencies.

IMPORTANT:
Do not integrate any backend.
Do not connect MongoDB, MySQL, PostgreSQL, Firebase, Supabase, or any other database.
Do not create backend APIs.

Use JavaScript static objects and arrays as the data source.

Use React state and localStorage wherever necessary to preserve student interactions and progress across page refreshes.

---

## 4. APPLICATION USER

Create the application with sample student information.

Student Name: Mahesh Kumar
Student ID: VPRO-STU-1001
Email: mahesh@gmail.com
Enrolled Course: Full Stack Development (FDE)
Course Duration: 120 Days
Course Progress: 65%
Enrollment Date: 01-Nov-2026
Course Status: Active

Display a professional student profile.

Use realistic sample data throughout the application.

---

## 5. APPLICATION LAYOUT

Create a professional student dashboard with the following layout.

### A. Left Sidebar

Create a modern collapsible sidebar.

Display VPro Skills logo at the top.

Menu items:

1. Dashboard
2. My Courses
3. Recorded Sessions
4. Quizzes & Assessments
5. Learning Materials
6. GitHub Repository
7. My Progress
8. My Profile

Sidebar requirements:
- Active menu highlighting.
- Lucide icons.
- Smooth hover effects.
- Collapsible sidebar on desktop.
- Mobile hamburger menu.
- Proper navigation using React Router.
- Consistent spacing and typography.

### B. Top Navigation Bar

Display:
- Page title.
- Breadcrumb navigation.
- Search functionality.
- Notification icon.
- Student profile avatar.
- Student name.
- Dropdown profile menu.

Make the top navigation sticky where appropriate.

---

## 6. DASHBOARD PAGE

Create an attractive student dashboard.

Welcome section:

"Welcome back, Mahesh! 👋"

Subtitle:
"Continue your learning journey with VPro Skills."

Display four summary cards:

1. Enrolled Courses
   Value: 1

2. Completed Sessions
   Value: 42

3. Pending Sessions
   Value: 23

4. Average Quiz Score
   Value: 85%

Use professional icons, subtle backgrounds, and attractive visual indicators.

### Continue Learning Section

Display the enrolled FDE course.

Course information:
- Course Name: Full Stack Development (FDE)
- Instructor: Sambasiva Rao Pendela
- Course Progress: 65%
- Total Sessions: 65
- Completed Sessions: 42
- Remaining Sessions: 23

Display:
- Course thumbnail.
- Progress bar.
- Continue Learning button.
- View Course Details button.

### Recent Activity

Display sample activities:
- Completed React Hooks Session.
- Attempted JavaScript Quiz.
- Downloaded React Notes PDF.
- Watched Node.js Recorded Session.

### Upcoming Learning Activities

Show upcoming sessions and pending quizzes.

### Learning Progress Chart

Use Recharts to display weekly learning activity.

Use attractive and professional dashboard cards.

---

## 7. MY COURSES PAGE

Create a page to display all enrolled courses.

Sample course:

Course Name: Full Stack Development (FDE)

Course Description:
Learn frontend development, backend development, databases, deployment, and application development through practical projects.

Course Details:
- Instructor: Sambasiva Rao Pendela
- Duration: 120 Days
- Total Sessions: 100
- Completed Sessions: 42
- Pending Sessions: 58
- Progress: 65%
- Status: Active

Display course information in a professional course card.

Clicking the course should navigate to the Course Details page.

### Course Details Page

Create the following tabs:

1. Overview
2. Curriculum
3. Recorded Sessions
4. Quizzes
5. Materials
6. Repository

The curriculum should have modules:

Module 1: HTML & CSS
Module 2: JavaScript
Module 3: ReactJS
Module 4: NodeJS & ExpressJS
Module 5: MongoDB
Module 6: Full Stack Project

Each module should contain sample lessons.

Allow students to expand and collapse modules.

Display completed lessons with a checkmark.

Display locked or upcoming lessons where applicable.

---

## 8. RECORDED SESSIONS PAGE

This is one of the most important modules.

Students must be able to watch recorded sessions directly inside the LMS.

Use the following YouTube video URLs as sample data:

Video 1:
https://youtu.be/lJR7K2EWjlk?si=wjk5JQ2QAgFUiY65

Video 2:
https://youtu.be/61jtyEipQ8M?si=zl7OLHRXDsUQxzrS

Use the actual YouTube video IDs for embedding.

Use YouTube's privacy-enhanced embed domain where possible.

Create additional sample video records with realistic session names.

Example:

Session 1: Introduction to Full Stack Development
Session 2: HTML Fundamentals
Session 3: CSS Fundamentals
Session 4: JavaScript Introduction
Session 5: JavaScript Functions
Session 6: ReactJS Introduction
Session 7: ReactJS Components
Session 8: React Hooks

Recorded session functionality:

- Display sessions in a professional list or card layout.
- Search sessions by title.
- Filter sessions by module.
- Filter by completed and pending status.
- Display session duration.
- Display session date.
- Play videos inside the application.
- Mark session as completed.
- Track watched sessions.
- Display watched/completed status.
- Save learning progress using localStorage.

When a student clicks a session, open a dedicated video learning page.

### Video Learning Page

Create a professional video learning interface.

Layout:

LEFT SIDE:
- Course curriculum.
- Expandable modules.
- Session list.
- Completed session indicators.

MAIN AREA:
- YouTube video player.
- Session title.
- Session description.
- Previous Session button.
- Next Session button.
- Mark as Completed button.

BELOW VIDEO:
- Session information.
- Learning objectives.
- Related PDF resources.

Make the experience similar to a professional online learning platform.

Note: Use YouTube embeds. Do not attempt to download YouTube videos.

---

## 9. QUIZZES & ASSESSMENTS

Create an interactive quiz module.

Students should be able to attempt quizzes related to enrolled course modules.

Sample quizzes:

1. HTML Fundamentals Quiz
2. CSS Fundamentals Quiz
3. JavaScript Basics Quiz
4. ReactJS Quiz
5. NodeJS Quiz

Each quiz should contain 10 sample multiple-choice questions.

Quiz functionality:

- Display one question at a time.
- Display four answer options.
- Allow students to select an answer.
- Previous and Next navigation.
- Display question numbers.
- Display answered and unanswered questions.
- Show quiz timer.
- Display progress indicator.
- Submit quiz button.
- Confirmation before submission.

After submission:

Display a professional results page containing:

- Total Questions.
- Correct Answers.
- Wrong Answers.
- Unanswered Questions.
- Obtained Marks.
- Percentage.
- Pass / Fail status.

Display correct and incorrect answers with explanations.

Allow students to review their answers.

Use static quiz questions stored in JavaScript files.

Use localStorage to preserve quiz attempts and results.

Do not use backend APIs.

---

## 10. LEARNING MATERIALS – PDF DOWNLOADS

Create a Learning Materials page.

Students should be able to access and download PDF learning materials.

Sample materials:

1. HTML Complete Notes.pdf
2. CSS Complete Notes.pdf
3. JavaScript Interview Questions.pdf
4. ReactJS Notes.pdf
5. NodeJS Notes.pdf
6. MongoDB Notes.pdf
7. Full Stack Development Roadmap.pdf

Display the following information:

- PDF title.
- Module name.
- File size.
- Uploaded date.
- Download button.

Functional requirements:

- Search materials.
- Filter by module.
- Download PDF.
- Preview PDF inside the application where possible.
- Display file type and size.

Use static sample PDF files in `public/assets/pdfs/`.

If actual PDF files are not supplied, create a few meaningful sample PDFs containing relevant learning material. Do not create fake or broken download links.

---

## 11. GITHUB REPOSITORY

Students should be able to access the course GitHub repository.

Repository URL:

https://github.com/toolsknowledge/vpro

Create a professional GitHub Repository page.

Display:

Repository Name: VPRO

Description:
Learning resources, source code, practical examples, and project implementations for VPro Skills students.

Display:
- GitHub icon.
- Repository name.
- Repository URL.
- Repository description.
- Access Repository button.
- Copy Repository URL button.

Open GitHub in a new browser tab.

Also display a short guide:

1. Click Access Repository.
2. Open the GitHub repository.
3. Browse the available folders.
4. Access source code.
5. Download or clone the repository.

Do not implement GitHub authentication or API integration.

---

## 12. MY PROGRESS PAGE

Create a detailed learning progress page.

Display:

- Overall course progress.
- Module-wise progress.
- Completed sessions.
- Pending sessions.
- Quiz performance.
- Total learning activities.

Use attractive charts and progress indicators.

Show module-wise progress:

HTML & CSS: 100%
JavaScript: 85%
ReactJS: 70%
NodeJS: 40%
MongoDB: 20%
Full Stack Project: 0%

Display a learning activity history.

All progress data should come from static data and student interactions stored in localStorage.

---

## 13. STUDENT PROFILE

Create a professional profile page.

Display:

Name: Mahesh Kumar
Student ID: VPRO-STU-1001
Email: mahesh@gmail.com
Course: Full Stack Development (FDE)
Instructor: Sambasiva Rao Pendela
Enrollment Date: 01-Nov-2026

Include:
- Profile picture/avatar.
- Student information.
- Enrolled course.
- Learning statistics.

Allow editing basic profile information locally using React state and localStorage.

No backend integration.

---

## 14. UI/UX DESIGN REQUIREMENTS

This is extremely important.

Design the application like a premium commercial EdTech product.

Design references:
- Modern SaaS dashboards.
- Professional online learning platforms.
- Clean educational dashboards.

Design principles:

1. Minimal and modern UI.
2. Professional typography.
3. Consistent spacing.
4. Proper visual hierarchy.
5. Beautiful cards.
6. Subtle shadows.
7. Rounded corners.
8. Smooth transitions.
9. Attractive progress bars.
10. Consistent iconography.
11. Excellent color contrast.
12. Responsive layouts.

Avoid:
- Overloaded dashboards.
- Excessive gradients.
- Too many colors.
- Huge unnecessary cards.
- Cartoon-style UI.
- Generic bootstrap-looking interfaces.
- Unnecessary animations.
- Inconsistent spacing.

Use a consistent design system with reusable colors, typography, spacing, borders, shadows, and component styles.

---

## 15. RESPONSIVE DESIGN

The application must work perfectly on:

- Desktop.
- Laptop.
- Tablet.
- Mobile phones.

Mobile requirements:
- Responsive sidebar.
- Hamburger navigation.
- Cards should stack vertically.
- Tables should become mobile-friendly layouts.
- Video player should fit screen width.
- Quiz interface should work on mobile.
- Buttons should be touch-friendly.
- No horizontal overflow.

Test layouts at common viewport sizes.

---

## 16. STATIC DATA ARCHITECTURE

Create centralized static data files.

Suggested structure:

`src/data/`

- studentData.js
- coursesData.js
- modulesData.js
- sessionsData.js
- quizzesData.js
- materialsData.js
- activitiesData.js

Use JavaScript objects and arrays.

All components should consume data through these centralized files.

Do not hardcode repeated data inside components.

Use localStorage for:
- Completed sessions.
- Quiz attempts.
- Quiz scores.
- Student profile changes.
- Course progress.
- Recently watched sessions.

Provide a Reset Demo Data option to restore the original sample data.

---

## 17. PROJECT FOLDER STRUCTURE

Follow a clean and scalable architecture.

Suggested structure:

```text
vpro-lms/
│
├── public/
│   └── assets/
│       ├── logo.jpeg
│       └── pdfs/
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── dashboard/
│   │   ├── courses/
│   │   ├── sessions/
│   │   ├── quizzes/
│   │   ├── materials/
│   │   └── progress/
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── MyCourses.jsx
│   │   ├── CourseDetails.jsx
│   │   ├── RecordedSessions.jsx
│   │   ├── VideoLearning.jsx
│   │   ├── Quizzes.jsx
│   │   ├── QuizAttempt.jsx
│   │   ├── QuizResults.jsx
│   │   ├── LearningMaterials.jsx
│   │   ├── Repository.jsx
│   │   ├── MyProgress.jsx
│   │   └── Profile.jsx
│   │
│   ├── data/
│   │   ├── studentData.js
│   │   ├── coursesData.js
│   │   ├── modulesData.js
│   │   ├── sessionsData.js
│   │   ├── quizzesData.js
│   │   ├── materialsData.js
│   │   └── activitiesData.js
│   │
│   ├── hooks/
│   ├── context/
│   ├── utils/
│   ├── routes/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
└── README.md
```

You may improve the structure wherever necessary.

---

## 18. FUNCTIONAL REQUIREMENTS

Every visible button must perform a meaningful action.

Implement:
- Sidebar navigation.
- Course navigation.
- Session playback.
- Session completion.
- Quiz attempts.
- Quiz submission.
- Quiz result calculation.
- PDF downloads.
- PDF preview.
- GitHub repository navigation.
- Search and filters.
- Profile editing.
- Progress tracking.
- Local persistence.

Avoid non-functional buttons and dummy links.

Implement appropriate loading, empty, success, and error states.

Add meaningful toast notifications.

---

## 19. DEVELOPMENT APPROACH

Follow this development sequence:

Phase 1: Project Setup
- Initialize React + Vite.
- Install required dependencies.
- Configure Tailwind CSS.
- Set up React Router.
- Set up global styles.
- Configure the design system.

Phase 2: Layout Development
- Sidebar.
- Top navigation.
- Main dashboard layout.
- Responsive navigation.

Phase 3: Dashboard
- Summary cards.
- Enrolled course card.
- Recent activity.
- Learning charts.

Phase 4: Course Management
- My Courses.
- Course Details.
- Module listing.
- Curriculum navigation.

Phase 5: Recorded Sessions
- Video listing.
- YouTube integration.
- Video learning interface.
- Completion tracking.

Phase 6: Quizzes
- Quiz listing.
- Quiz attempt interface.
- Timer.
- Answer navigation.
- Result calculation.
- Answer review.

Phase 7: Learning Materials
- PDF listing.
- PDF preview.
- PDF download.

Phase 8: Repository
- GitHub repository information.
- External navigation.

Phase 9: Progress & Profile
- Learning analytics.
- Student profile.
- Local persistence.

Phase 10: Testing & Refinement
- Test all routes.
- Test all buttons.
- Test localStorage.
- Test quiz calculations.
- Test PDF downloads.
- Test YouTube playback.
- Test responsive layouts.
- Fix all console errors.
- Fix all broken imports.
- Fix all build errors.

---

## 20. CODE QUALITY REQUIREMENTS

Follow professional coding practices.

- Use reusable React components.
- Avoid unnecessary code duplication.
- Avoid very large components.
- Use proper React Hooks.
- Use stable keys while rendering lists.
- Avoid unnecessary useEffect calls.
- Keep business logic separate from UI.
- Handle undefined and missing data.
- Validate user inputs.
- Avoid memory leaks.
- Avoid hardcoded URLs in multiple components.
- Use constants for repeated values.
- Keep the application maintainable and scalable.

Do not use deprecated React patterns.

Do not leave TODO comments for core functionality.

---

## 21. FINAL EXPECTATION

I expect a complete, working, professional Student LMS application.

The application should feel like a real commercial EdTech product developed by an experienced UI/UX designer and senior frontend engineering team.

Prioritize:
1. Professional visual design.
2. Excellent student experience.
3. Functional features.
4. Responsive design.
5. Clean React architecture.
6. Maintainable code.

IMPORTANT INSTRUCTIONS TO CLAUDE CODE:

- Do not just generate a plan or explain how to develop the application.
- Actually create the complete application in the current project directory.
- Create all required files.
- Install dependencies.
- Implement all pages and components.
- Use realistic static sample data.
- Make all major features functional.
- Run the application.
- Run the production build.
- Resolve all errors before completion.
- Provide the final project folder structure.
- Provide exact commands to run the application.

Start by inspecting the existing project directory and uploaded logo. Then implement the application step by step.

The final result must be a polished, responsive **VPro Skills Student Learning Management System**.