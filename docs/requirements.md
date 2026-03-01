# Requirements Specification

This document outlines functional and non-functional requirements for the Eye-Controlled Cursor Website project.

## 1. Introduction

The goal of this project is to create a web application where users can control a cursor with their eye movements. Initial focus is on demonstration; later iterations will become a fully-featured web platform.

## 2. Functional Requirements

1. **Cursor Movement**
   - The application must display a custom cursor that follows gaze coordinate data.
   - In the prototype, mouse movement shall emulate gaze data until real tracking is integrated.

2. **Eye Tracking Integration**
   - Support library integration (e.g., WebGazer.js, TensorFlow.js) to capture gaze coordinates.
   - Optionally allow external hardware input via WebSocket or REST API to send real-time gaze data.

3. **Backend API**
   - Provide POST `/api/gaze` endpoint accepting JSON body `{x: number, y: number}`.
   - Validate incoming data and respond with status code 200 and simple acknowledgment.
   - Future versions may save data for analytics.

4. **Static Content Delivery**
   - Serve HTML, CSS, JS, and assets from the server.
   - Allow client to fetch configuration or settings via API.

5. **User Interface**
   - Home page with explanation of the feature.
   - Settings page to adjust cursor appearance, sensitivity, and background image.
   - Help/tutorial page describing how to calibrate and use eye control.

6. **User Accounts (Future)**
   - Registration and login system.
   - Store user preferences and session data.

7. **Analytics (Future)**
   - Track gaze heatmaps, session durations, and usage statistics.
   - Admin interface to view data.

## 3. Non-Functional Requirements

1. **Performance**
   - Cursor updates should be smooth (60fps) on modern browsers.
   - Backend responses should be sub-100ms under normal load.

2. **Compatibility**
   - Support latest versions of Chrome, Firefox, Edge, and Safari.
   - Responsive design for desktop and tablet screens.

3. **Security**
   - Sanitize all API inputs.
   - Use HTTPS in production.
   - Protect user data with authentication and authorization.

4. **Scalability**
   - Backend architecture should allow horizontal scaling.
   - Use a database that supports growth (PostgreSQL, MongoDB).

5. **Maintainability**
   - Use clear modular code structure (frontend components, backend routes/controllers).
   - Include unit and integration tests.

## 4. Glossary

- **Gaze data**: Coordinates representing where the user's eyes are looking on the screen.
- **Cursor**: Visual element on the page controlled by gaze data.

## 5. Appendices

- Current project structure and stack.
- Example JSON formats for API.


```
POST /api/gaze
Content-Type: application/json
{
  "x": 123,
  "y": 456
}
```