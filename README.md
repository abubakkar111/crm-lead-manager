# 🚀 Mini CRM - Lead Management System

> **A production-ready MERN Stack CRM that goes far beyond the assignment requirements.**

Built with **enterprise-grade architecture**, **real-time features**, and a **modern glass-morphism UI** that demonstrates full-stack mastery.

---

## ✨ What Makes This Stand Out

### Beyond The Requirements

| Feature | Assignment Requirement | What I Built |
|---|---|---|
| **Lead Fields** | name, email, phone, status, assignedTo | ✅ + `source`, `priority`, `notes`, `updatedAt` |
| **Status Options** | new, contacted, converted | ✅ + `lost` (realistic pipeline) |
| **Views** | Table only | ✅ + **Kanban Board**, **Activity Feed**, **Analytics Dashboard** |
| **Real-time** | Not required | ✅ **Socket.io** live activity updates |
| **Data Export** | Not required | ✅ **CSV Export** with filters |
| **Activity Tracking** | Not required | ✅ Full **audit log** with history per lead |
| **Lead Details** | Not required | ✅ **Detail modal** with complete history |
| **Top Performers** | Not required | ✅ **Leaderboard** based on conversions |
| **Weekly Trends** | Not required | ✅ **7-day bar chart** on dashboard |
| **Security** | Basic JWT | ✅ Rate limiting, Helmet, input validation, password hashing |

---

## 🏗️ Architecture Highlights

### Backend (Node.js + Express + MongoDB)

```
┌─────────────────────────────────────────────────────────┐
│  Express Server                                          │
│  ├── Socket.io (Real-time activity broadcasting)         │
│  ├── Helmet + Rate Limiting (Security)                   │
│  ├── JWT Auth Middleware (Protected routes)                │
│  ├── Express Validator (Input sanitization)              │
│  └── MongoDB Aggregation Pipelines (Analytics)         │
└─────────────────────────────────────────────────────────┘
```

**Key Design Decisions:**
- **Activity Logging**: Every create/update/delete is logged with `performedBy`, `timestamp`, and `details` — full audit trail
- **Socket.io Integration**: Real-time updates push to all connected clients when leads change
- **Aggregation Pipelines**: Complex MongoDB queries for status distribution, monthly trends, top performers
- **CSV Export API**: Server-side CSV generation with proper headers for download
- **Modular Routes**: Separate files for auth, leads, activity, export — clean separation

### Frontend (React + Tailwind CSS)

```
┌─────────────────────────────────────────────────────────┐
│  React 18 + React Router v6                             │
│  ├── Framer Motion (Page transitions & animations)      │
│  ├── Recharts (4 chart types: Pie, Bar, Area, Funnel)  │
│  ├── Socket.io Client (Real-time activity feed)         │
│  ├── Lucide React (Consistent icon system)               │
│  └── Glass-morphism Design (2026 UI trend)             │
└─────────────────────────────────────────────────────────┘
```

**Key Design Decisions:**
- **Glass-morphism Cards**: `backdrop-blur-xl` with semi-transparent borders — modern, premium feel
- **Framer Motion**: Staggered list animations, page transitions, animated charts
- **Recharts Custom Tooltips**: Dark-themed tooltips matching the UI
- **Responsive Sidebar**: Collapsible on mobile, fixed on desktop
- **Toast Notifications**: React Hot Toast with custom dark theme styling

---

## 📸 Screenshots & UI Preview

### Dashboard
- Real-time stat cards with trend indicators
- Live activity feed (updates via WebSocket)
- Weekly activity bar chart
- Top performers leaderboard
- Conversion funnel visualization

### Leads Table
- Search across name/email/phone
- Filter by status + priority
- Inline status dropdown updates
- CSV export functionality
- Lead detail modal with full history
- Pagination with page controls

### Kanban Board
- Drag & drop between status columns
- Visual pipeline management
- Hover actions (edit/delete)
- Color-coded columns

### Activity Feed
- Real-time timeline of all changes
- Filter by action type (created/updated/deleted/assigned)
- Socket.io live updates
- Time-ago formatting

### Analytics
- Status distribution (Donut chart)
- Priority breakdown (Bar chart)
- Monthly trend (Area chart)
- Lead sources (Horizontal bar)
- Conversion funnel (Animated bars)

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- MongoDB (local or Atlas)

### 1. Backend Setup

```bash
cd backend
npm install

# Create .env file
cp .env.example .env
# Edit .env:
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/mini-crm
# JWT_SECRET=your_super_secret_key
# JWT_EXPIRE=7d

npm run dev
# Server runs on http://localhost:5000
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm start
# App opens at http://localhost:3000
```

