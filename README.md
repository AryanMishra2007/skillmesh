# SkillMesh — Campus Peer-to-Peer Skill Marketplace

**SkillMesh** is a lightweight, frontend-only peer tutoring and collaborative skill-exchange web application built for college campuses. It allows students to discover peers with complementary skills, coordinate 1-on-1 learning sessions, exchange knowledge, and submit peer feedback.

---

## 1. Project Concept & Objectives

- **Peer-to-Peer Learning Model:** Every student has strengths in certain subjects (e.g., Python Basics, UI/UX Design, Database SQL) and areas they want to improve (e.g., Web Development, Photography). SkillMesh eliminates traditional barriers by facilitating mutual knowledge sharing.
- **No Server or Database Required:** Designed specifically as an academic/college project, SkillMesh runs 100% on standard web technologies (`HTML5`, `CSS3`, `vanilla JavaScript`) and persists state seamlessly using the browser's `localStorage` API.
- **Human-Centric & Grounded Design:** Built with collegiate typography, clean color systems (`#16865B` forest green theme), and crisp vector SVG line graphics—avoiding generic AI aesthetics and emojis.

---

## 2. Feature Walkthrough

| Module | Webpage | Key Capabilities |
| :--- | :--- | :--- |
| **Landing Page** | `index.html` | Hero introduction, skill category filters, featured student showcases, 3-step workflow, and site-wide navigation. |
| **Authentication & Registration** | `auth.html` | Tabbed real Sign In & Create Account forms with email/password authentication, validation, session persistence, and quick autofill pills. |
| **Student Dashboard** | `dashboard.html` | Personal profile summary, quick-action navigation cards, and direct links to all features. |
| **Profile Editor** | `edit-profile.html` | Update full name, degree/department, study year, teach/learn skills, availability, and bio. |
| **Explore & Discovery** | `explore.html` | Multi-field real-time search, dynamic skill filter dropdown, and availability filter with empty states. |
| **Public Student Profile** | `profile.html` | Dynamic student view via URL query parameter (`?id=student-X`) with contextual "Request a Session" CTA. |
| **Session Requests** | `requests.html` | Tabbed interface (Received vs Sent Requests) with availability-matched proposed day & timing slot selector. |
| **Peer Chat** | `chat.html` | Real-time chat interface between peers upon request acceptance. Automatically closes when session is marked completed. |
| **Learning Sessions** | `sessions.html` | Track scheduled and completed 1-on-1 peer sessions with direct access to peer chat and action to complete. |
| **Reviews & Ratings** | `reviews.html` | Interactive 5-star vector rating system and constructive peer feedback board. |
| **Notifications** | `notifications.html` | Real-time alerts for incoming requests, session confirmations, and feedback reviews. |
| **Faculty / Admin Panel** | `admin.html` | College department oversight: registered student directory, live session audit table, system counters, and demo reset tool. |

---

## 3. Technology Stack & Data Architecture

- **Markup:** Semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
- **Styling:** Pure CSS3 with CSS Custom Properties (variables), CSS Grid, Flexbox, and media queries down to 360px mobile viewport.
- **Graphics:** Inline, vector SVG icons (clean stroke-based geometry).
- **Scripting:** Pure ES6+ JavaScript (safe DOM manipulation without external frameworks like React or jQuery).
- **Data Persistence (`localStorage`):**
  - `skillmesh_students`: Registered student records and demo profiles.
  - `skillmesh_demo_session`: Current logged-in student session.
  - `skillmesh_requests`: Pending, accepted, and rejected tutoring requests.
  - `skillmesh_sessions`: Scheduled and completed learning sessions.
  - `skillmesh_reviews`: Peer ratings and qualitative reviews.
  - `skillmesh_notifications`: Notifications and activity logs.

---

## 4. Directory Structure

```text
SkillMesh/
├── index.html            # Landing / Homepage
├── auth.html             # Demo login & profile creation
├── dashboard.html        # Authenticated student portal
├── edit-profile.html     # Profile & skill details editor
├── explore.html          # Search & peer filter directory
├── profile.html          # Individual student public profile
├── requests.html         # Learning requests management
├── sessions.html         # Peer sessions tracker (scheduled/completed)
├── reviews.html          # Peer feedback & 5-star reviews
├── notifications.html    # Student activity alerts
├── admin.html            # College coordinator / admin portal
├── README.md             # Project documentation
├── css/
│   └── styles.css        # Unified responsive stylesheet & vector icons
└── js/
    ├── storage.js        # Centralized localStorage data & CRUD engine
    ├── auth.js           # Auth switcher & registration handler
    ├── dashboard.js      # Dashboard profile population & logout logic
    ├── explore.js        # Search algorithm & dynamic student cards
    ├── profile.js        # Public profile loader & contextual CTAs
    ├── requests.js       # Request workflow & auto-session creator
    └── request.js        # Script compatibility forwarder
```

---

## 5. How to Run the Project

1. **No Installation or Server Required:** 
   Simply double-click `index.html` in any modern web browser (Google Chrome, Microsoft Edge, Firefox, or Safari).
2. **Evaluation Tip:**
   - Go to `auth.html` and choose **Aarav Sharma**, **Simran Kaur**, or **Rohan Verma** from the demo dropdown.
   - Explore the directory in `explore.html` and click **View Profile** -> **Request a Session**.
   - Check `requests.html` to accept or decline requests.
   - Once accepted, view the scheduled session in `sessions.html`, mark it completed, and leave a review in `reviews.html`.
   - To reset all mock data to the initial state at any time, open `admin.html` and click **"Reset Demo Data"**.
