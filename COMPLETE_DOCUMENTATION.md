# Eye-Controlled Cursor Website - Complete Project Documentation

## Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture & Design](#architecture--design)
3. [Project Structure](#project-structure)
4. [Getting Started](#getting-started)
5. [Development Guide](#development-guide)
6. [Functional Requirements](#functional-requirements)
7. [Non-Functional Requirements](#non-functional-requirements)
8. [API Specification](#api-specification)
9. [Contributing](#contributing)
10. [License](#license)

---

## Project Overview

**Eye-Controlled Cursor Website** is a proof-of-concept web application where users can control a cursor using their eye gaze. The project is designed as a scalable platform with a modern tech stack, initially demonstrating core functionality but built to grow into a fully-featured web application.

### Key Features (Current & Planned)

- ✅ Custom cursor controlled by eye gaze (demo via mouse, upgradeable to real eye-tracking)
- ✅ Simple Express backend with `/api/gaze` endpoint
- ✅ Responsive HTML/CSS frontend with Spiderman-themed background
- ⏳ User authentication and profiles (planned)
- ⏳ Settings panel for cursor customization (planned)
- ⏳ Analytics dashboard with heatmaps (planned)

### Project Goals

1. **Phase 1 (Current)**: Proof-of-concept with basic cursor demo.
2. **Phase 2**: Integrate real eye-tracking libraries (WebGazer, TensorFlow.js).
3. **Phase 3**: User system, data persistence, and analytics.
4. **Phase 4**: Scale to enterprise-grade application with mobile support.

---

## Architecture & Design

### System Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                      Web Browser (Client)                     │
│  ┌────────────────────────────────────────────────────────┐  │
│  │  HTML/CSS/JS Frontend                                 │  │
│  │  • index.html (main page)                             │  │
│  │  • css/style.css (Spiderman background + styling)     │  │
│  │  • js/main.js (cursor tracking logic)                 │  │
│  │  • Custom Cursor Component                            │  │
│  │  • Eye-Tracking Script (currently: mouse demo)        │  │
│  └────────────────────────────────────────────────────────┘  │
│                            ↓                                   │
│            [Fetch/POST gaze data to backend]                 │
└──────────────────────────────────────────────────────────────┘
                            ↓ REST API
┌──────────────────────────────────────────────────────────────┐
│                   Express.js Backend Server                   │
│  ┌────────────────────────────────────────────────────────┐  │
│  │  Routes & Middleware                                   │  │
│  │  • Static file serving (HTML, CSS, JS, assets)        │  │
│  │  • POST /api/gaze (accepts gaze coordinates)          │  │
│  │  • Response validation & logging                       │  │
│  └────────────────────────────────────────────────────────┘  │
│                            ↓                                   │
│              [Optional: save to database]                     │
└──────────────────────────────────────────────────────────────┘
                            ↓
┌──────────────────────────────────────────────────────────────┐
│                   Data Layer (Future)                         │
│  • PostgreSQL / MongoDB for user data & analytics            │
│  • Session storage, gaze heatmaps, user preferences          │
└──────────────────────────────────────────────────────────────┘
```

### Data Flow Diagram

```
[User Opens Browser]
           ↓
[Eye-Tracking Script Initializes]
           ↓
[Captures Gaze Coordinates (x, y)]
           ↓
[Sends to Backend via POST /api/gaze]
           ↓
[Backend Validates & Logs Data]
           ↓
[Frontend Updates Cursor Position (real-time)]
           ↓
[User Sees Cursor Follow Their Eyes]
```

---

## Project Structure

```
eye-cursor-site/
├── index.html                 # Main HTML page
├── server.js                  # Express backend server
├── package.json               # Node.js dependencies
├── package-lock.json          # Lock file for reproducible installs
├── .gitignore                 # Git ignore rules
├── README.md                  # Quick start guide
│
├── css/
│   └── style.css              # Styling + Spiderman background
│
├── js/
│   └── main.js                # Frontend logic (cursor tracking)
│
├── assets/
│   └── spiderman.jpg          # Background image (user-provided)
│
├── docs/
│   ├── requirements.md        # Full requirements specification
│   ├── ARCHITECTURE.md        # Detailed architecture docs
│   └── API.md                 # API endpoints documentation
│
├── node_modules/              # Installed dependencies (gitignored)
└── .env                       # Environment variables (gitignored)
```

---

## Getting Started

### Prerequisites

- **Node.js** (v16+)
- **npm** (comes with Node.js)
- **Git** for version control
- A **Spiderman image** (add as `assets/spiderman.jpg`)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/<your-username>/eye-cursor-site.git
   cd eye-cursor-site
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Add Spiderman background image:**
   - Place a Spiderman photo at `assets/spiderman.jpg`
   - Or update the CSS in `css/style.css` to point to a different image URL

4. **Run the development server:**
   ```bash
   npm start
   ```

5. **Open in browser:**
   - Navigate to `http://localhost:3000`
   - Move your mouse (or real gaze tracking) to control the cursor

### Directory Layout

After installation, your folder will contain:

```
eye-cursor-site/
├── node_modules/       (created by npm install)
├── index.html
├── server.js
├── package.json
├── css/style.css
├── js/main.js
├── assets/spiderman.jpg
├── docs/
│   └── requirements.md
└── README.md
```

---

## Development Guide

### Frontend Development

**File:** `index.html`, `css/style.css`, `js/main.js`

The frontend currently uses vanilla JavaScript. To add features:

1. **Modify cursor styling** → Edit `css/style.css`
2. **Update page content** → Edit `index.html`
3. **Add interactivity** → Update `js/main.js`

**Example: Customize cursor appearance**
```css
/* In css/style.css */
.custom-cursor {
    width: 30px;           /* change size */
    height: 30px;
    background: rgba(255, 0, 0, 0.9);  /* change color/opacity */
    border-radius: 50%;
}
```

### Backend Development

**File:** `server.js`

The backend is a simple Express app. To extend it:

1. Add new routes:
   ```javascript
   app.get('/api/status', (req, res) => {
       res.json({ status: 'online' });
   });
   ```

2. Add middleware (authentication, logging, etc.):
   ```javascript
   app.use(express.json());
   app.use(cors());
   ```

3. Connect to a database (future):
   ```javascript
   // npm install mongoose (or sequelize for SQL)
   const mongoose = require('mongoose');
   mongoose.connect('mongodb://localhost/eye-cursor');
   ```

### Adding Dependencies

To add a new package:

```bash
npm install <package-name> --save
```

This updates `package.json` and `package-lock.json`.

**Recommended packages for Phase 2:**
- `webgazer` – Open-source eye-tracking library
- `cors` – Handle cross-origin requests
- `dotenv` – Environment variable management
- `mongoose` or `sequelize` – Database ORM

---

## Functional Requirements

### 1. Cursor Movement

- **Requirement:** The application must display a custom cursor that follows gaze coordinate data.
- **Current Implementation:** Mouse movement emulates gaze data.
- **Future:** Real eye-tracking via WebGazer.js or hardware.
- **Test:** Move mouse → cursor follows smoothly.

### 2. Eye Tracking Integration

- **Support library integration** (WebGazer.js, TensorFlow.js).
- **External hardware input** via WebSocket or REST API.
- **Graceful fallback** if tracking is unavailable.

### 3. Backend API

- **Endpoint:** `POST /api/gaze`
- **Request body:**
  ```json
  {
    "x": 123.45,
    "y": 456.78,
    "timestamp": 1709251234567,
    "confidence": 0.95
  }
  ```
- **Response:**
  ```json
  { "status": "ok", "received": true }
  ```

### 4. Static Content Delivery

- Serve HTML, CSS, JS, and assets from the server.
- Support client-side asset loading (images, fonts).

### 5. User Interface

**Current:**
- Single-page demo with cursor display.

**Planned:**
- Home page with tutorial.
- Settings page (cursor color, size, sensitivity).
- Help/documentation page.
- About page.

### 6. User Accounts (Future)

- Registration and login.
- User profiles with preferences.
- Session management.

### 7. Analytics (Future)

- Track gaze heatmaps.
- Session duration and frequency.
- Admin dashboard.

---

## Non-Functional Requirements

### 1. Performance

- **Cursor smoothness:** 60 FPS on modern browsers (Chrome 90+, Firefox 88+).
- **API response time:** Sub-100ms under normal conditions.
- **Bundle size:** Keep JavaScript under 50KB (minified).

### 2. Compatibility

- **Browsers:** Chrome, Firefox, Edge, Safari (latest versions).
- **Devices:** Desktop and tablet screens (1024px+ width).
- **Accessibility:** WCAG 2.1 Level AA compliance.

### 3. Security

- **Input validation:** Sanitize all user inputs.
- **HTTPS:** Required in production.
- **CORS:** Restrict API access to whitelisted domains.
- **Rate limiting:** Limit API requests to prevent abuse.
- **Dependencies:** Regular security audits (`npm audit`).

**Current Risk:** No authentication; anyone can POST to `/api/gaze`.
**Mitigation (Phase 2):** Add JWT or session-based auth.

### 4. Scalability

- **Stateless backend:** No session storage in-process.
- **Horizontal scaling:** Deploy multiple servers behind a load balancer.
- **Database:** Use PostgreSQL or MongoDB for persistence.
- **Caching:** Implement Redis for session/data caching.

### 5. Maintainability

- **Code structure:** Separate frontend components, backend routes.
- **Documentation:** Keep README, API docs, and inline comments current.
- **Testing:** Aim for 70%+ code coverage with unit + integration tests.
- **Linting:** Use ESLint for JavaScript code quality.

---

## API Specification

### Base URL

```
http://localhost:3000
```

### Endpoints

#### 1. Static Files

- **GET** `/` → Returns `index.html`
- **GET** `/css/style.css` → Returns stylesheet
- **GET** `/js/main.js` → Returns JavaScript
- **GET** `/assets/spiderman.jpg` → Returns image

#### 2. Gaze Data

**POST** `/api/gaze`

**Description:** Accept gaze coordinates from the client.

**Request Body:**
```json
{
  "x": 150,
  "y": 250,
  "timestamp": 1709251234567,
  "confidence": 0.9
}
```

**Response (200 OK):**
```json
{
  "status": "ok",
  "received": true,
  "id": "gaze_12345"
}
```

**Example cURL:**
```bash
curl -X POST http://localhost:3000/api/gaze \
  -H "Content-Type: application/json" \
  -d '{"x": 150, "y": 250}'
```

**Future Extensions:**
- `POST /api/authenticate` – Login/register users
- `GET /api/users/:id` – Fetch user profile
- `POST /api/sessions` – Create tracking session
- `GET /api/heatmap/:sessionId` – Retrieve gaze heatmap

---

## Contributing

### Workflow

1. **Fork** the repository on GitHub.
2. **Clone** your fork locally.
3. **Create a feature branch:**
   ```bash
   git checkout -b feature/my-feature
   ```
4. **Make changes** and test locally.
5. **Commit with clear messages:**
   ```bash
   git commit -m "Add eye-tracking integration"
   ```
6. **Push to your fork:**
   ```bash
   git push origin feature/my-feature
   ```
7. **Open a Pull Request** on GitHub with a description.

### Code Standards

- Use **clear variable names** (`gaze_x` not `gx`).
- Comment **complex logic**.
- Follow **existing code style**.
- Run **tests before submitting PR**.

### Testing

(Future) Run tests with:
```bash
npm test
```

### Reporting Issues

1. Check if the issue already exists.
2. Create a new GitHub issue with:
   - **Title:** Brief description
   - **Description:** Steps to reproduce
   - **Expected behavior:** What should happen
   - **Actual behavior:** What currently happens
   - **Environment:** OS, browser, Node version

---

## License

This project is licensed under the **MIT License**. See `LICENSE` file (or include the full text below):

```
MIT License

Copyright (c) 2026 [your-name]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## Quick Reference

### Common Commands

```bash
# Install dependencies
npm install

# Start development server
npm start

# Check for security vulnerabilities
npm audit

# View installed packages
npm list

# Add a new package
npm install <package-name> --save

# Remove a package
npm uninstall <package-name> --save
```

### Git Commands

```bash
# Clone and setup
git clone <repo-url>
git install
npm start

# Create feature branch
git checkout -b feature/xyz

# Stage and commit
git add .
git commit -m "Describe your changes"

# Push to remote
git push origin feature/xyz

# View history
git log --oneline
```

### File Editing Examples

**Update cursor color in CSS:**
```css
/* css/style.css */
.custom-cursor {
    background: rgba(0, 100, 255, 0.8); /* Blue instead of red */
}
```

**Add a new API endpoint:**
```javascript
// server.js
app.get('/api/config', (req, res) => {
    res.json({ cursorSize: 20, sensitivity: 1.0 });
});
```

---

## FAQ

**Q: How do I add a real eye-tracking library?**
A: Install WebGazer with `npm install webgazer --save`, then integrate it in `js/main.js` following their documentation.

**Q: Can I run this on a Raspberry Pi?**
A: Yes, if it has Node.js 16+ installed. Use `npm start` after setup.

**Q: How do I deploy to production?**
A: Use services like Heroku, Railway, or AWS. Set environment variables and ensure `npm start` works in their environment.

**Q: Is this safe to use with real eye-tracking hardware?**
A: The backend is currently open (no auth). Add authentication before deploying with sensitive data.

---

## Roadmap

- **v1.0 (Current):** Basic demo with mouse cursor.
- **v1.1:** Add settings panel, cursor customization.
- **v2.0:** User authentication, WebGazer.js integration.
- **v3.0:** Analytics dashboard, heatmap visualization.
- **v4.0:** Mobile app, API scaling, premium features.

---

**Last Updated:** March 1, 2026  
**Maintainer:** [Your Name] (ramsathvikreddy.2706@gmail.com)  
**Repository:** https://github.com/[username]/eye-cursor-site