---

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/auth/users` | Get all users (for assignment) |

### Leads
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/leads` | Create lead (logs activity) |
| GET | `/api/leads` | Get leads (paginated, searchable, filterable) |
| GET | `/api/leads/stats/overview` | Analytics aggregation |
| GET | `/api/leads/:id` | Get lead + activity history |
| PUT | `/api/leads/:id` | Update lead (logs activity) |
| DELETE | `/api/leads/:id` | Delete lead (logs activity) |

### Activity & Export
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/activity` | Get activity logs |
| GET | `/api/activity/recent` | Get recent activity |
| GET | `/api/export/leads?format=csv` | Export leads as CSV |

---

## 🎯 Interview Talking Points

### 1. "I Added Real-Time Features"
> "While the assignment only asked for basic CRUD, I implemented Socket.io so when one user updates a lead, all other users see it instantly in the activity feed. This shows I understand modern real-time applications."

### 2. "I Built a Full Audit Trail"
> "Every action — create, update, delete, status change, reassignment — is logged with who did it, when, and what changed. This is critical for production CRMs and shows I think about data integrity."

### 3. "The UI Follows 2026 Design Trends"
> "I used glass-morphism (backdrop blur with transparency), gradient accents, and smooth Framer Motion animations. The dark theme is professional and reduces eye strain for power users."

### 4. "I Added a Kanban Board"
> "Beyond the required table view, I built a drag-and-drop Kanban board for visual pipeline management. Users can drag leads between 'New → Contacted → Converted → Lost' stages."

### 5. "Analytics Use MongoDB Aggregation"
> "Instead of calculating stats on the frontend, I use MongoDB aggregation pipelines for status distribution, monthly trends, top performers, and conversion rates — efficient and scalable."

### 6. "Security Wasn't An Afterthought"
> "I implemented Helmet for security headers, express-rate-limit for DDoS protection, bcryptjs for password hashing, express-validator for input sanitization, and JWT for stateless auth."

### 7. "CSV Export for Data Portability"
> "Users can export their filtered leads as CSV — a real-world feature that shows I think about user workflows beyond just the app."

### 8. "Component Architecture"
> "I used React Context for auth state, custom hooks for data fetching, and modular page components. The code is clean, commented, and follows React best practices."

---

## 🛠️ Tech Stack

**Backend:**
- Node.js, Express.js
- MongoDB, Mongoose ODM
- JWT (jsonwebtoken), bcryptjs
- Socket.io (real-time)
- express-validator, helmet, express-rate-limit
- dotenv, cors

**Frontend:**
- React 18, React Router v6
- Tailwind CSS, PostCSS, Autoprefixer
- Recharts (data visualization)
- Framer Motion (animations)
- Socket.io Client (real-time)
- Lucide React (icons)
- Axios (HTTP client)
- React Hot Toast (notifications)
- date-fns (date formatting)

---

## 📁 Project Structure

```
mini-crm-lead-manager/
├── backend/
│   ├── models/
│   │   ├── User.js              # User schema with bcrypt
│   │   ├── Lead.js              # Lead schema with indexes
│   │   └── ActivityLog.js       # Audit trail schema
│   ├── routes/
│   │   ├── auth.js              # Auth endpoints
│   │   ├── leads.js             # Lead CRUD + analytics
│   │   ├── activity.js          # Activity log endpoints
│   │   └── export.js            # CSV export endpoint
│   ├── middleware/
│   │   └── auth.js              # JWT verification
│   ├── server.js                # Express + Socket.io server
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Layout.js          # Sidebar + navigation
    │   │   └── ProtectedRoute.js  # Auth guard
    │   ├── context/
    │   │   └── AuthContext.js     # Global auth state
    │   ├── pages/
    │   │   ├── Login.js           # Auth page with animations
    │   │   ├── Dashboard.js       # Stats + activity + weekly chart
    │   │   ├── Leads.js           # Table + detail modal + export
    │   │   ├── Kanban.js          # Drag & drop board
    │   │   ├── Activity.js        # Real-time activity feed
    │   │   └── Analytics.js       # 4 chart types + funnel
    │   ├── App.js                 # Route configuration
    │   ├── index.js               # React entry
    │   └── index.css              # Tailwind + custom styles
    ├── package.json
    ├── tailwind.config.js
    └── postcss.config.js
```

---

## 🎓 What This Demonstrates

1. **Full-Stack Proficiency**: MERN stack with real-world patterns
2. **Real-Time Systems**: Socket.io implementation
3. **Database Design**: Schema design, indexing, aggregation
4. **UI/UX Design**: Modern trends, animations, responsive design
5. **Security Awareness**: Auth, validation, rate limiting, headers
6. **Code Quality**: Clean architecture, comments, error handling
7. **Problem Solving**: Going beyond requirements to build something useful

---

**Built with ❤️ for the Naxape MERN Stack Developer Intern position.**

*This project demonstrates not just the ability to complete requirements, but the initiative to build something that could actually be used in production.*
